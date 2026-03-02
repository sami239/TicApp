'use client'

import { useState } from 'react'

import { Card, Box, Typography, TablePagination, Divider, Chip, Avatar } from '@mui/material'

const ClientDataTable = ({ data }: { data: any[] }) => {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const handleChangePage = (event: unknown, newPage: number) => setPage(newPage)

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  return (
    <Card sx={{ border: '1px solid', borderColor: 'divider' }} elevation={0}>
      <Box sx={{ overflowX: 'auto' }}>
        <table className='min-is-full border-collapse'>
          <thead>
            <tr className='border-be bg-actionHover'>
              <th className='p-4 text-start'>Client</th>
              <th className='p-4 text-start'>Ville / Secteur</th>
              <th className='p-4 text-start'>Contact</th>
              <th className='p-4 text-center'>Position GPS</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, i) => (
              <tr key={i} className='border-be hover:bg-actionHover'>
                <td className='p-4'>
                  <div className='flex items-center gap-3'>
                    <Avatar sx={{ bgcolor: 'primary.lightOpacity', color: 'primary.main' }} variant='rounded'>
                      <i className='tabler-user' />
                    </Avatar>
                    <div>
                      <Typography variant='body2' fontWeight='bold' color='text.primary'>
                        {row.nom}
                      </Typography>
                      <Typography variant='caption'>{row.adresse || "Pas d'adresse"}</Typography>
                    </div>
                  </div>
                </td>
                <td className='p-4'>
                  <Typography variant='body2'>{row.Ville || '-'}</Typography>
                </td>
                <td className='p-4'>
                  <Typography variant='body2' color='primary'>
                    {row.contact1 || '-'}
                  </Typography>
                </td>
                <td className='p-4 text-center'>
                  {row.x ? (
                    <Chip
                      label={`${parseFloat(row.x).toFixed(4)}, ${parseFloat(row.y).toFixed(4)}`}
                      size='small'
                      variant='tonal'
                      color='success'
                      icon={<i className='tabler-map-pin' />}
                    />
                  ) : (
                    <Typography variant='caption' color='text.disabled'>
                      Non localisé
                    </Typography>
                  )}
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
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage='Lignes par page:'
      />
    </Card>
  )
}

export default ClientDataTable
