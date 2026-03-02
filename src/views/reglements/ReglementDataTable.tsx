'use client'
import { useState } from 'react'

import { Card, Box, Typography, Chip, TablePagination, Divider } from '@mui/material'

const ReglementDataTable = ({ data }: { data: any[] }) => {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  return (
    <Card sx={{ border: '1px solid', borderColor: 'divider' }} elevation={0}>
      <Box sx={{ overflowX: 'auto' }}>
        <table className='min-is-full border-collapse'>
          <thead>
            <tr className='border-be bg-actionHover'>
              <th className='p-4 text-start'>Date / Heure</th>
              <th className='p-4 text-start'>Client</th>
              <th className='p-4 text-start'>Type</th>
              <th className='p-4 text-end'>Montant</th>
              <th className='p-4 text-start'>Détails</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, i) => (
              <tr key={i} className='border-be hover:bg-actionHover'>
                <td className='p-4'>
                  <Typography variant='body2' color='text.primary'>
                    {row.date ? new Date(row.date).toLocaleDateString() : '-'}
                  </Typography>
                  <Typography variant='caption'>{row.heure}</Typography>
                </td>
                <td className='p-4'>
                  <Typography variant='body2' fontWeight='medium'>
                    {row.nom_clt}
                  </Typography>
                  <Typography variant='caption'>{row.id_clt}</Typography>
                </td>
                <td className='p-4'>
                  <Chip
                    label={row.type}
                    size='small'
                    variant='tonal'
                    color={row.type === 'ESPECE' ? 'success' : 'primary'}
                  />
                </td>
                <td className='p-4 text-end'>
                  <Typography variant='body2' fontWeight='bold'>
                    {parseFloat(row.montant).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
                  </Typography>
                </td>
                <td className='p-4'>
                  {row.type === 'CHEQUE' ? (
                    <Box>
                      <Typography variant='caption' sx={{ display: 'block' }}>
                        N° {row.num_cheque}
                      </Typography>
                      <Typography variant='caption' sx={{ display: 'block' }}>
                        Banque: {row.banque}
                      </Typography>
                    </Box>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      <Divider />
      <TablePagination
        component='div'
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        onRowsPerPageChange={e => {
          setRowsPerPage(parseInt(e.target.value, 10))
          setPage(0)
        }}
      />
    </Card>
  )
}

export default ReglementDataTable
