'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

import { useParams, useSearchParams } from 'next/navigation'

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
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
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
type SousFamilleType = {
  id: string
  code: string
  libelle: string
  description: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
  familleId: string
  familleLibelle: string
  articlesCount: number
  image?: string
}

type FamilleType = {
  id: string
  code: string
  libelle: string
}

// Dummy families data for dropdown
const famillesOptions: FamilleType[] = [
  { id: '1', code: 'FAM001', libelle: 'Électronique' },
  { id: '2', code: 'FAM002', libelle: 'Vêtements' },
  { id: '3', code: 'FAM003', libelle: 'Alimentaire' },
  { id: '4', code: 'FAM004', libelle: 'Cosmétiques' },
  { id: '5', code: 'FAM005', libelle: 'Mobilier' },
  { id: '6', code: 'FAM006', libelle: 'Librairie' },
  { id: '7', code: 'FAM007', libelle: 'Sports & Loisirs' },
  { id: '8', code: 'FAM008', libelle: 'Automobile' }
]

// Dummy sous-familles data
const sousFamillesData: SousFamilleType[] = [
  {
    id: '1',
    code: 'SF001',
    libelle: 'Smartphones',
    description: 'Téléphones intelligents et accessoires',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    familleId: '1',
    familleLibelle: 'Électronique',
    articlesCount: 45,
    image: '/images/subcategories/smartphones.jpg'
  },
  {
    id: '2',
    code: 'SF002',
    libelle: 'Ordinateurs portables',
    description: 'Laptops et notebooks',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-10',
    familleId: '1',
    familleLibelle: 'Électronique',
    articlesCount: 32,
    image: '/images/subcategories/laptops.jpg'
  },
  {
    id: '3',
    code: 'SF003',
    libelle: 'Composants PC',
    description: 'Processeurs, cartes mères, RAM',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
    familleId: '1',
    familleLibelle: 'Électronique',
    articlesCount: 79,
    image: '/images/subcategories/pc-components.jpg'
  },
  {
    id: '4',
    code: 'SF004',
    libelle: 'Vêtements Homme',
    description: 'Mode masculine',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-20',
    familleId: '2',
    familleLibelle: 'Vêtements',
    articlesCount: 56,
    image: '/images/subcategories/men-clothing.jpg'
  },
  {
    id: '5',
    code: 'SF005',
    libelle: 'Vêtements Femme',
    description: 'Mode féminine',
    status: 'active',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25',
    familleId: '2',
    familleLibelle: 'Vêtements',
    articlesCount: 33,
    image: '/images/subcategories/women-clothing.jpg'
  },
  {
    id: '6',
    code: 'SF006',
    libelle: 'Fruits & Légumes',
    description: 'Produits frais',
    status: 'active',
    createdAt: '2024-02-15',
    updatedAt: '2024-03-01',
    familleId: '3',
    familleLibelle: 'Alimentaire',
    articlesCount: 89,
    image: '/images/subcategories/fruits-vegetables.jpg'
  },
  {
    id: '7',
    code: 'SF007',
    libelle: 'Boissons',
    description: 'Boissons alcoolisées et non-alcoolisées',
    status: 'active',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-05',
    familleId: '3',
    familleLibelle: 'Alimentaire',
    articlesCount: 67,
    image: '/images/subcategories/beverages.jpg'
  },
  {
    id: '8',
    code: 'SF008',
    libelle: 'Soins du visage',
    description: 'Crèmes, sérums, nettoyants',
    status: 'inactive',
    createdAt: '2024-02-25',
    updatedAt: '2024-03-10',
    familleId: '4',
    familleLibelle: 'Cosmétiques',
    articlesCount: 24,
    image: '/images/subcategories/skincare.jpg'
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
const columnHelper = createColumnHelper<SousFamilleType>()

const ListeSousFamillePage = () => {
  // Translation hook
  const t = useT()
  const params = useParams()
  const searchParams = useSearchParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'
  const familleFilter = searchParams?.get('famille')

  // States
  const [rowSelection, setRowSelection] = useState({})

  const [data, setData] = useState<SousFamilleType[]>(
    familleFilter ? sousFamillesData.filter(sf => sf.familleId === familleFilter) : sousFamillesData
  )

  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedSousFamille, setSelectedSousFamille] = useState<SousFamilleType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuSousFamille, setMenuSousFamille] = useState<SousFamilleType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    libelle: '',
    description: '',
    status: 'active' as 'active' | 'inactive',
    familleId: familleFilter || '',
    image: ''
  })

  // Get current famille for breadcrumb
  const currentFamille = familleFilter ? famillesOptions.find(f => f.id === familleFilter) : null

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, sousFamille: SousFamilleType) => {
    setAnchorEl(event.currentTarget)
    setMenuSousFamille(sousFamille)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuSousFamille(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<SousFamilleType, any>[]>(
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
        header: t('sousFamille.fields.code'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.code}
          </Typography>
        )
      }),
      columnHelper.accessor('libelle', {
        header: t('sousFamille.fields.libelle'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className='w-10 h-10 rounded-lg bg-secondary-50 flex items-center justify-center'>
              <i className='tabler-category-2 text-secondary text-lg' />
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
      ...(familleFilter
        ? []
        : [
            columnHelper.accessor('familleLibelle', {
              header: t('sousFamille.fields.famille'),
              cell: ({ row }) => (
                <Chip
                  label={row.original.familleLibelle}
                  size='small'
                  variant='outlined'
                  color='info'
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                />
              )
            })
          ]),
      columnHelper.accessor('articlesCount', {
        header: t('sousFamille.fields.articlesCount'),
        cell: ({ row }) => (
          <Chip
            label={`${row.original.articlesCount} ${t('sousFamille.labels.articles')}`}
            size='small'
            variant='outlined'
            color='primary'
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('status', {
        header: t('sousFamille.fields.status'),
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
        header: t('sousFamille.fields.createdAt'),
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
              onClick={() => handleEditSousFamille(row.original)}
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
    [t, isRTL, familleFilter]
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
  const handleCreateSousFamille = () => {
    setSelectedSousFamille(null)
    setIsEditing(false)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active',
      familleId: familleFilter || '',
      image: ''
    })
    setOpenDialog(true)
  }

  const handleEditSousFamille = (sousFamille: SousFamilleType) => {
    setSelectedSousFamille(sousFamille)
    setIsEditing(true)
    setFormData({
      code: sousFamille.code,
      libelle: sousFamille.libelle,
      description: sousFamille.description,
      status: sousFamille.status,
      familleId: sousFamille.familleId,
      image: sousFamille.image || ''
    })
    setOpenDialog(true)
  }

  const handleViewSousFamille = (sousFamille: SousFamilleType) => {
    setSelectedSousFamille(sousFamille)
    setIsEditing(false)
    setFormData({
      code: sousFamille.code,
      libelle: sousFamille.libelle,
      description: sousFamille.description,
      status: sousFamille.status,
      familleId: sousFamille.familleId,
      image: sousFamille.image || ''
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleDuplicateSousFamille = (sousFamille: SousFamilleType) => {
    const newSousFamille: SousFamilleType = {
      ...sousFamille,
      id: Date.now().toString(),
      code: `${sousFamille.code}_COPY`,
      libelle: `${sousFamille.libelle} (${t('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      articlesCount: 0
    }

    setData(prev => [...prev, newSousFamille])
    handleMenuClose()
  }

  const handleToggleStatus = (sousFamilleId: string) => {
    setData(prev =>
      prev.map(sousFamille =>
        sousFamille.id === sousFamilleId
          ? {
              ...sousFamille,
              status: sousFamille.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : sousFamille
      )
    )
    handleMenuClose()
  }

  const handleDeleteSousFamille = (sousFamilleId: string) => {
    setData(prev => prev.filter(sousFamille => sousFamille.id !== sousFamilleId))
    handleMenuClose()
  }

  const handleSaveSousFamille = () => {
    const selectedFamille = famillesOptions.find(f => f.id === formData.familleId)

    if (isEditing && selectedSousFamille) {
      // Update existing sous-famille
      setData(prev =>
        prev.map(sousFamille =>
          sousFamille.id === selectedSousFamille.id
            ? {
                ...sousFamille,
                ...formData,
                familleLibelle: selectedFamille?.libelle || '',
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : sousFamille
        )
      )
    } else {
      // Create new sous-famille
      const newSousFamille: SousFamilleType = {
        id: Date.now().toString(),
        ...formData,
        familleLibelle: selectedFamille?.libelle || '',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        articlesCount: 0
      }

      setData(prev => [...prev, newSousFamille])
    }

    setOpenDialog(false)
    setSelectedSousFamille(null)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active',
      familleId: familleFilter || '',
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
      {/* Breadcrumbs */}
      <Breadcrumbs className='mb-6' dir={isRTL ? 'rtl' : 'ltr'}>
        <Link href={`/${locale}/configuration/liste-famille`} color='inherit'>
          {t('famille.title')}
        </Link>
        {currentFamille && (
          <Typography color='text.primary'>
            {currentFamille.libelle} - {t('sousFamille.title')}
          </Typography>
        )}
        {!currentFamille && <Typography color='text.primary'>{t('sousFamille.title')}</Typography>}
      </Breadcrumbs>

      <Card>
        <CardHeader
          className='flex-wrap gap-x-4 gap-y-2'
          title={
            <Typography variant='h5' dir={isRTL ? 'rtl' : 'ltr'}>
              {currentFamille ? `${t('sousFamille.title')} - ${currentFamille.libelle}` : t('sousFamille.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('sousFamille.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('sousFamille.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='outlined'
                startIcon={<i className='tabler-arrow-left' />}
                onClick={() => (window.location.href = `/${locale}/dashboards/liste-famille`)}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('sousFamille.actions.backToFamilles')}
              </Button>
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateSousFamille}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('sousFamille.actions.newSousFamille')}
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
                ? `${t('sousFamille.modal.editTitle')} ${selectedSousFamille?.libelle}`
                : t('sousFamille.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className={`mbe-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <i className='tabler-info-circle text-lg' />
                {t('sousFamille.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Code and Status */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('sousFamille.fields.code')}
                value={formData.code}
                placeholder={t('sousFamille.placeholders.code')}
                onChange={e => handleFormChange('code', e.target.value)}
                disabled={!isEditing && selectedSousFamille !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {t('sousFamille.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedSousFamille !== null}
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

            {/* Famille Selection */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label={t('sousFamille.fields.famille')}
                value={formData.familleId}
                onChange={e => handleFormChange('familleId', e.target.value)}
                disabled={(!isEditing && selectedSousFamille !== null) || !!familleFilter}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              >
                {famillesOptions.map(famille => (
                  <MenuItem key={famille.id} value={famille.id}>
                    {famille.libelle} ({famille.code})
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>

            {/* Libellé */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('sousFamille.fields.libelle')}
                value={formData.libelle}
                placeholder={t('sousFamille.placeholders.libelle')}
                onChange={e => handleFormChange('libelle', e.target.value)}
                disabled={!isEditing && selectedSousFamille !== null}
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
                label={t('sousFamille.fields.description')}
                value={formData.description}
                placeholder={t('sousFamille.placeholders.description')}
                onChange={e => handleFormChange('description', e.target.value)}
                multiline
                rows={4}
                disabled={!isEditing && selectedSousFamille !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Image URL */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('sousFamille.fields.image')}
                value={formData.image}
                placeholder={t('sousFamille.placeholders.image')}
                onChange={e => handleFormChange('image', e.target.value)}
                disabled={!isEditing && selectedSousFamille !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Statistics Section (for editing existing items) */}
            {selectedSousFamille && (
              <>
                <Grid size={{ xs: 12 }}>
                  <Typography
                    variant='h6'
                    className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <i className='tabler-chart-bar text-lg' />
                    {t('sousFamille.modal.sections.statistics')}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <div className='p-4 border rounded-lg bg-primary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-package text-primary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('sousFamille.fields.articlesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='primary'>
                      {selectedSousFamille.articlesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <div className='p-4 border rounded-lg bg-success-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-calendar-plus text-success' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('sousFamille.fields.createdAt')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='success.main'>
                      {new Date(selectedSousFamille.createdAt).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')}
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

          {(isEditing || selectedSousFamille === null) && (
            <Button
              onClick={handleSaveSousFamille}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.code || !formData.libelle || !formData.familleId}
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
        <MenuItem onClick={() => menuSousFamille && handleViewSousFamille(menuSousFamille)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-eye mie-2' />
            <Typography>{t('common.actions.view')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuSousFamille && handleDuplicateSousFamille(menuSousFamille)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-copy mie-2' />
            <Typography>{t('common.actions.duplicate')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuSousFamille && handleToggleStatus(menuSousFamille.id)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${menuSousFamille?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
            <Typography>
              {menuSousFamille?.status === 'active'
                ? t('sousFamille.actions.deactivate')
                : t('sousFamille.actions.activate')}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem
          onClick={() => menuSousFamille && handleDeleteSousFamille(menuSousFamille.id)}
          sx={{ color: 'error.main' }}
        >
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-trash mie-2' />
            <Typography>{t('common.actions.delete')}</Typography>
          </div>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default ListeSousFamillePage
