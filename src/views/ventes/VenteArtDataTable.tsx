'use client'
import { useState } from 'react'

import { Typography, Box, TablePagination, Divider } from '@mui/material'

const VenteArtDataTable = ({ data }: { data: any[] }) => {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const sortedData = [...data].sort((a, b) => b.total - a.total)
  const paginatedRows = sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  return (
    <>
      <Box sx={{ overflowX: 'auto' }}>
        <table className='min-is-full border-collapse'>
          <thead>
            <tr className='border-be bg-actionHover'>
              <th className='p-4 text-start'>Référence / Désignation</th>
              <th className='p-4 text-start'>Famille</th>
              <th className='p-4 text-center'>Quantité</th>
              <th className='p-4 text-end'>Total TTC</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row, i) => (
              <tr key={i} className='border-be hover:bg-actionHover'>
                <td className='p-4'>
                  <Typography variant='body2' fontWeight='medium' color='text.primary'>
                    {row.ref}
                  </Typography>
                  <Typography variant='caption'>{row.designation}</Typography>
                </td>
                <td className='p-4'>
                  <Typography variant='body2'>{row.famille}</Typography>
                </td>
                <td className='p-4 text-center'>
                  <Typography variant='body2' fontWeight='bold'>
                    {row.qte}
                  </Typography>
                </td>
                <td className='p-4 text-end'>
                  <Typography variant='body2' fontWeight='bold' color='primary.main'>
                    {row.total.toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
                  </Typography>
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
    </>
  )
}

export default VenteArtDataTable
