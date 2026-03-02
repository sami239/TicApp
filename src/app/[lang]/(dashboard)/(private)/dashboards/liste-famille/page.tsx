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
type FamilleType = {
  id: string
  code: string
  libelle: string
  description: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
  sousFamillesCount: number
  articlesCount: number
  image?: string
}

// Dummy data
const famillesData: FamilleType[] = [
  {
    id: '1',
    code: 'FAM001',
    libelle: 'Électronique',
    description: 'Produits électroniques et composants',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    sousFamillesCount: 8,
    articlesCount: 156,
    image: '/images/categories/electronics.jpg'
  },
  {
    id: '2',
    code: 'FAM002',
    libelle: 'Vêtements',
    description: 'Vêtements et accessoires de mode',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-10',
    sousFamillesCount: 5,
    articlesCount: 89,
    image: '/images/categories/clothing.jpg'
  },
  {
    id: '3',
    code: 'FAM003',
    libelle: 'Alimentaire',
    description: 'Produits alimentaires et boissons',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
    sousFamillesCount: 12,
    articlesCount: 234,
    image: '/images/categories/food.jpg'
  },
  {
    id: '4',
    code: 'FAM004',
    libelle: 'Cosmétiques',
    description: 'Produits de beauté et soins personnels',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-20',
    sousFamillesCount: 6,
    articlesCount: 67,
    image: '/images/categories/cosmetics.jpg'
  },
  {
    id: '5',
    code: 'FAM005',
    libelle: 'Mobilier',
    description: 'Meubles et décoration intérieure',
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25',
    sousFamillesCount: 4,
    articlesCount: 45,
    image: '/images/categories/furniture.jpg'
  },
  {
    id: '6',
    code: 'FAM006',
    libelle: 'Librairie',
    description: 'Livres, magazines et fournitures de bureau',
    status: 'active',
    createdAt: '2024-02-15',
    updatedAt: '2024-03-01',
    sousFamillesCount: 7,
    articlesCount: 178,
    image: '/images/categories/books.jpg'
  },
  {
    id: '7',
    code: 'FAM007',
    libelle: 'Sports & Loisirs',
    description: 'Articles de sport et équipements de loisir',
    status: 'active',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-05',
    sousFamillesCount: 9,
    articlesCount: 123,
    image: '/images/categories/sports.jpg'
  },
  {
    id: '8',
    code: 'FAM008',
    libelle: 'Automobile',
    description: 'Pièces et accessoires automobiles',
    status: 'active',
    createdAt: '2024-02-25',
    updatedAt: '2024-03-10',
    sousFamillesCount: 15,
    articlesCount: 267,
    image: '/images/categories/automotive.jpg'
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
const columnHelper = createColumnHelper<FamilleType>()

const ListeFamillePage = () => {
  // Translation hook
  const t = useT()
  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<FamilleType[]>(famillesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedFamille, setSelectedFamille] = useState<FamilleType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuFamille, setMenuFamille] = useState<FamilleType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    libelle: '',
    description: '',
    status: 'active' as 'active' | 'inactive',
    image: ''
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, famille: FamilleType) => {
    setAnchorEl(event.currentTarget)
    setMenuFamille(famille)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuFamille(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<FamilleType, any>[]>(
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
        header: t('famille.fields.code'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.code}
          </Typography>
        )
      }),
      columnHelper.accessor('libelle', {
        header: t('famille.fields.libelle'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className='w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center'>
              <i className='tabler-category text-primary text-lg' />
            </div>
            <div className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
              <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
                {row.original.libelle}
              </Typography>
              <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                {row.original.description}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('sousFamillesCount', {
        header: t('famille.fields.sousFamillesCount'),
        cell: ({ row }) => (
          <Chip
            label={`${row.original.sousFamillesCount} ${t('famille.labels.sousFamilles')}`}
            size='small'
            variant='outlined'
            color='secondary'
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('articlesCount', {
        header: t('famille.fields.articlesCount'),
        cell: ({ row }) => (
          <Chip
            label={`${row.original.articlesCount} ${t('famille.labels.articles')}`}
            size='small'
            variant='outlined'
            color='primary'
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('status', {
        header: t('famille.fields.status'),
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
        header: t('famille.fields.createdAt'),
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
              onClick={() => handleEditFamille(row.original)}
              title={t('common.actions.update')}
            >
              <i className='tabler-edit' />
            </IconButton>
            <IconButton
              size='small'
              color='info'
              onClick={() => handleViewSousFamilles(row.original)}
              title={t('famille.actions.viewSousFamilles')}
            >
              <i className='tabler-list-details' />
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
  const handleCreateFamille = () => {
    setSelectedFamille(null)
    setIsEditing(false)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active',
      image: ''
    })
    setOpenDialog(true)
  }

  const handleEditFamille = (famille: FamilleType) => {
    setSelectedFamille(famille)
    setIsEditing(true)
    setFormData({
      code: famille.code,
      libelle: famille.libelle,
      description: famille.description,
      status: famille.status,
      image: famille.image || ''
    })
    setOpenDialog(true)
  }

  const handleViewFamille = (famille: FamilleType) => {
    setSelectedFamille(famille)
    setIsEditing(false)
    setFormData({
      code: famille.code,
      libelle: famille.libelle,
      description: famille.description,
      status: famille.status,
      image: famille.image || ''
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleViewSousFamilles = (famille: FamilleType) => {
    // Navigate to sous-familles page with famille filter
    window.location.href = `/${locale}/dashboards/liste-sous-famille?famille=${famille.id}`
  }

  const handleDuplicateFamille = (famille: FamilleType) => {
    const newFamille: FamilleType = {
      ...famille,
      id: Date.now().toString(),
      code: `${famille.code}_COPY`,
      libelle: `${famille.libelle} (${t('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      sousFamillesCount: 0,
      articlesCount: 0
    }

    setData(prev => [...prev, newFamille])
    handleMenuClose()
  }

  const handleToggleStatus = (familleId: string) => {
    setData(prev =>
      prev.map(famille =>
        famille.id === familleId
          ? {
              ...famille,
              status: famille.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : famille
      )
    )
    handleMenuClose()
  }

  const handleDeleteFamille = (familleId: string) => {
    setData(prev => prev.filter(famille => famille.id !== familleId))
    handleMenuClose()
  }

  const handleSaveFamille = () => {
    if (isEditing && selectedFamille) {
      // Update existing famille
      setData(prev =>
        prev.map(famille =>
          famille.id === selectedFamille.id
            ? {
                ...famille,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : famille
        )
      )
    } else {
      // Create new famille
      const newFamille: FamilleType = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        sousFamillesCount: 0,
        articlesCount: 0
      }

      setData(prev => [...prev, newFamille])
    }

    setOpenDialog(false)
    setSelectedFamille(null)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active',
      image: ''
    })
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
              {t('famille.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('famille.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('famille.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateFamille}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('famille.actions.newFamille')}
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
        maxWidth='md'
        fullWidth
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <DialogTitle dir={isRTL ? 'rtl' : 'ltr'}>
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            <Typography>
              {isEditing
                ? `${t('famille.modal.editTitle')} ${selectedFamille?.libelle}`
                : t('famille.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className={`mbe-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <i className='tabler-info-circle text-lg' />
                {t('famille.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Code and Status */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('famille.fields.code')}
                value={formData.code}
                placeholder={t('famille.placeholders.code')}
                onChange={e => handleFormChange('code', e.target.value)}
                disabled={!isEditing && selectedFamille !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {t('famille.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedFamille !== null}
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

            {/* Libellé */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('famille.fields.libelle')}
                value={formData.libelle}
                placeholder={t('famille.placeholders.libelle')}
                onChange={e => handleFormChange('libelle', e.target.value)}
                disabled={!isEditing && selectedFamille !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Description */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('famille.fields.description')}
                value={formData.description}
                placeholder={t('famille.placeholders.description')}
                onChange={e => handleFormChange('description', e.target.value)}
                multiline
                rows={4}
                disabled={!isEditing && selectedFamille !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Image URL */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('famille.fields.image')}
                value={formData.image}
                placeholder={t('famille.placeholders.image')}
                onChange={e => handleFormChange('image', e.target.value)}
                disabled={!isEditing && selectedFamille !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Statistics Section (for editing existing items) */}
            {selectedFamille && (
              <>
                <Grid size={{ xs: 12 }}>
                  <Typography
                    variant='h6'
                    className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <i className='tabler-chart-bar text-lg' />
                    {t('famille.modal.sections.statistics')}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-secondary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-list-details text-secondary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('famille.fields.sousFamillesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='secondary'>
                      {selectedFamille.sousFamillesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-primary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-package text-primary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('famille.fields.articlesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='primary'>
                      {selectedFamille.articlesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-success-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-calendar-plus text-success' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('famille.fields.createdAt')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='success.main'>
                      {new Date(selectedFamille.createdAt).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')}
                    </Typography>
                  </div>
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>

        <DialogActions className={`p-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>

          {(isEditing || selectedFamille === null) && (
            <Button
              onClick={handleSaveFamille}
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
          horizontal: isRTL ? 'left' : 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: isRTL ? 'left' : 'right'
        }}
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <MenuItem onClick={() => menuFamille && handleViewFamille(menuFamille)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-eye mie-2' />
            <Typography>{t('common.actions.view')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFamille && handleViewSousFamilles(menuFamille)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-list-details mie-2' />
            <Typography>{t('famille.actions.viewSousFamilles')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFamille && handleDuplicateFamille(menuFamille)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-copy mie-2' />
            <Typography>{t('common.actions.duplicate')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFamille && handleToggleStatus(menuFamille.id)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${menuFamille?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
            <Typography>
              {menuFamille?.status === 'active' ? t('famille.actions.deactivate') : t('famille.actions.activate')}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFamille && handleDeleteFamille(menuFamille.id)} sx={{ color: 'error.main' }}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-trash mie-2' />
            <Typography>{t('common.actions.delete')}</Typography>
          </div>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default ListeFamillePage
