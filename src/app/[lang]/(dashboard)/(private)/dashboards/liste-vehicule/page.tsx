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
type VehiculeType = {
  id: string
  marque: string
  reference: string
  masse: number
  volume: number
  nSerie: string
  compteur: number
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

// Dummy data
const vehiculesData: VehiculeType[] = [
  {
    id: '1',
    marque: 'Toyota',
    reference: 'Camry 2023',
    masse: 1500,
    volume: 2.5,
    nSerie: 'TOY123456789',
    compteur: 15000,
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '2',
    marque: 'BMW',
    reference: 'X5 2022',
    masse: 2200,
    volume: 3.0,
    nSerie: 'BMW987654321',
    compteur: 8500,
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-10'
  },
  {
    id: '3',
    marque: 'Mercedes',
    reference: 'C-Class 2023',
    masse: 1800,
    volume: 2.0,
    nSerie: 'MER456789123',
    compteur: 5200,
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15'
  },
  {
    id: '4',
    marque: 'Audi',
    reference: 'A4 2022',
    masse: 1650,
    volume: 2.0,
    nSerie: 'AUD789123456',
    compteur: 12000,
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-20'
  },
  {
    id: '5',
    marque: 'Peugeot',
    reference: '308 2023',
    masse: 1400,
    volume: 1.6,
    nSerie: 'PEU321654987',
    compteur: 7800,
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25'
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
const columnHelper = createColumnHelper<VehiculeType>()

const ListeVehiculePage = () => {
  // Translation function with default FR/EN
  const t = (key: string) => {
    const translations: Record<string, string> = {
      // Vehicle translations
      'vehicule.title': 'Gestion des Véhicules',
      'vehicule.subtitle': 'Gérez votre flotte de véhicules efficacement',
      'vehicule.fields.marque': 'Marque',
      'vehicule.fields.reference': 'Référence',
      'vehicule.fields.masse': 'Masse',
      'vehicule.fields.volume': 'Volume',
      'vehicule.fields.nSerie': 'N° Série',
      'vehicule.fields.compteur': 'Compteur',
      'vehicule.fields.status': 'Statut',
      'vehicule.fields.createdAt': 'Date de création',
      'vehicule.placeholders.search': 'Rechercher véhicules...',
      'vehicule.placeholders.marque': 'Ex: Toyota, BMW, Mercedes',
      'vehicule.placeholders.reference': 'Ex: Camry 2023, X5 2022',
      'vehicule.placeholders.nSerie': 'Ex: TOY123456789',
      'vehicule.actions.newVehicule': 'Nouveau Véhicule',
      'vehicule.actions.activate': 'Activer',
      'vehicule.actions.deactivate': 'Désactiver',
      'vehicule.modal.createTitle': 'Créer un nouveau véhicule',
      'vehicule.modal.editTitle': 'Modifier le véhicule',
      'vehicule.modal.sections.basicInfo': 'Informations de base',
      'vehicule.modal.sections.technical': 'Caractéristiques techniques',

      // Common translations
      'common.status.active': 'Actif',
      'common.status.inactive': 'Inactif',
      'common.labels.actions': 'Actions',
      'common.labels.copy': 'Copie',
      'common.actions.view': 'Voir',
      'common.actions.update': 'Modifier',
      'common.actions.create': 'Créer',
      'common.actions.delete': 'Supprimer',
      'common.actions.duplicate': 'Dupliquer',
      'common.actions.cancel': 'Annuler'
    }

    return translations[key] || key
  }

  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<VehiculeType[]>(vehiculesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedVehicule, setSelectedVehicule] = useState<VehiculeType | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    marque: '',
    reference: '',
    masse: 0,
    volume: 0,
    nSerie: '',
    compteur: 0,
    status: 'active' as 'active' | 'inactive'
  })

  // Hooks
  const columns = useMemo<ColumnDef<VehiculeType, any>[]>(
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
      columnHelper.accessor('marque', {
        header: t('vehicule.fields.marque'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.marque}
          </Typography>
        )
      }),
      columnHelper.accessor('reference', {
        header: t('vehicule.fields.reference'),
        cell: ({ row }) => (
          <div className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
            <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
              {row.original.reference}
            </Typography>
            <Typography
              variant='body2'
              color='text.secondary'
              dir={isRTL ? 'rtl' : 'ltr'}
              sx={{ fontFamily: 'monospace' }}
            >
              {row.original.nSerie}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('masse', {
        header: t('vehicule.fields.masse'),
        cell: ({ row }) => <Typography color='text.primary'>{row.original.masse.toLocaleString()} kg</Typography>
      }),
      columnHelper.accessor('volume', {
        header: t('vehicule.fields.volume'),
        cell: ({ row }) => <Typography color='text.primary'>{row.original.volume} L</Typography>
      }),
      columnHelper.accessor('compteur', {
        header: t('vehicule.fields.compteur'),
        cell: ({ row }) => <Typography color='text.primary'>{row.original.compteur.toLocaleString()} km</Typography>
      }),
      columnHelper.accessor('status', {
        header: t('vehicule.fields.status'),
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
        header: t('vehicule.fields.createdAt'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {new Date(row.original.createdAt).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')}
          </Typography>
        )
      }),
      columnHelper.accessor('id', {
        header: t('common.labels.actions'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleViewVehicule(row.original)}
              title={t('common.actions.view')}
            >
              <i className='tabler-eye' />
            </IconButton>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleEditVehicule(row.original)}
              title={t('common.actions.update')}
            >
              <i className='tabler-edit' />
            </IconButton>
            <IconButton
              size='small'
              color='info'
              onClick={() => handleDuplicateVehicule(row.original)}
              title={t('common.actions.duplicate')}
            >
              <i className='tabler-copy' />
            </IconButton>
            <IconButton
              size='small'
              color={row.original.status === 'active' ? 'warning' : 'success'}
              onClick={() => handleToggleStatus(row.original.id)}
              title={
                row.original.status === 'active' ? t('vehicule.actions.deactivate') : t('vehicule.actions.activate')
              }
            >
              <i className={row.original.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} />
            </IconButton>
            <IconButton
              size='small'
              color='error'
              onClick={() => handleDeleteVehicule(row.original.id)}
              title={t('common.actions.delete')}
            >
              <i className='tabler-trash' />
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
  const handleCreateVehicule = () => {
    setSelectedVehicule(null)
    setIsEditing(false)
    setFormData({
      marque: '',
      reference: '',
      masse: 0,
      volume: 0,
      nSerie: '',
      compteur: 0,
      status: 'active'
    })
    setOpenDialog(true)
  }

  const handleEditVehicule = (vehicule: VehiculeType) => {
    setSelectedVehicule(vehicule)
    setIsEditing(true)
    setFormData({
      marque: vehicule.marque,
      reference: vehicule.reference,
      masse: vehicule.masse,
      volume: vehicule.volume,
      nSerie: vehicule.nSerie,
      compteur: vehicule.compteur,
      status: vehicule.status
    })
    setOpenDialog(true)
  }

  const handleViewVehicule = (vehicule: VehiculeType) => {
    setSelectedVehicule(vehicule)
    setIsEditing(false)
    setFormData({
      marque: vehicule.marque,
      reference: vehicule.reference,
      masse: vehicule.masse,
      volume: vehicule.volume,
      nSerie: vehicule.nSerie,
      compteur: vehicule.compteur,
      status: vehicule.status
    })
    setOpenDialog(true)
  }

  const handleDuplicateVehicule = (vehicule: VehiculeType) => {
    const newVehicule: VehiculeType = {
      ...vehicule,
      id: Date.now().toString(),
      marque: vehicule.marque,
      reference: `${vehicule.reference} (${t('common.labels.copy')})`,
      nSerie: `${vehicule.nSerie}_COPY`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }

    setData(prev => [...prev, newVehicule])
  }

  const handleToggleStatus = (vehiculeId: string) => {
    setData(prev =>
      prev.map(vehicule =>
        vehicule.id === vehiculeId
          ? {
              ...vehicule,
              status: vehicule.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : vehicule
      )
    )
  }

  const handleDeleteVehicule = (vehiculeId: string) => {
    setData(prev => prev.filter(vehicule => vehicule.id !== vehiculeId))
  }

  const handleSaveVehicule = () => {
    if (isEditing && selectedVehicule) {
      // Update existing vehicule
      setData(prev =>
        prev.map(vehicule =>
          vehicule.id === selectedVehicule.id
            ? {
                ...vehicule,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : vehicule
        )
      )
    } else {
      // Create new vehicule
      const newVehicule: VehiculeType = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      }

      setData(prev => [...prev, newVehicule])
    }

    setOpenDialog(false)
    setSelectedVehicule(null)
    setFormData({
      marque: '',
      reference: '',
      masse: 0,
      volume: 0,
      nSerie: '',
      compteur: 0,
      status: 'active'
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
              {t('vehicule.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('vehicule.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('vehicule.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateVehicule}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('vehicule.actions.newVehicule')}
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
              {isEditing
                ? `${t('vehicule.modal.editTitle')} ${selectedVehicule?.marque} ${selectedVehicule?.reference}`
                : t('vehicule.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className={`mbe-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <i className='tabler-info-circle text-lg' />
                {t('vehicule.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Marque and Status */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('vehicule.fields.marque')}
                value={formData.marque}
                placeholder={t('vehicule.placeholders.marque')}
                onChange={e => handleFormChange('marque', e.target.value)}
                disabled={!isEditing && selectedVehicule !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {t('vehicule.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedVehicule !== null}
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

            {/* Référence */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('vehicule.fields.reference')}
                value={formData.reference}
                placeholder={t('vehicule.placeholders.reference')}
                onChange={e => handleFormChange('reference', e.target.value)}
                disabled={!isEditing && selectedVehicule !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* N° Série */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('vehicule.fields.nSerie')}
                value={formData.nSerie}
                placeholder={t('vehicule.placeholders.nSerie')}
                onChange={e => handleFormChange('nSerie', e.target.value)}
                disabled={!isEditing && selectedVehicule !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr', fontFamily: 'monospace' }
                }}
              />
            </Grid>

            {/* Technical Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-settings text-lg' />
                {t('vehicule.modal.sections.technical')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('vehicule.fields.masse')}
                value={formData.masse}
                onChange={e => handleFormChange('masse', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedVehicule !== null}
                required
                InputProps={{
                  endAdornment: <InputAdornment position='end'>kg</InputAdornment>,
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('vehicule.fields.volume')}
                value={formData.volume}
                onChange={e => handleFormChange('volume', parseFloat(e.target.value) || 0)}
                disabled={!isEditing && selectedVehicule !== null}
                required
                InputProps={{
                  endAdornment: <InputAdornment position='end'>L</InputAdornment>,
                  inputProps: { step: '0.1', min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('vehicule.fields.compteur')}
                value={formData.compteur}
                onChange={e => handleFormChange('compteur', parseInt(e.target.value) || 0)}
                disabled={!isEditing && selectedVehicule !== null}
                required
                InputProps={{
                  endAdornment: <InputAdornment position='end'>km</InputAdornment>,
                  inputProps: { min: '0' },
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions className={`p-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>

          {(isEditing || selectedVehicule === null) && (
            <Button
              onClick={handleSaveVehicule}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.marque || !formData.reference || !formData.nSerie}
            >
              {isEditing ? t('common.actions.update') : t('common.actions.create')}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default ListeVehiculePage
