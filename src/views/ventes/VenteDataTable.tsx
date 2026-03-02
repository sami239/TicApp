'use client'
import { useState } from 'react'

import { Card, Typography, Box, TablePagination, Divider, Chip } from '@mui/material'

const VenteDataTable = ({ data }: { data: any[] }) => {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const paginatedRows = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  return (
    <Card sx={{ border: '1px solid', borderColor: 'divider' }} elevation={0}>
      <Box sx={{ overflowX: 'auto' }}>
        <table className='min-is-full border-collapse'>
          <thead>
            <tr className='border-be bg-actionHover'>
              <th className='p-4 text-start'>N° Document</th>
              <th className='p-4 text-start'>Client</th>
              <th className='p-4 text-end'>Montant TTC</th>
              <th className='p-4 text-center'>Durée</th>
              <th className='p-4 text-end'>Distance</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row, index) => (
              <tr key={index} className='border-be hover:bg-actionHover'>
                <td className='p-4'>
                  <Typography variant='body2' color='primary' fontWeight='medium'>
                    {row.id_doc || 'N/A'}
                  </Typography>
                </td>
                <td className='p-4'>
                  <Typography variant='body2' fontWeight='bold' color='text.primary'>
                    {row.client}
                  </Typography>
                </td>
                <td className='p-4 text-end'>
                  <Typography variant='body2' fontWeight='bold' color='success.main'>
                    {parseFloat(row.total_ttc).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
                  </Typography>
                </td>
                <td className='p-4 text-center'>
                  <Chip label={`${row.duree_de_vente || 0} min`} size='small' variant='tonal' />
                </td>
                <td className='p-4 text-end'>
                  <Typography variant='caption'>{row.distance || '0m'}</Typography>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      <Divider />
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component='div'
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        onRowsPerPageChange={e => {
          setRowsPerPage(parseInt(e.target.value, 10))
          setPage(0)
        }}
      />
    </Card>
  )
}

export default VenteDataTable
