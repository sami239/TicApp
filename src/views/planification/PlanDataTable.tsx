'use client'

import { useState } from 'react'

import { Card, Chip, Typography, Box, TablePagination, Divider } from '@mui/material'

const PlanDataTable = ({ data }: { data: any[] }) => {
  // --- États pour la pagination ---
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // --- Préparation des données ---
  // On aplatit les données comme avant
  const allRows = data.flatMap(row => row.json_data_ligne || [])

  // Calcul des données à afficher pour la page actuelle
  const paginatedRows = allRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  const getStatusColor = (status: string): any => {
    if (status === 'Accomplie') return 'success'
    if (status === 'Annulée') return 'error'
    if (status === 'Non planifiée') return 'warning'

    return 'secondary'
  }

  // --- Handlers ---
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  return (
    <Card sx={{ overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
      <Box sx={{ overflowX: 'auto' }}>
        <table className='min-is-full border-collapse'>
          <thead>
            <tr className='border-be bg-actionHover'>
              <th className='p-4 text-start'>Client</th>
              <th className='p-4 text-start'>Secteur</th>
              <th className='p-4 text-center'>Statut</th>
              <th className='p-4 text-end'>Distance</th>
              <th className='p-4 text-end'>Vente (min)</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((item: any, index: number) => (
                <tr key={index} className='border-be hover:bg-actionHover'>
                  <td className='p-4'>
                    <Typography className='font-medium' color='text.primary'>
                      {item.Nom_client}
                    </Typography>
                    <Typography variant='caption'>{item.code_client}</Typography>
                  </td>
                  <td className='p-4'>{item.secteur || '-'}</td>
                  <td className='p-4 text-center'>
                    <Chip label={item.statut} size='small' variant='tonal' color={getStatusColor(item.statut)} />
                  </td>
                  <td className='p-4 text-end'>{item.distance || '0m'}</td>
                  <td className='p-4 text-end font-medium'>{item.duree_de_vente || 0}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className='p-10 text-center'>
                  <Typography color='text.secondary'>Aucun résultat trouvé</Typography>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </Box>

      {/* --- Barre de Pagination MUI --- */}
      <Divider />
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component='div'
        count={allRows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage='Lignes par page:'
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
      />
    </Card>
  )
}

export default PlanDataTable
