'use client'

import { useState } from 'react'

// MUI Imports
import { Typography, Box, TablePagination, Divider, Chip } from '@mui/material'

const VenteFamDataTable = ({ data }: { data: any[] }) => {
  // --- États pour la pagination ---
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // --- Logique de tri et de pagination ---
  // On trie par montant total décroissant (les meilleures familles en premier)
  const sortedData = [...data].sort((a, b) => b.total - a.total)

  const paginatedRows = sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  // --- Handlers ---
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  return (
    <>
      <Box sx={{ overflowX: 'auto' }}>
        <table className='min-is-full border-collapse'>
          <thead>
            <tr className='border-be bg-actionHover'>
              <th className='p-4 text-start'>
                <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'uppercase' }}>
                  Famille d&apos;Article
                </Typography>
              </th>
              <th className='p-4 text-center'>
                <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'uppercase' }}>
                  Quantité Totale
                </Typography>
              </th>
              <th className='p-4 text-end'>
                <Typography variant='subtitle2' sx={{ fontWeight: 600, textTransform: 'uppercase' }}>
                  Total TTC
                </Typography>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row, index) => (
                <tr key={index} className='border-be hover:bg-actionHover'>
                  {/* Nom de la Famille */}
                  <td className='p-4'>
                    <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {row.famille || 'Inconnue'}
                    </Typography>
                  </td>

                  {/* Quantité avec un Badge tonal */}
                  <td className='p-4 text-center'>
                    <Chip label={row.qte} size='small' variant='tonal' color='secondary' sx={{ fontWeight: 'bold' }} />
                  </td>

                  {/* Montant Total formaté */}
                  <td className='p-4 text-end'>
                    <Typography
                      variant='body2'
                      sx={{
                        fontWeight: 700,
                        color: 'success.main'
                      }}
                    >
                      {row.total.toLocaleString('fr-TN', {
                        minimumFractionDigits: 3,
                        maximumFractionDigits: 3
                      })}
                      <Typography component='span' variant='caption' sx={{ ml: 1 }}>
                        TND
                      </Typography>
                    </Typography>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className='p-10 text-center'>
                  <Typography color='text.secondary'>Aucune donnée de famille disponible</Typography>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Box>

      <Divider />

      {/* Pagination MUI */}
      <TablePagination
        component='div'
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage='Lignes par page:'
      />
    </>
  )
}

export default VenteFamDataTable
