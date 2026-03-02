'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

import { useParams } from 'next/navigation'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CardHeader from '@mui/material/CardHeader'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Grid from '@mui/material/Grid'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'

import type { TextFieldProps } from '@mui/material/TextField'

// Third-party Imports
import classnames from 'classnames'
import { rankItem } from '@tanstack/match-sorter-utils'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
  getPaginationRowModel,
  getSortedRowModel
} from '@tanstack/react-table'
import type { ColumnDef, FilterFn } from '@tanstack/table-core'
import type { RankingInfo } from '@tanstack/match-sorter-utils'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@/components/TablePaginationComponent'

// Style Imports
import tableStyles from '@core/styles/table.module.css'
import { useT } from '@/hooks/useTranslations'

declare module '@tanstack/table-core' {
  interface FilterFns {
    fuzzy: FilterFn<unknown>
  }
  interface FilterMeta {
    itemRank: RankingInfo
  }
}

// Types
type CompteType = {
  id: string
  bankId: string
  accountNumber: string
  nomAccompagnon: string
  accountType: 'compte_bancaire' | 'caisse'
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

// Dummy data
const comptesData: CompteType[] = [
  {
    id: '1',
    bankId: '1',
    accountNumber: '1234567890',
    nomAccompagnon: 'Jean Dupont',
    accountType: 'compte_bancaire',
    status: 'active',
    createdAt: '2023-01-15',
    updatedAt: '2023-01-15'
  },
  {
    id: '2',
    bankId: '2',
    accountNumber: '9876543210',
    nomAccompagnon: 'Marie Martin',
    accountType: 'compte_bancaire',
    status: 'active',
    createdAt: '2023-02-20',
    updatedAt: '2023-02-20'
  },
  {
    id: '3',
    bankId: '3',
    accountNumber: '4567890123',
    nomAccompagnon: 'Pierre Durand',
    accountType: 'caisse',
    status: 'active',
    createdAt: '2023-03-10',
    updatedAt: '2023-03-10'
  },
  {
    id: '4',
    bankId: '1',
    accountNumber: '3456789012',
    nomAccompagnon: 'Sophie Leblanc',
    accountType: 'caisse',
    status: 'inactive',
    createdAt: '2023-04-05',
    updatedAt: '2023-05-15'
  }
]

// Bank data for dropdown
const banksData = [
  { id: '1', name: 'BNP Paribas', code: 'BNP' },
  { id: '2', name: 'Banque de France', code: 'BDF' },
  { id: '3', name: 'Crédit Agricole', code: 'CA' },
  { id: '4', name: 'HSBC France', code: 'HSBC' }
]

const fuzzyFilter: FilterFn<any> = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)

  addMeta({ itemRank })

  return itemRank.passed
}

const DebouncedInput = ({
  value: initialValue,
  onChange,
  debounce = 500,
  ...props
}: {
  value: string | number
  onChange: (value: string | number) => void
  debounce?: number
} & Omit<TextFieldProps, 'onChange'>) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)

    return () => clearTimeout(timeout)
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

// Column Definitions
const columnHelper = createColumnHelper<CompteType>()

