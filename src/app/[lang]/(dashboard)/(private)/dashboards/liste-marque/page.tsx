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
type MarqueType = {
  id: string
  name: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
  articlesCount: number
}

// Dummy data
const marquesData: MarqueType[] = [
  {
    id: '1',
    name: 'Samsung',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    articlesCount: 156
  },
  {
    id: '2',
    name: 'Apple',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-02-10',
    articlesCount: 234
  },
  {
    id: '3',
    name: 'Nike',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
    articlesCount: 89
  },
  {
    id: '4',
    name: 'Adidas',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-20',
    articlesCount: 45
  },
  {
    id: '5',
    name: 'Sony',
    status: 'active',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-25',
    articlesCount: 67
  },
  {
    id: '6',
    name: 'Microsoft',
    status: 'inactive',
    createdAt: '2024-02-15',
    updatedAt: '2024-03-01',
    articlesCount: 123
  },
  {
    id: '7',
    name: 'LG',
    status: 'active',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-05',
    articlesCount: 78
  },
  {
    id: '8',
    name: 'HP',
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
const columnHelper = createColumnHelper<MarqueType>()

const ListeMarquePage = () => {
  // Translation hook
  const t = useT()

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<MarqueType[]>(marquesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedMarque, setSelectedMarque] = useState<MarqueType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuMarque, setMenuMarque] = useState<MarqueType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    status: 'active' as 'active' | 'inactive'
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, marque: MarqueType) => {
    setAnchorEl(event.currentTarget)
    setMenuMarque(marque)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuMarque(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<MarqueType, any>[]>(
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
      columnHelper.accessor('name', {
        header: t('marque.fields.name'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary'>
            {row.original.name}
          </Typography>
        )
      }),
      columnHelper.accessor('articlesCount', {
        header: t('marque.fields.articlesCount'),
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <Typography className='font-medium' color='text.primary'>
              {row.original.articlesCount}
            </Typography>
            <i className='tabler-package text-sm text-gray-500' />
          </div>
        )
      }),
      columnHelper.accessor('status', {
        header: t('marque.fields.status'),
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
        header: t('marque.fields.createdAt'),
        cell: ({ row }) => (
          <Typography color='text.primary'>{new Date(row.original.createdAt).toLocaleDateString('fr-FR')}</Typography>
        )
      }),
      columnHelper.accessor('id', {
        header: t('common.labels.actions'),
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <IconButton
              size='small'
              color='info'
              onClick={() => handleViewMarque(row.original)}
              title={t('common.actions.view')}
            >
              <i className='tabler-eye' />
            </IconButton>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleEditMarque(row.original)}
              title={t('common.actions.edit')}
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
  const handleCreateMarque = () => {
    setSelectedMarque(null)
    setIsEditing(false)
    setFormData({
      name: '',
      status: 'active'
    })
    setOpenDialog(true)
  }

  const handleEditMarque = (marque: MarqueType) => {
    setSelectedMarque(marque)
    setIsEditing(true)
    setFormData({
      name: marque.name,
      status: marque.status
    })
    setOpenDialog(true)
  }

  const handleViewMarque = (marque: MarqueType) => {
    setSelectedMarque(marque)
    setIsEditing(false)
    setFormData({
      name: marque.name,
      status: marque.status
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleDuplicateMarque = (marque: MarqueType) => {
    const newMarque: MarqueType = {
      ...marque,
      id: Date.now().toString(),
      name: `${marque.name} (${t('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      articlesCount: 0
    }

    setData(prev => [...prev, newMarque])
    handleMenuClose()
  }

  const handleToggleStatus = (marqueId: string) => {
    setData(prev =>
      prev.map(marque =>
        marque.id === marqueId
          ? {
              ...marque,
              status: marque.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : marque
      )
    )
    handleMenuClose()
  }

  const handleDeleteMarque = (marqueId: string) => {
    setData(prev => prev.filter(marque => marque.id !== marqueId))
    handleMenuClose()
  }

  const handleSaveMarque = () => {
    if (isEditing && selectedMarque) {
      // Update existing marque
      setData(prev =>
        prev.map(marque =>
          marque.id === selectedMarque.id
            ? {
                ...marque,
                ...formData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : marque
        )
      )
    } else {
      // Create new marque
      const newMarque: MarqueType = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        articlesCount: 0
      }

      setData(prev => [...prev, newMarque])
    }

    setOpenDialog(false)
    setSelectedMarque(null)
    setFormData({
      name: '',
      status: 'active'
    })
  }

  const handleFormChange = (field: string, value: any) => {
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
          title={t('marque.title')}
          subheader={t('marque.subtitle')}
          action={
            <div className='flex items-center gap-4'>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('marque.placeholders.search')}
                size='small'
              />
              <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateMarque}>
                {t('marque.actions.newMarque')}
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

      {/* Create/Edit/View Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth='md' fullWidth>
        <DialogTitle>
          <div className='flex items-center gap-2'>
            <i className={`${!isEditing && selectedMarque ? 'tabler-eye' : isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            {!isEditing && selectedMarque
              ? `${t('marque.modal.viewTitle')} ${selectedMarque?.name}`
              : isEditing
                ? `${t('marque.modal.editTitle')} ${selectedMarque?.name}`
                : t('marque.modal.createTitle')}
          </div>
        </DialogTitle>

        <DialogContent>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4 flex items-center gap-2'>
                <i className='tabler-info-circle text-lg' />
                {t('marque.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Name and Status Row */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('marque.fields.name')}
                value={formData.name}
                placeholder={t('marque.placeholders.name')}
                onChange={e => handleFormChange('name', e.target.value)}
                disabled={!isEditing && selectedMarque !== null}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary'>
                  {t('marque.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedMarque !== null}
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

            {/* Additional Information Section (for viewing/editing existing items) */}
            {selectedMarque && (
              <>
                <Grid size={{ xs: 12 }}>
                  <Typography variant='h6' className='mbe-4 mts-4 flex items-center gap-2'>
                    <i className='tabler-chart-bar text-lg' />
                    {t('marque.modal.sections.statistics')}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-primary-50'>
                    <div className='flex items-center gap-2 mbe-2'>
                      <i className='tabler-package text-primary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('marque.fields.articlesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='primary'>
                      {selectedMarque.articlesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-success-50'>
                    <div className='flex items-center gap-2 mbe-2'>
                      <i className='tabler-calendar-plus text-success' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('marque.fields.createdAt')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='success.main'>
                      {new Date(selectedMarque.createdAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-warning-50'>
                    <div className='flex items-center gap-2 mbe-2'>
                      <i className='tabler-calendar-event text-warning' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('marque.fields.updatedAt')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='warning.main'>
                      {new Date(selectedMarque.updatedAt).toLocaleDateString('fr-FR')}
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

          {(isEditing || selectedMarque === null) && (
            <Button
              onClick={handleSaveMarque}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.name}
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
        <MenuItem onClick={() => menuMarque && handleViewMarque(menuMarque)}>
          <i className='tabler-eye mie-2' />
          {t('common.actions.view')}
        </MenuItem>
        <MenuItem onClick={() => menuMarque && handleEditMarque(menuMarque)}>
          <i className='tabler-edit mie-2' />
          {t('common.actions.edit')}
        </MenuItem>
        <MenuItem onClick={() => menuMarque && handleDuplicateMarque(menuMarque)}>
          <i className='tabler-copy mie-2' />
          {t('common.actions.duplicate')}
        </MenuItem>
        <MenuItem onClick={() => menuMarque && handleToggleStatus(menuMarque.id)}>
          <i className={`${menuMarque?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
          {menuMarque?.status === 'active' ? t('marque.actions.deactivate') : t('marque.actions.activate')}
        </MenuItem>
        <MenuItem onClick={() => menuMarque && handleDeleteMarque(menuMarque.id)} sx={{ color: 'error.main' }}>
          <i className='tabler-trash mie-2' />
          {t('common.actions.delete')}
        </MenuItem>
      </Menu>
    </>
  )
}

export default ListeMarquePage
