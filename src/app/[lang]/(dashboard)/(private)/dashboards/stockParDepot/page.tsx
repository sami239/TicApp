'use client'

import { useState, useMemo } from 'react'

import { useParams } from 'next/navigation'

import { Typography, Card, CardHeader, Chip, Grid, TablePagination, TextField, Autocomplete, Box } from '@mui/material'

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel
} from '@tanstack/react-table'

import TablePaginationComponent from '@/components/TablePaginationComponent'

// Import Vuexy table styles
import tableStyles from '@core/styles/table.module.css'

// Types
type ArticleType = {
  id: string
  ref: string
  rayon: string
  famille: string
  barcode: string
  designation: string
  quantity: number
  prixAchat: number
  prixVente: number
  prixVenteAvanceuse: number
  prixVenteAutre: number
  depots: {
    name: string
    quantity: number
  }[]
}

// Dummy data
const articlesData: ArticleType[] = [
  {
    id: '1',
    ref: 'REF001',
    rayon: 'Électronique',
    famille: 'Informatique',
    barcode: '123456789',
    designation: 'Ordinateur portable',
    quantity: 15,
    prixAchat: 800,
    prixVente: 1200,
    prixVenteAvanceuse: 1100,
    prixVenteAutre: 1150,
    depots: [
      { name: 'Dépôt Principal', quantity: 10 },
      { name: 'Dépôt Secondaire', quantity: 5 }
    ]
  },
  {
    id: '2',
    ref: 'REF002',
    rayon: 'Électronique',
    famille: 'Téléphonie',
    barcode: '987654321',
    designation: 'Smartphone',
    quantity: 25,
    prixAchat: 500,
    prixVente: 800,
    prixVenteAvanceuse: 750,
    prixVenteAutre: 780,
    depots: [
      { name: 'Dépôt Principal', quantity: 15 },
      { name: 'Dépôt Nord', quantity: 10 }
    ]
  },
  {
    id: '3',
    ref: 'REF003',
    rayon: 'Meuble',
    famille: 'Bureau',
    barcode: '456123789',
    designation: 'Chaise de bureau',
    quantity: 8,
    prixAchat: 150,
    prixVente: 250,
    prixVenteAvanceuse: 220,
    prixVenteAutre: 230,
    depots: [
      { name: 'Dépôt Principal', quantity: 5 },
      { name: 'Dépôt Ouest', quantity: 3 }
    ]
  },
  {
    id: '4',
    ref: 'REF004',
    rayon: 'Électronique',
    famille: 'Informatique',
    barcode: '789456123',
    designation: 'Écran 24"',
    quantity: 12,
    prixAchat: 300,
    prixVente: 450,
    prixVenteAvanceuse: 420,
    prixVenteAutre: 430,
    depots: [
      { name: 'Dépôt Principal', quantity: 8 },
      { name: 'Dépôt Est', quantity: 4 }
    ]
  }
]