const ListeComptePage = () => {
  // Translation hook
  const t = useT()
  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<CompteType[]>(comptesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedCompte, setSelectedCompte] = useState<CompteType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuCompte, setMenuCompte] = useState<CompteType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    bankId: '',
    accountNumber: '',
    nomAccompagnon: '',
    accountType: 'compte_bancaire' as 'compte_bancaire' | 'caisse',
    status: 'active' as 'active' | 'inactive'
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, compte: CompteType) => {
    setAnchorEl(event.currentTarget)
    setMenuCompte(compte)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuCompte(null)
  }

  // Columns
  const columns = useMemo<ColumnDef<CompteType, any>[]>(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: table.getToggleAllRowsSelectedHandler()
            }}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: row.getToggleSelectedHandler()
            }}
          />
        )
      },
      columnHelper.accessor('accountNumber', {
        header: t('compte.fields.accountNumber'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.accountNumber}
          </Typography>
        )
      }),
      columnHelper.accessor('nomAccompagnon', {
        header: t('compte.fields.nomAccompagnon'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.nomAccompagnon}
          </Typography>
        )
      }),
      columnHelper.accessor('bankId', {
        header: t('compte.fields.bank'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {banksData.find(b => b.id === row.original.bankId)?.name}
          </Typography>
        )
      }),
      columnHelper.accessor('accountType', {
        header: t('compte.fields.accountType'),
        cell: ({ row }) => (
          <Chip
            label={t(`compte.accountTypes.${row.original.accountType}`)}
            size='small'
            color={row.original.accountType === 'compte_bancaire' ? 'primary' : 'warning'}
            variant='outlined'
          />
        )
      }),
      columnHelper.accessor('status', {
        header: t('compte.fields.status'),
        cell: ({ row }) => (
          <Chip
            label={row.original.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
            size='small'
            color={row.original.status === 'active' ? 'success' : 'error'}
            variant='tonal'
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('createdAt', {
        header: t('compte.fields.createdAt'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {new Date(row.original.createdAt).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')}
          </Typography>
        )
      }),
      columnHelper.accessor('id', {
        header: t('common.labels.actions'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleEditCompte(row.original)}
              title={t('common.actions.update')}
            >
              <i className='tabler-edit' />
            </IconButton>
            <IconButton
              size='small'
              onClick={e => handleMenuOpen(e, row.original)}
              title={t('common.labels.moreOptions')}
            >
              <i className='tabler-dots-vertical' />
            </IconButton>
          </div>
        ),
        enableSorting: false
      })
    ],
    [t, isRTL]
  )

  const table = useReactTable({
    data,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter
    },
    state: {
      rowSelection,
      globalFilter
    },
    initialState: {
      pagination: {
        pageSize: 10
      }
    },
    enableRowSelection: true,
    globalFilterFn: fuzzyFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
  })

  // Handle functions
  const handleCreateCompte = () => {
    setSelectedCompte(null)
    setIsEditing(false)
    setFormData({
      bankId: '',
      accountNumber: '',
      nomAccompagnon: '',
      accountType: 'compte_bancaire',
      status: 'active'
    })
    setOpenDialog(true)
  }

  const handleEditCompte = (compte: CompteType) => {
    setSelectedCompte(compte)
    setIsEditing(true)
    setFormData({
      bankId: compte.bankId,
      accountNumber: compte.accountNumber,
      nomAccompagnon: compte.nomAccompagnon,
      accountType: compte.accountType,
      status: compte.status
    })
    setOpenDialog(true)
  }

  const handleViewCompte = (compte: CompteType) => {
    setSelectedCompte(compte)
    setIsEditing(false)
    setFormData({
      bankId: compte.bankId,
      accountNumber: compte.accountNumber,
      nomAccompagnon: compte.nomAccompagnon,
      accountType: compte.accountType,
      status: compte.status
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleDuplicateCompte = (compte: CompteType) => {
    const newCompte: CompteType = {
      ...compte,
      id: Date.now().toString(),
      accountNumber: `${compte.accountNumber}_COPY`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }

    setData(prev => [...prev, newCompte])
    handleMenuClose()
  }

  const handleToggleStatus = (compteId: string) => {
    setData(prev =>
      prev.map(compte =>
        compte.id === compteId
          ? {
              ...compte,
              status: compte.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : compte
      )
    )
    handleMenuClose()
  }

  const handleDeleteCompte = (compteId: string) => {
    setData(prev => prev.filter(compte => compte.id !== compteId))
    handleMenuClose()
  }

  const handleSaveCompte = () => {
    if (isEditing && selectedCompte) {
      // Update existing compte
      setData(prev =>
        prev.map(compte =>
          compte.id === selectedCompte.id
            ? {
                ...compte,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : compte
        )
      )
    } else {
      // Create new compte
      const newCompte: CompteType = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      }

      setData(prev => [...prev, newCompte])
    }

    setOpenDialog(false)
    setSelectedCompte(null)
  }

  const handleFormChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      <Card>
        <CardHeader
          className='flex-wrap gap-x-4 gap-y-2'
          title={
            <Typography variant='h5' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('compte.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('compte.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('compte.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateCompte}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('compte.actions.newCompte')}
              </Button>
            </div>
          }
        />

        <div className='overflow-x-auto'>
          <table className={tableStyles.table} dir={isRTL ? 'rtl' : 'ltr'}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>
                      {header.isPlaceholder ? null : (
                        <div
                          className={classnames({
                            'flex items-center': header.column.getIsSorted(),
                            'cursor-pointer select-none': header.column.getCanSort()
                          })}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <i className='tabler-chevron-up text-xl' />,
                            desc: <i className='tabler-chevron-down text-xl' />
                          }[header.column.getIsSorted() as 'asc' | 'desc'] ?? null}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table
                .getRowModel()
                .rows.slice(0, table.getState().pagination.pageSize)
                .map(row => {
                  return (
                    <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                      {row.getVisibleCells().map(cell => (
                        <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                      ))}
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </div>
        <TablePagination
          component={() => <TablePaginationComponent table={table} />}
          count={table.getFilteredRowModel().rows.length}
          rowsPerPage={table.getState().pagination.pageSize}
          page={table.getState().pagination.pageIndex}
          onPageChange={(_, page) => {
            table.setPageIndex(page)
          }}
          onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
        />
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth='sm'
        fullWidth
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <DialogTitle dir={isRTL ? 'rtl' : 'ltr'}>
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            <Typography>
              {isEditing
                ? `${t('compte.modal.editTitle')} ${selectedCompte?.accountNumber}`
                : t('compte.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Bank Selection */}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>{t('compte.fields.bank')}</InputLabel>
                <Select
                  value={formData.bankId}
                  label={t('compte.fields.bank')}
                  onChange={e => handleFormChange('bankId', e.target.value)}
                  disabled={!isEditing && selectedCompte !== null}
                  required
                >
                  {banksData.map(bank => (
                    <MenuItem key={bank.id} value={bank.id}>
                      {bank.name} ({bank.code})
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Account Number */}
            <Grid item xs={12}>
              <CustomTextField
                fullWidth
                label={t('compte.fields.accountNumber')}
                value={formData.accountNumber}
                placeholder={t('compte.placeholders.accountNumber')}
                onChange={e => handleFormChange('accountNumber', e.target.value)}
                disabled={!isEditing && selectedCompte !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Nom Accompagnon */}
            <Grid item xs={12}>
              <CustomTextField
                fullWidth
                label={t('compte.fields.nomAccompagnon')}
                value={formData.nomAccompagnon}
                placeholder={t('compte.placeholders.nomAccompagnon')}
                onChange={e => handleFormChange('nomAccompagnon', e.target.value)}
                disabled={!isEditing && selectedCompte !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Account Type */}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>{t('compte.fields.accountType')}</InputLabel>
                <Select
                  value={formData.accountType}
                  label={t('compte.fields.accountType')}
                  onChange={e => handleFormChange('accountType', e.target.value)}
                  disabled={!isEditing && selectedCompte !== null}
                  required
                >
                  <MenuItem value='compte_bancaire'>{t('compte.accountTypes.compte_bancaire')}</MenuItem>
                  <MenuItem value='caisse'>{t('compte.accountTypes.caisse')}</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Status */}
            <Grid item xs={12}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {t('compte.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedCompte !== null}
                      color='success'
                    />
                  }
                  label={
                    <Typography dir={isRTL ? 'rtl' : 'ltr'}>
                      {formData.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                    </Typography>
                  }
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                />
              </div>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions className={`p-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>

          {(isEditing || selectedCompte === null) && (
            <Button
              onClick={handleSaveCompte}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.bankId || !formData.accountNumber || !formData.nomAccompagnon}
            >
              {isEditing ? t('common.actions.update') : t('common.actions.create')}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: isRTL ? 'left' : 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: isRTL ? 'left' : 'right'
        }}
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <MenuItem onClick={() => menuCompte && handleViewCompte(menuCompte)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-eye mie-2' />
            <Typography>{t('common.actions.view')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuCompte && handleDuplicateCompte(menuCompte)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-copy mie-2' />
            <Typography>{t('common.actions.duplicate')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuCompte && handleToggleStatus(menuCompte.id)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${menuCompte?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
            <Typography>
              {menuCompte?.status === 'active' ? t('compte.actions.deactivate') : t('compte.actions.activate')}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuCompte && handleDeleteCompte(menuCompte.id)} sx={{ color: 'error.main' }}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-trash mie-2' />
            <Typography>{t('common.actions.delete')}</Typography>
          </div>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default ListeComptePage
