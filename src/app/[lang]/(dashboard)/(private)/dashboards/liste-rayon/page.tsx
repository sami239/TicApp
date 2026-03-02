'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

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
import Grid from '@mui/material/Grid2'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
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

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@/components/TablePaginationComponent'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

declare module '@tanstack/table-core' {
  interface FilterFns {
    fuzzy: FilterFn<unknown>
  }
  interface FilterMeta {
    itemRank: RankingInfo
  }
}

// Types
type RayonType = {
  id: string
  code: string
  libelle: string
  description: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
  articlesCount: number
}

// Dummy data
const rayonsData: RayonType[] = [
  {
    id: '1',
    code: 'RAY001',
    libelle: 'Électronique',
    description: 'Appareils électroniques et accessoires',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    articlesCount: 156
  },
  {
    id: '2',
    code: 'RAY002',
    libelle: 'Vêtements',
    description: 'Vêtements pour hommes, femmes et enfants',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-10',
    articlesCount: 89
  },
  {
    id: '3',
    code: 'RAY003',
    libelle: 'Alimentaire',
    description: 'Produits alimentaires et boissons',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
    articlesCount: 234
  },
  {
    id: '4',
    code: 'RAY004',
    libelle: 'Cosmétiques',
    description: 'Produits de beauté et cosmétiques',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-20',
    articlesCount: 67
  },
  {
    id: '5',
    code: 'RAY005',
    libelle: 'Meubles',
    description: 'Mobilier et décoration',
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25',
    articlesCount: 45
  },
  {
    id: '6',
    code: 'RAY006',
    libelle: 'Livres',
    description: 'Livres et publications',
    status: 'active',
    createdAt: '2024-02-15',
    updatedAt: '2024-03-01',
    articlesCount: 178
  },
  {
    id: '7',
    code: 'RAY007',
    libelle: 'Sports',
    description: 'Articles de sport et loisirs',
    status: 'active',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-05',
    articlesCount: 123
  },
  {
    id: '8',
    code: 'RAY008',
    libelle: 'Jouets',
    description: 'Jouets et jeux pour enfants',
    status: 'inactive',
    createdAt: '2024-02-25',
    updatedAt: '2024-03-10',
    articlesCount: 92
  }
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
const columnHelper = createColumnHelper<RayonType>()

const ListeRayonPage = () => {
  // Translation hook
  const t = useT()

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<RayonType[]>(rayonsData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedRayon, setSelectedRayon] = useState<RayonType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuRayon, setMenuRayon] = useState<RayonType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    libelle: '',
    description: '',
    status: 'active' as 'active' | 'inactive'
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, rayon: RayonType) => {
    setAnchorEl(event.currentTarget)
    setMenuRayon(rayon)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuRayon(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<RayonType, any>[]>(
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
      columnHelper.accessor('code', {
        header: t('rayon.fields.code'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary'>
            {row.original.code}
          </Typography>
        )
      }),
      columnHelper.accessor('libelle', {
        header: t('rayon.fields.libelle'),
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Typography className='font-medium' color='text.primary'>
              {row.original.libelle}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              {row.original.description}
            </Typography>
          </div>
        )
      }),

      columnHelper.accessor('status', {
        header: t('rayon.fields.status'),
        cell: ({ row }) => (
          <Chip
            label={row.original.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
            size='small'
            color={row.original.status === 'active' ? 'success' : 'error'}
            variant='tonal'
          />
        )
      }),
      columnHelper.accessor('createdAt', {
        header: t('rayon.fields.createdAt'),
        cell: ({ row }) => (
          <Typography color='text.primary'>{new Date(row.original.createdAt).toLocaleDateString('fr-FR')}</Typography>
        )
      }),
      columnHelper.accessor('updatedAt', {
        header: t('rayon.fields.updatedAt'),
        cell: ({ row }) => (
          <Typography color='text.primary'>{new Date(row.original.updatedAt).toLocaleDateString('fr-FR')}</Typography>
        )
      }),
      columnHelper.accessor('id', {
        header: t('common.labels.actions'),
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleEditRayon(row.original)}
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
    [t]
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
  const handleCreateRayon = () => {
    setSelectedRayon(null)
    setIsEditing(false)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active'
    })
    setOpenDialog(true)
  }

  const handleEditRayon = (rayon: RayonType) => {
    setSelectedRayon(rayon)
    setIsEditing(true)
    setFormData({
      code: rayon.code,
      libelle: rayon.libelle,
      description: rayon.description,
      status: rayon.status
    })
    setOpenDialog(true)
  }

  const handleViewRayon = (rayon: RayonType) => {
    setSelectedRayon(rayon)
    setIsEditing(false)
    setFormData({
      code: rayon.code,
      libelle: rayon.libelle,
      description: rayon.description,
      status: rayon.status
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleDuplicateRayon = (rayon: RayonType) => {
    const newRayon: RayonType = {
      ...rayon,
      id: Date.now().toString(),
      code: `${rayon.code}_COPY`,
      libelle: `${rayon.libelle} (${t('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      articlesCount: 0
    }

    setData(prev => [...prev, newRayon])
    handleMenuClose()
  }

  const handleToggleStatus = (rayonId: string) => {
    setData(prev =>
      prev.map(rayon =>
        rayon.id === rayonId
          ? {
              ...rayon,
              status: rayon.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : rayon
      )
    )
    handleMenuClose()
  }

  const handleDeleteRayon = (rayonId: string) => {
    setData(prev => prev.filter(rayon => rayon.id !== rayonId))
    handleMenuClose()
  }

  const handleSaveRayon = () => {
    if (isEditing && selectedRayon) {
      // Update existing rayon
      setData(prev =>
        prev.map(rayon =>
          rayon.id === selectedRayon.id
            ? {
                ...rayon,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : rayon
        )
      )
    } else {
      // Create new rayon
      const newRayon: RayonType = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        articlesCount: 0
      }

      setData(prev => [...prev, newRayon])
    }

    setOpenDialog(false)
    setSelectedRayon(null)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active'
    })
  }

  const handleFormChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <>
      <Card>
        <CardHeader
          className='flex-wrap gap-x-4 gap-y-2'
          title={t('rayon.title')}
          subheader={t('rayon.subtitle')}
          action={
            <div className='flex items-center gap-4'>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('rayon.placeholders.search')}
                size='small'
              />
              <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateRayon}>
                {t('rayon.actions.newRayon')}
              </Button>
            </div>
          }
        />

        <div className='overflow-x-auto'>
          <table className={tableStyles.table}>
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
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth='md' fullWidth>
        <DialogTitle>
          <div className='flex items-center gap-2'>
            <i className={`${isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            {isEditing ? `${t('rayon.modal.editTitle')} ${selectedRayon?.libelle}` : t('rayon.modal.createTitle')}
          </div>
        </DialogTitle>

        <DialogContent>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4 flex items-center gap-2'>
                <i className='tabler-info-circle text-lg' />
                {t('rayon.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Code and Status Row */}
            <Grid size={{ xs: 12, sm: 6 }}></Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary'>
                  {t('rayon.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedRayon !== null}
                      color='success'
                    />
                  }
                  label={
                    <div className='flex items-center gap-2'>
                      <i className={`${formData.status === 'active' ? 'tabler-check' : 'tabler-x'} text-sm`} />
                      {formData.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                    </div>
                  }
                />
              </div>
            </Grid>

            {/* Libellé */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('rayon.fields.libelle')}
                value={formData.libelle}
                placeholder={t('rayon.placeholders.libelle')}
                onChange={e => handleFormChange('libelle', e.target.value)}
                disabled={!isEditing && selectedRayon !== null}
                required
              />
            </Grid>

            {/* Description */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('rayon.fields.description')}
                value={formData.description}
                placeholder={t('rayon.placeholders.description')}
                onChange={e => handleFormChange('description', e.target.value)}
                multiline
                rows={4}
                disabled={!isEditing && selectedRayon !== null}
              />
            </Grid>

            {/* Additional Information Section (for editing existing items) */}
            {selectedRayon && (
              <>
                <Grid size={{ xs: 12 }}>
                  <Typography variant='h6' className='mbe-4 mts-4 flex items-center gap-2'>
                    <i className='tabler-chart-bar text-lg' />
                    {t('rayon.modal.sections.statistics')}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-primary-50'>
                    <div className='flex items-center gap-2 mbe-2'>
                      <i className='tabler-package text-primary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('rayon.fields.articlesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='primary'>
                      {selectedRayon.articlesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-success-50'>
                    <div className='flex items-center gap-2 mbe-2'>
                      <i className='tabler-calendar-plus text-success' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('rayon.fields.createdAt')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='success.main'>
                      {new Date(selectedRayon.createdAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-warning-50'>
                    <div className='flex items-center gap-2 mbe-2'>
                      <i className='tabler-calendar-event text-warning' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('rayon.fields.updatedAt')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='warning.main'>
                      {new Date(selectedRayon.updatedAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </div>
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>

        <DialogActions className='p-6 pt-4'>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>

          {(isEditing || selectedRayon === null) && (
            <Button
              onClick={handleSaveRayon}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.code || !formData.libelle}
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
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <MenuItem onClick={() => menuRayon && handleViewRayon(menuRayon)}>
          <i className='tabler-eye mie-2' />
          {t('common.actions.view')}
        </MenuItem>
        <MenuItem onClick={() => menuRayon && handleDuplicateRayon(menuRayon)}>
          <i className='tabler-copy mie-2' />
          {t('common.actions.duplicate')}
        </MenuItem>
        <MenuItem onClick={() => menuRayon && handleToggleStatus(menuRayon.id)}>
          <i className={`${menuRayon?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
          {menuRayon?.status === 'active' ? t('rayon.actions.deactivate') : t('rayon.actions.activate')}
        </MenuItem>
        <MenuItem onClick={() => menuRayon && handleDeleteRayon(menuRayon.id)} sx={{ color: 'error.main' }}>
          <i className='tabler-trash mie-2' />
          {t('common.actions.delete')}
        </MenuItem>
      </Menu>
    </>
  )
}

export default ListeRayonPage
