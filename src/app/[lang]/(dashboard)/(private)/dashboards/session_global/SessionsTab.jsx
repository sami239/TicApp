import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Chip } from '@mui/material'

const SessionsTab = ({ sessions }) => (
  <TableContainer>
    <Table size='small'>
      <TableHead sx={{ bgcolor: 'action.hover' }}>
        <TableRow>
          <TableCell sx={{ fontWeight: 600 }}>VENDEUR / VÉHICULE</TableCell>
          <TableCell sx={{ fontWeight: 600 }}>BOUTIQUE</TableCell>
          <TableCell sx={{ fontWeight: 600 }}>N° SESSION</TableCell>
          <TableCell align='right' sx={{ fontWeight: 600 }}>
            STATUT
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {sessions.map(s => (
          <TableRow key={s._id} hover>
            <TableCell>
              <Typography variant='body2' sx={{ fontWeight: 600 }}>
                {s.vendeur.nom}
              </Typography>
              <Typography variant='caption'>
                {s.vehicle.marque_modele} ({s.vehicle.plate})
              </Typography>
            </TableCell>
            <TableCell>{s.idBtq}</TableCell>
            <TableCell>#{s.numero}</TableCell>
            <TableCell align='right'>
              <Chip
                label={s.status}
                color={s.status === 'Ouverte' ? 'success' : 'secondary'}
                variant='tonal'
                size='small'
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
)

export default SessionsTab