const StockPage = () => {
  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [data] = useState<ArticleType[]>(articlesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [depotFilter, setDepotFilter] = useState<string | null>(null)
  const [rayonFilter, setRayonFilter] = useState<string | null>(null)
  const [familleFilter, setFamilleFilter] = useState<string | null>(null)

  // Get unique depot names for columns
  const allDepotNames = useMemo(() => {
    const depots = new Set<string>()

    data.forEach(article => {
      article.depots.forEach(depot => {
        depots.add(depot.name)
      })
    })

    return Array.from(depots).sort()
  }, [data])

  // Get unique filter options
  const depotOptions = useMemo(() => {
    return allDepotNames.map(name => ({ value: name, label: name }))
  }, [allDepotNames])

  const rayonOptions = useMemo(() => {
    const rayons = new Set<string>()

    data.forEach(article => rayons.add(article.rayon))

    return Array.from(rayons).map(rayon => ({ value: rayon, label: rayon }))
  }, [data])

  const familleOptions = useMemo(() => {
    const familles = new Set<string>()

    data.forEach(article => familles.add(article.famille))

    return Array.from(familles).map(famille => ({ value: famille, label: famille }))
  }, [data])

  // Filter data
  const filteredData = useMemo(() => {
    return data
      .map(article => {
        const filteredDepots = depotFilter ? article.depots.filter(depot => depot.name === depotFilter) : article.depots
        const totalQuantity = filteredDepots.reduce((sum, depot) => sum + depot.quantity, 0)

        return {
          ...article,
          depots: filteredDepots,
          quantity: totalQuantity
        }
      })
      .filter(article => {
        if (depotFilter && article.depots.length === 0) return false
        if (rayonFilter && article.rayon !== rayonFilter) return false
        if (familleFilter && article.famille !== familleFilter) return false

        return true
      })
  }, [data, depotFilter, rayonFilter, familleFilter])

  // Calculate stock totals
  const stockTotals = useMemo(() => {
    return filteredData.reduce(
      (acc, article) => {
        return {
          prixAchat: acc.prixAchat + article.prixAchat * article.quantity,
          prixVente: acc.prixVente + article.prixVente * article.quantity,
          prixVenteAvanceuse: acc.prixVenteAvanceuse + article.prixVenteAvanceuse * article.quantity,
          prixVenteAutre: acc.prixVenteAutre + article.prixVenteAutre * article.quantity,
          totalQuantity: acc.totalQuantity + article.quantity
        }
      },
      {
        prixAchat: 0,
        prixVente: 0,
        prixVenteAvanceuse: 0,
        prixVenteAutre: 0,
        totalQuantity: 0
      }
    )
  }, [filteredData])

  // Helper function to get depot quantity for a specific article and depot
  const getDepotQuantity = (article: ArticleType, depotName: string): number => {
    const depot = article.depots.find(d => d.name === depotName)

    return depot ? depot.quantity : 0
  }

  // Column definitions
  const columnHelper = createColumnHelper<ArticleType>()

  const columns = useMemo(() => {
    // Replace the baseColumns definition with this:
    const baseColumns = [
      columnHelper.display({
        id: 'combined_info',
        header: 'Article Info',
        cell: ({ row }) => (
          <div>
            <Typography variant='body2' sx={{ fontWeight: 'bold' }}>
              {row.original.ref}
            </Typography>
            <Typography variant='caption' display='block' color='text.secondary'>
              {row.original.rayon} / {row.original.famille}
            </Typography>
            <Typography variant='caption' display='block'>
              {row.original.barcode}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('designation', {
        header: 'Désignation',
        cell: ({ row }) => <Typography>{row.original.designation}</Typography>
      }),
      columnHelper.accessor('quantity', {
        header: 'Qté Total',
        cell: ({ row }) => (
          <Chip label={row.original.quantity} color='primary' size='small' sx={{ fontWeight: 'bold' }} />
        )
      })
    ]

    // Add dynamic depot columns
    const depotColumns = allDepotNames.map(depotName =>
      columnHelper.display({
        id: `depot_${depotName}`,
        header: () => (
          <div className='text-center'>
            <Typography variant='body2' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              {depotName}
            </Typography>
          </div>
        ),
        cell: ({ row }) => {
          const quantity = getDepotQuantity(row.original, depotName)

          return (
            <div className='text-center'>
              {quantity > 0 ? (
                <Chip label={quantity} size='small' color='success' variant='outlined' />
              ) : (
                <Typography variant='body2' color='text.disabled'>
                  0
                </Typography>
              )}
            </div>
          )
        }
      })
    )

    const priceColumns = [
      columnHelper.accessor('prixAchat', {
        header: 'Prix achat',
        cell: ({ row }) => <Typography>{row.original.prixAchat.toFixed(2)}</Typography>
      }),
      columnHelper.accessor('prixVente', {
        header: 'Prix vente',
        cell: ({ row }) => <Typography>{row.original.prixVente.toFixed(2)}</Typography>
      })
    ]

    return [...baseColumns, ...depotColumns, ...priceColumns]
  }, [allDepotNames, isRTL])

  // Table setup
  const table = useReactTable({
    data: filteredData,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    filterFns: {}
  })

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardHeader title='Dépot Source' />
            <div className='p-4'>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Autocomplete
                    options={rayonOptions}
                    value={rayonOptions.find(o => o.value === rayonFilter) || null}
                    onChange={(_, newValue) => setRayonFilter(newValue?.value || null)}
                    renderInput={params => <TextField {...params} label='Filtre par Rayon' size='small' />}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Autocomplete
                    options={familleOptions}
                    value={familleOptions.find(o => o.value === familleFilter) || null}
                    onChange={(_, newValue) => setFamilleFilter(newValue?.value || null)}
                    renderInput={params => <TextField {...params} label='Filtre par Famille' size='small' />}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label='Filtre par Référence'
                    size='small'
                    onChange={e => setGlobalFilter(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Autocomplete
                    options={depotOptions}
                    value={depotOptions.find(o => o.value === depotFilter) || null}
                    onChange={(_, newValue) => setDepotFilter(newValue?.value || null)}
                    renderInput={params => <TextField {...params} label='Filtre par Dépôt' size='small' />}
                  />
                </Grid>
              </Grid>
            </div>
          </Card>
        </Grid>

        {/* Colorful Summary Cards */}
        <Grid item xs={12}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  borderLeft: '4px solid #7367F0',
                  background: theme => theme.palette.background.paper
                }}
              >
                <CardHeader
                  title={
                    <Typography variant='h6' color='primary'>
                      Prix Achat
                    </Typography>
                  }
                  subheader={
                    <Typography variant='h5' sx={{ fontWeight: 600 }}>
                      {stockTotals.prixAchat.toFixed(3)}
                    </Typography>
                  }
                  avatar={
                    <Box
                      sx={{
                        background: 'rgba(115, 103, 240, 0.12)',
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <i className='tabler-report-money' style={{ color: '#7367F0' }} />
                    </Box>
                  }
                />
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  borderLeft: '4px solid #28C76F',
                  background: theme => theme.palette.background.paper
                }}
              >
                <CardHeader
                  title={
                    <Typography variant='h6' color='success.main'>
                      Prix Vente
                    </Typography>
                  }
                  subheader={
                    <Typography variant='h5' sx={{ fontWeight: 600 }}>
                      {stockTotals.prixVente.toFixed(3)}
                    </Typography>
                  }
                  avatar={
                    <Box
                      sx={{
                        background: 'rgba(40, 199, 111, 0.12)',
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <i className='tabler-tag' style={{ color: '#28C76F' }} />
                    </Box>
                  }
                />
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  borderLeft: '4px solid #FF9F43',
                  background: theme => theme.palette.background.paper
                }}
              >
                <CardHeader
                  title={
                    <Typography variant='h6' sx={{ color: '#FF9F43' }}>
                      Prix Avanceuse
                    </Typography>
                  }
                  subheader={
                    <Typography variant='h5' sx={{ fontWeight: 600 }}>
                      {stockTotals.prixVenteAvanceuse.toFixed(3)}
                    </Typography>
                  }
                  avatar={
                    <Box
                      sx={{
                        background: 'rgba(255, 159, 67, 0.12)',
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <i className='tabler-discount' style={{ color: '#FF9F43' }} />
                    </Box>
                  }
                />
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  borderLeft: '4px solid #EA5455',
                  background: theme => theme.palette.background.paper
                }}
              >
                <CardHeader
                  title={
                    <Typography variant='h6' color='error.main'>
                      Quantité Totale
                    </Typography>
                  }
                  subheader={
                    <Typography variant='h5' sx={{ fontWeight: 600 }}>
                      {stockTotals.totalQuantity}
                    </Typography>
                  }
                  avatar={
                    <Box
                      sx={{
                        background: 'rgba(234, 84, 85, 0.12)',
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <i className='tabler-box' style={{ color: '#EA5455' }} />
                    </Box>
                  }
                />
              </Card>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardHeader title='Articles en stock' />
            <div className='overflow-x-auto'>
              <table className={tableStyles.table}>
                <thead>
                  {table.getHeaderGroups().map(headerGroup => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map(header => (
                        <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.map(row => (
                    <tr key={row.id}>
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
        </Grid>
      </Grid>
    </div>
  )
}

export default StockPage
