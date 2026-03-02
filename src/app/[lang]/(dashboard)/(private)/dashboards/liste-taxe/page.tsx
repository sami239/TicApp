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
import InputAdornment from '@mui/material/InputAdornment'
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
type TaxeType = {
  id: string
  code: string
  libelle: string
  description: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string

  // Tax attributes from the image
  tva_achat: boolean
  tva_vente: boolean
  droit_consommation: number
  fodec_achat: number
  fodec_vente: number
  tpe_achat: number
  eco_def: number
  prix_ttc_st: number
  transport_ht: number
  prix_rev_ttc: number
  escompte: number
  prix_net_ttc: number
  prix_net_si_grat: number
  tolerance_vente: number
  hors_fact: boolean
}

// Dummy data
const taxesData: TaxeType[] = [
  {
    id: '1',
    code: 'TVA001',
    libelle: 'TVA Standard',
    description: 'Taxe sur la valeur ajoutée standard 19%',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    tva_achat: true,
    tva_vente: true,
    droit_consommation: 0,
    fodec_achat: 1,
    fodec_vente: 1,
    tpe_achat: 0,
    eco_def: 0,
    prix_ttc_st: 0,
    transport_ht: 0,
    prix_rev_ttc: 0,
    escompte: 0,
    prix_net_ttc: 0,
    prix_net_si_grat: 0,
    tolerance_vente: 0,
    hors_fact: false
  },
  {
    id: '2',
    code: 'TVA002',
    libelle: 'TVA Réduite',
    description: 'Taxe sur la valeur ajoutée réduite 7%',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-10',
    tva_achat: true,
    tva_vente: true,
    droit_consommation: 0,
    fodec_achat: 0.5,
    fodec_vente: 0.5,
    tpe_achat: 0,
    eco_def: 0,
    prix_ttc_st: 0,
    transport_ht: 0,
    prix_rev_ttc: 0,
    escompte: 0,
    prix_net_ttc: 0,
    prix_net_si_grat: 0,
    tolerance_vente: 0,
    hors_fact: false
  },
  {
    id: '3',
    code: 'DC001',
    libelle: 'Droit de Consommation',
    description: 'Droit de consommation sur produits spécifiques',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
    tva_achat: false,
    tva_vente: false,
    droit_consommation: 15,
    fodec_achat: 0,
    fodec_vente: 0,
    tpe_achat: 0,
    eco_def: 0,
    prix_ttc_st: 0,
    transport_ht: 0,
    prix_rev_ttc: 0,
    escompte: 0,
    prix_net_ttc: 0,
    prix_net_si_grat: 0,
    tolerance_vente: 0,
    hors_fact: false
  },
  {
    id: '4',
    code: 'TPE001',
    libelle: 'TPE Standard',
    description: 'Taxe sur les Petites Entreprises',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-20',
    tva_achat: false,
    tva_vente: false,
    droit_consommation: 0,
    fodec_achat: 0,
    fodec_vente: 0,
    tpe_achat: 6,
    eco_def: 0,
    prix_ttc_st: 0,
    transport_ht: 0,
    prix_rev_ttc: 0,
    escompte: 0,
    prix_net_ttc: 0,
    prix_net_si_grat: 0,
    tolerance_vente: 0,
    hors_fact: false
  },
  {
    id: '5',
    code: 'ECO001',
    libelle: 'Eco-Def',
    description: 'Éco-défense environnementale',
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25',
    tva_achat: false,
    tva_vente: false,
    droit_consommation: 0,
    fodec_achat: 0,
    fodec_vente: 0,
    tpe_achat: 0,
    eco_def: 2.5,
    prix_ttc_st: 0,
    transport_ht: 0,
    prix_rev_ttc: 0,
    escompte: 0,
    prix_net_ttc: 0,
    prix_net_si_grat: 0,
    tolerance_vente: 0,
    hors_fact: true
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
const columnHelper = createColumnHelper<TaxeType>()

const ListeTaxePage = () => {
  // Translation hook
  const t = useT()
  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<TaxeType[]>(taxesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedTaxe, setSelectedTaxe] = useState<TaxeType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuTaxe, setMenuTaxe] = useState<TaxeType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    libelle: '',
    description: '',
    status: 'active' as 'active' | 'inactive',
    tva_achat: false,
    tva_vente: false,
    droit_consommation: 0,
    fodec_achat: 0,
    fodec_vente: 0,
    tpe_achat: 0,
    eco_def: 0,
    prix_ttc_st: 0,
    transport_ht: 0,
    prix_rev_ttc: 0,
    escompte: 0,
    prix_net_ttc: 0,
    prix_net_si_grat: 0,
    tolerance_vente: 0,
    hors_fact: false
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, taxe: TaxeType) => {
    setAnchorEl(event.currentTarget)
    setMenuTaxe(taxe)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuTaxe(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<TaxeType, any>[]>(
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
        header: t('taxe.fields.code'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.code}
          </Typography>
        )
      }),
      columnHelper.accessor('libelle', {
        header: t('taxe.fields.libelle'),
        cell: ({ row }) => (
          <div className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
            <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
              {row.original.libelle}
            </Typography>
            <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
              {row.original.description}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('tva_achat', {
        header: 'TVA',
        cell: ({ row }) => (
          <div className='flex gap-1'>
            {row.original.tva_achat && (
              <Chip label={t('taxe.labels.achat')} size='small' color='primary' variant='outlined' />
            )}
            {row.original.tva_vente && (
              <Chip label={t('taxe.labels.vente')} size='small' color='success' variant='outlined' />
            )}
          </div>
        )
      }),
      columnHelper.accessor('droit_consommation', {
        header: t('taxe.fields.droitCons'),
        cell: ({ row }) => <Typography color='text.primary'>{row.original.droit_consommation}%</Typography>
      }),
      columnHelper.accessor('fodec_achat', {
        header: 'FODEC',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Typography variant='body2' color='text.primary'>
              A: {row.original.fodec_achat}%
            </Typography>
            <Typography variant='body2' color='text.primary'>
              V: {row.original.fodec_vente}%
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('status', {
        header: t('taxe.fields.status'),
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
        header: t('taxe.fields.createdAt'),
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
              onClick={() => handleEditTaxe(row.original)}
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
  const handleCreateTaxe = () => {
    setSelectedTaxe(null)
    setIsEditing(false)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active',
      tva_achat: false,
      tva_vente: false,
      droit_consommation: 0,
      fodec_achat: 0,
      fodec_vente: 0,
      tpe_achat: 0,
      eco_def: 0,
      prix_ttc_st: 0,
      transport_ht: 0,
      prix_rev_ttc: 0,
      escompte: 0,
      prix_net_ttc: 0,
      prix_net_si_grat: 0,
      tolerance_vente: 0,
      hors_fact: false
    })
    setOpenDialog(true)
  }

  const handleEditTaxe = (taxe: TaxeType) => {
    setSelectedTaxe(taxe)
    setIsEditing(true)
    setFormData({
      code: taxe.code,
      libelle: taxe.libelle,
      description: taxe.description,
      status: taxe.status,
      tva_achat: taxe.tva_achat,
      tva_vente: taxe.tva_vente,
      droit_consommation: taxe.droit_consommation,
      fodec_achat: taxe.fodec_achat,
      fodec_vente: taxe.fodec_vente,
      tpe_achat: taxe.tpe_achat,
      eco_def: taxe.eco_def,
      prix_ttc_st: taxe.prix_ttc_st,
      transport_ht: taxe.transport_ht,
      prix_rev_ttc: taxe.prix_rev_ttc,
      escompte: taxe.escompte,
      prix_net_ttc: taxe.prix_net_ttc,
      prix_net_si_grat: taxe.prix_net_si_grat,
      tolerance_vente: taxe.tolerance_vente,
      hors_fact: taxe.hors_fact
    })
    setOpenDialog(true)
  }

  const handleViewTaxe = (taxe: TaxeType) => {
    setSelectedTaxe(taxe)
    setIsEditing(false)
    setFormData({
      code: taxe.code,
      libelle: taxe.libelle,
      description: taxe.description,
      status: taxe.status,
      tva_achat: taxe.tva_achat,
      tva_vente: taxe.tva_vente,
      droit_consommation: taxe.droit_consommation,
      fodec_achat: taxe.fodec_achat,
      fodec_vente: taxe.fodec_vente,
      tpe_achat: taxe.tpe_achat,
      eco_def: taxe.eco_def,
      prix_ttc_st: taxe.prix_ttc_st,
      transport_ht: taxe.transport_ht,
      prix_rev_ttc: taxe.prix_rev_ttc,
      escompte: taxe.escompte,
      prix_net_ttc: taxe.prix_net_ttc,
      prix_net_si_grat: taxe.prix_net_si_grat,
      tolerance_vente: taxe.tolerance_vente,
      hors_fact: taxe.hors_fact
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleDuplicateTaxe = (taxe: TaxeType) => {
    const newTaxe: TaxeType = {
      ...taxe,
      id: Date.now().toString(),
      code: `${taxe.code}_COPY`,
      libelle: `${taxe.libelle} (${t('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }

    setData(prev => [...prev, newTaxe])
    handleMenuClose()
  }

  const handleToggleStatus = (taxeId: string) => {
    setData(prev =>
      prev.map(taxe =>
        taxe.id === taxeId
          ? {
              ...taxe,
              status: taxe.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : taxe
      )
    )
    handleMenuClose()
  }

  const handleDeleteTaxe = (taxeId: string) => {
    setData(prev => prev.filter(taxe => taxe.id !== taxeId))
    handleMenuClose()
  }

  const handleSaveTaxe = () => {
    if (isEditing && selectedTaxe) {
      // Update existing taxe
      setData(prev =>
        prev.map(taxe =>
          taxe.id === selectedTaxe.id
            ? {
                ...taxe,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : taxe
        )
      )
    } else {
      // Create new taxe
      const newTaxe: TaxeType = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      }

      setData(prev => [...prev, newTaxe])
    }

    setOpenDialog(false)
    setSelectedTaxe(null)
    setFormData({
      code: '',
      libelle: '',
      description: '',
      status: 'active',
      tva_achat: false,
      tva_vente: false,
      droit_consommation: 0,
      fodec_achat: 0,
      fodec_vente: 0,
      tpe_achat: 0,
      eco_def: 0,
      prix_ttc_st: 0,
      transport_ht: 0,
      prix_rev_ttc: 0,
      escompte: 0,
      prix_net_ttc: 0,
      prix_net_si_grat: 0,
      tolerance_vente: 0,
      hors_fact: false
    })
  }

  const handleFormChange = (field: string, value: string | number | boolean) => {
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
              {t('taxe.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('taxe.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('taxe.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateTaxe}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('taxe.actions.newTaxe')}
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
        maxWidth='lg'
        fullWidth
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <DialogTitle dir={isRTL ? 'rtl' : 'ltr'}>
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            <Typography>
              {isEditing ? `${t('taxe.modal.editTitle')} ${selectedTaxe?.libelle}` : t('taxe.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className={`mbe-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <i className='tabler-info-circle text-lg' />
                {t('taxe.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Code and Status */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('taxe.fields.code')}
                value={formData.code}
                placeholder={t('taxe.placeholders.code')}
                onChange={e => handleFormChange('code', e.target.value)}
                disabled={!isEditing && selectedTaxe !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {t('taxe.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedTaxe !== null}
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
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('taxe.fields.libelle')}
                value={formData.libelle}
                placeholder={t('taxe.placeholders.libelle')}
                onChange={e => handleFormChange('libelle', e.target.value)}
                disabled={!isEditing && selectedTaxe !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Description */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('taxe.fields.description')}
                value={formData.description}
                placeholder={t('taxe.placeholders.description')}
                onChange={e => handleFormChange('description', e.target.value)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* TVA Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-percentage text-lg' />
                {t('taxe.modal.sections.tva')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.tva_achat}
                    onChange={e => handleFormChange('tva_achat', e.target.checked)}
                    disabled={!isEditing && selectedTaxe !== null}
                  />
                }
                label={t('taxe.fields.tvaAchat')}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.tva_vente}
                    onChange={e => handleFormChange('tva_vente', e.target.checked)}
                    disabled={!isEditing && selectedTaxe !== null}
                  />
                }
                label={t('taxe.fields.tvaVente')}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
            </Grid>

            {/* Tax Rates Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-calculator text-lg' />
                {t('taxe.modal.sections.rates')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.droitCons')}
                value={formData.droit_consommation}
                onChange={e => handleFormChange('droit_consommation', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.fodecAchat')}
                value={formData.fodec_achat}
                onChange={e => handleFormChange('fodec_achat', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.fodecVente')}
                value={formData.fodec_vente}
                onChange={e => handleFormChange('fodec_vente', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.tpeAchat')}
                value={formData.tpe_achat}
                onChange={e => handleFormChange('tpe_achat', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.ecoDef')}
                value={formData.eco_def}
                onChange={e => handleFormChange('eco_def', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.toleranceVente')}
                value={formData.tolerance_vente}
                onChange={e => handleFormChange('tolerance_vente', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Price Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-currency-dollar text-lg' />
                {t('taxe.modal.sections.prices')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.prixTtcSt')}
                value={formData.prix_ttc_st}
                onChange={e => handleFormChange('prix_ttc_st', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.transportHt')}
                value={formData.transport_ht}
                onChange={e => handleFormChange('transport_ht', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.prixRevTtc')}
                value={formData.prix_rev_ttc}
                onChange={e => handleFormChange('prix_rev_ttc', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.escompte')}
                value={formData.escompte}
                onChange={e => handleFormChange('escompte', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.prixNetTtc')}
                value={formData.prix_net_ttc}
                onChange={e => handleFormChange('prix_net_ttc', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('taxe.fields.prixNetSiGrat')}
                value={formData.prix_net_si_grat}
                onChange={e => handleFormChange('prix_net_si_grat', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedTaxe !== null}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Additional Options */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-settings text-lg' />
                {t('taxe.modal.sections.options')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.hors_fact}
                    onChange={e => handleFormChange('hors_fact', e.target.checked)}
                    disabled={!isEditing && selectedTaxe !== null}
                  />
                }
                label={t('taxe.fields.horsFact')}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions className={`p-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>

          {(isEditing || selectedTaxe === null) && (
            <Button
              onClick={handleSaveTaxe}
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
        <MenuItem onClick={() => menuTaxe && handleViewTaxe(menuTaxe)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-eye mie-2' />
            <Typography>{t('common.actions.view')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuTaxe && handleDuplicateTaxe(menuTaxe)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-copy mie-2' />
            <Typography>{t('common.actions.duplicate')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuTaxe && handleToggleStatus(menuTaxe.id)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${menuTaxe?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
            <Typography>
              {menuTaxe?.status === 'active' ? t('taxe.actions.deactivate') : t('taxe.actions.activate')}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuTaxe && handleDeleteTaxe(menuTaxe.id)} sx={{ color: 'error.main' }}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-trash mie-2' />
            <Typography>{t('common.actions.delete')}</Typography>
          </div>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default ListeTaxePage
