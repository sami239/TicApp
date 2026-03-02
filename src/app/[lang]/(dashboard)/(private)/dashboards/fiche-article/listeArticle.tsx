// components/ArticlesList.tsx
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

// Types
import type { ArticleType } from './page'

declare module '@tanstack/table-core' {
  interface FilterFns {
    fuzzy: FilterFn<unknown>
  }
  interface FilterMeta {
    itemRank: RankingInfo
  }
}

// Props - UPDATED to include onViewArticle
interface ArticlesListProps {
  onEditArticle: (article: ArticleType) => void
  onViewArticle: (article: ArticleType) => void
}

// Dummy data
const articlesData: ArticleType[] = [
  {
    id: '1',
    codeBarres: '1234567890123',
    referenceInterne: 'REF001',
    designation: 'Smartphone Galaxy S24',
    rayon: 'Électronique',
    famille: 'Téléphones',
    sousFamille: 'Smartphones',
    gamme: 'Premium',
    marque: 'Samsung',
    prixAchat: 450.0,
    prixVente: 699.0,
    prixTTC: 838.8,
    tauxTVA: 20,
    stock: 25,
    stockMin: 5,
    stockMax: 100,
    poidsBrut: 0.18,
    poidsNet: 0.167,
    status: 'active',
    horsStock: false,
    compose: false,
    articleSoutenu: true,
    fabrication: false,
    tvaAchat: true,
    tvaVente: true,
    createdAt: '2024-01-15',
    updatedAt: '2024-02-10'
  },
  {
    id: '2',
    codeBarres: '2345678901234',
    referenceInterne: 'REF002',
    designation: 'T-shirt Cotton Bio',
    rayon: 'Vêtements',
    famille: 'Hauts',
    sousFamille: 'T-shirts',
    gamme: 'Éco',
    marque: 'EcoWear',
    prixAchat: 8.5,
    prixVente: 19.9,
    prixTTC: 23.88,
    tauxTVA: 20,
    stock: 150,
    stockMin: 20,
    stockMax: 500,
    poidsBrut: 0.2,
    poidsNet: 0.18,
    status: 'active',
    horsStock: false,
    compose: false,
    articleSoutenu: false,
    fabrication: true,
    tvaAchat: true,
    tvaVente: true,
    createdAt: '2024-01-20',
    updatedAt: '2024-02-15'
  },
  {
    id: '3',
    codeBarres: '3456789012345',
    referenceInterne: 'REF003',
    designation: 'Yaourt Nature Bio 125g',
    rayon: 'Alimentaire',
    famille: 'Produits Laitiers',
    sousFamille: 'Yaourts',
    gamme: 'Bio',
    marque: 'NatureBio',
    prixAchat: 0.45,
    prixVente: 0.89,
    prixTTC: 0.94,
    tauxTVA: 5.5,
    stock: 200,
    stockMin: 50,
    stockMax: 1000,
    poidsBrut: 0.14,
    poidsNet: 0.125,
    status: 'active',
    horsStock: false,
    compose: false,
    articleSoutenu: false,
    fabrication: false,
    tvaAchat: false,
    tvaVente: true,
    createdAt: '2024-02-01',
    updatedAt: '2024-02-20'
  },
  {
    id: '4',
    codeBarres: '4567890123456',
    referenceInterne: 'REF004',
    designation: 'Crème Anti-Âge Premium',
    rayon: 'Cosmétiques',
    famille: 'Soins Visage',
    sousFamille: 'Crèmes',
    gamme: 'Premium',
    marque: 'BeautyLux',
    prixAchat: 25.0,
    prixVente: 59.9,
    prixTTC: 71.88,
    tauxTVA: 20,
    stock: 35,
    stockMin: 10,
    stockMax: 200,
    poidsBrut: 0.08,
    poidsNet: 0.05,
    status: 'active',
    horsStock: false,
    compose: true,
    articleSoutenu: true,
    fabrication: false,
    tvaAchat: true,
    tvaVente: true,
    createdAt: '2024-02-05',
    updatedAt: '2024-02-25'
  },
  {
    id: '5',
    codeBarres: '5678901234567',
    referenceInterne: 'REF005',
    designation: 'Chaise Bureau Ergonomique',
    rayon: 'Meubles',
    famille: 'Mobilier Bureau',
    sousFamille: 'Chaises',
    gamme: 'Professionnel',
    marque: 'ErgoMax',
    prixAchat: 120.0,
    prixVente: 249.9,
    prixTTC: 299.88,
    tauxTVA: 20,
    stock: 2,
    stockMin: 5,
    stockMax: 50,
    poidsBrut: 18.5,
    poidsNet: 16.2,
    status: 'inactive',
    horsStock: true,
    compose: true,
    articleSoutenu: false,
    fabrication: true,
    tvaAchat: true,
    tvaVente: true,
    createdAt: '2024-02-10',
    updatedAt: '2024-03-01'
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
const columnHelper = createColumnHelper<ArticleType>()

// UPDATED Component to include onViewArticle
const ArticlesList = ({ onEditArticle, onViewArticle }: ArticlesListProps) => {
  const t = useT()

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<ArticleType[]>(articlesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuArticle, setMenuArticle] = useState<ArticleType | null>(null)

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, article: ArticleType) => {
    setAnchorEl(event.currentTarget)
    setMenuArticle(article)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuArticle(null)
  }

  // UPDATED Columns definition to include view button
  const columns = useMemo<ColumnDef<ArticleType, any>[]>(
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
      columnHelper.accessor('codeBarres', {
        header: t('article.fields.codeBarres'),
        cell: ({ row }) => (
          <Typography className='font-mono text-sm' color='text.primary'>
            {row.original.codeBarres}
          </Typography>
        )
      }),
      columnHelper.accessor('designation', {
        header: t('article.fields.designation'),
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Typography className='font-medium' color='text.primary'>
              {row.original.designation}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              {row.original.referenceInterne} • {row.original.marque}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('rayon', {
        header: t('article.fields.rayon'),
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Typography variant='body2' color='text.primary'>
              {row.original.rayon}
            </Typography>
            <Typography variant='caption' color='text.secondary'>
              {row.original.famille}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('prixVente', {
        header: t('article.fields.prixVente'),
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Typography className='font-medium' color='text.primary'>
              {row.original.prixVente.toFixed(2)} €
            </Typography>
            <Typography variant='caption' color='text.secondary'>
              TTC: {row.original.prixTTC.toFixed(2)} €
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('stock', {
        header: t('article.fields.stock'),
        cell: ({ row }) => {
          const { stock, stockMin } = row.original
          const isLowStock = stock <= stockMin

          return (
            <div className='flex items-center gap-2'>
              <Typography className='font-medium' color={isLowStock ? 'error.main' : 'text.primary'}>
                {stock}
              </Typography>
              {isLowStock && (
                <i className='tabler-alert-triangle text-error text-sm' title={t('article.alerts.lowStock')} />
              )}
            </div>
          )
        }
      }),
      columnHelper.accessor('status', {
        header: t('article.fields.status'),
        cell: ({ row }) => (
          <div className='flex flex-col gap-1'>
            <Chip
              label={row.original.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
              size='small'
              color={row.original.status === 'active' ? 'success' : 'error'}
              variant='tonal'
            />
            <div className='flex gap-1'>
              {row.original.horsStock && (
                <Chip label={t('article.badges.horsStock')} size='small' color='warning' variant='tonal' />
              )}
              {row.original.articleSoutenu && (
                <Chip label={t('article.badges.soutenu')} size='small' color='info' variant='tonal' />
              )}
            </div>
          </div>
        )
      }),
      columnHelper.accessor('id', {
        header: t('common.labels.actions'),
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            {/* ADDED VIEW BUTTON */}
            <IconButton
              size='small'
              color='info'
              onClick={() => onViewArticle(row.original)}
              title={t('common.actions.view')}
            >
              <i className='tabler-eye' />
            </IconButton>

            {/* EXISTING EDIT BUTTON */}
            <IconButton
              size='small'
              color='primary'
              onClick={() => onEditArticle(row.original)}
              title={t('common.actions.edit')}
            >
              <i className='tabler-edit' />
            </IconButton>

            {/* EXISTING MORE OPTIONS BUTTON */}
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
    [t, onEditArticle, onViewArticle] // UPDATED dependencies to include onViewArticle
  )

  const table = useReactTable({
    data,
    columns,
    filterFns: { fuzzy: fuzzyFilter },
    state: { rowSelection, globalFilter },
    initialState: { pagination: { pageSize: 10 } },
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

  // UPDATED Handle functions
  const handleViewArticle = (article: ArticleType) => {
    onViewArticle(article)
    handleMenuClose()
  }

  const handleDuplicateArticle = (article: ArticleType) => {
    const newArticle: ArticleType = {
      ...article,
      id: Date.now().toString(),
      codeBarres: `${article.codeBarres}C`,
      referenceInterne: `${article.referenceInterne}_COPY`,
      designation: `${article.designation} (${t('common.labels.copy')})`,
      stock: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }

    setData(prev => [...prev, newArticle])
    handleMenuClose()
  }

  const handleToggleStatus = (articleId: string) => {
    setData(prev =>
      prev.map(article =>
        article.id === articleId
          ? {
              ...article,
              status: article.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : article
      )
    )
    handleMenuClose()
  }

  const handleDeleteArticle = (articleId: string) => {
    setData(prev => prev.filter(article => article.id !== articleId))
    handleMenuClose()
  }

  return (
    <>
      <Card>
        <CardHeader
          className='flex-wrap gap-x-4 gap-y-2'
          title={t('article.list.title')}
          subheader={t('article.list.subtitle')}
          action={
            <div className='flex items-center gap-4'>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('article.placeholders.search')}
                size='small'
              />
              <Button variant='outlined' startIcon={<i className='tabler-filter' />}>
                {t('common.actions.filter')}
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
                .map(row => (
                  <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <TablePagination
          component={() => <TablePaginationComponent table={table} />}
          count={table.getFilteredRowModel().rows.length}
          rowsPerPage={table.getState().pagination.pageSize}
          page={table.getState().pagination.pageIndex}
          onPageChange={(_, page) => table.setPageIndex(page)}
          onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
        />
      </Card>

      {/* UPDATED Actions Menu with View option */}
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
        <MenuItem onClick={() => menuArticle && handleViewArticle(menuArticle)}>
          <i className='tabler-eye mie-2' />
          {t('common.actions.view')}
        </MenuItem>
        <MenuItem onClick={() => menuArticle && onEditArticle(menuArticle)}>
          <i className='tabler-edit mie-2' />
          {t('common.actions.edit')}
        </MenuItem>
        <MenuItem onClick={() => menuArticle && handleDuplicateArticle(menuArticle)}>
          <i className='tabler-copy mie-2' />
          {t('common.actions.duplicate')}
        </MenuItem>
        <MenuItem onClick={() => menuArticle && handleToggleStatus(menuArticle.id)}>
          <i className={`${menuArticle?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
          {menuArticle?.status === 'active' ? t('article.actions.deactivate') : t('article.actions.activate')}
        </MenuItem>
        <MenuItem onClick={() => menuArticle && handleDeleteArticle(menuArticle.id)} sx={{ color: 'error.main' }}>
          <i className='tabler-trash mie-2' />
          {t('common.actions.delete')}
        </MenuItem>
      </Menu>
    </>
  )
}

export default ArticlesList
