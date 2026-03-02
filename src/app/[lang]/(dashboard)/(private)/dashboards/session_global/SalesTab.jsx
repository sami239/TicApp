'use client'

import { useState, Fragment } from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  IconButton,
  Collapse,
  Box,
  Grid,
  Paper
} from '@mui/material'

const SalesTab = ({ ventes, formatMoney }) => {
  const [expandedRow, setExpandedRow] = useState(null)

  const handleExpandRow = id => {
    setExpandedRow(expandedRow === id ? null : id)
  }

  if (!ventes || ventes.length === 0) {
    return (
      <Box sx={{ p: 10, textAlign: 'center' }}>
        <i className='tabler-file-off' style={{ fontSize: '3rem', opacity: 0.2 }} />
        <Typography color='text.secondary' sx={{ mt: 2 }}>
          Aucune vente enregistrée pour cette agence.
        </Typography>
      </Box>
    )
  }

  return (
    <TableContainer>
      <Table size='small'>
        <TableHead sx={{ bgcolor: 'action.hover' }}>
          <TableRow>
            <TableCell width={50} />
            <TableCell sx={{ fontWeight: 600 }}>TICKET / HEURE</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>DÉPÔT (BTQ)</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>CLIENT</TableCell>
            <TableCell align='right' sx={{ fontWeight: 600 }}>
              MONTANT TTC
            </TableCell>
            <TableCell align='right' sx={{ fontWeight: 600 }}>
              STATUT
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {ventes.map(sale => (
            <Fragment key={sale._id}>
              <TableRow hover sx={{ '& > *': { borderBottom: 'unset' } }}>
                <TableCell>
                  <IconButton size='small' onClick={() => handleExpandRow(sale._id)}>
                    <i className={expandedRow === sale._id ? 'tabler-chevron-down' : 'tabler-chevron-right'} />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <Box display='flex' flexDirection='column'>
                    <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                      #{sale.id_doc}
                    </Typography>
                    <Typography variant='caption' color='text.disabled'>
                      {sale.heure}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={sale.idBtq}
                    size='small'
                    variant='tonal'
                    color='info'
                    sx={{ fontWeight: 600, borderRadius: '4px' }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant='body2'>{sale.client || 'Client de passage'}</Typography>
                  <Typography variant='caption' color='text.disabled'>
                    {sale.source === 'WEB_AJUSTEMENT' ? 'Ajustement Auto' : 'Vente Tablette'}
                  </Typography>
                </TableCell>
                <TableCell align='right'>
                  <Typography variant='body2' sx={{ fontWeight: 600 }}>
                    {formatMoney(sale.total_ttc)}
                  </Typography>
                </TableCell>
                <TableCell align='right'>
                  <Chip
                    label={sale.total_reste > 0 ? 'CRÉDIT' : 'PAYÉ'}
                    color={sale.total_reste > 0 ? 'error' : 'success'}
                    variant='tonal'
                    size='small'
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
              </TableRow>

              {/* SECTION DÉTAILLÉE (COLLAPSE) */}
              <TableRow>
                <TableCell colSpan={6} sx={{ p: 0 }}>
                  <Collapse in={expandedRow === sale._id} timeout='auto' unmountOnExit>
                    <Box sx={{ p: 4, bgcolor: 'action.hover', mx: 2, mb: 2, borderRadius: '8px' }}>
                      <Typography variant='subtitle2' sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <i className='tabler-list-details' /> Détails des articles
                      </Typography>
                      <Grid container spacing={4}>
                        {sale.items?.map((item, index) => (
                          <Grid item xs={12} md={6} key={index}>
                            <Paper
                              variant='outlined'
                              sx={{
                                p: 2,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                bgcolor: 'background.paper'
                              }}
                            >
                              <Box>
                                <Typography variant='body2' sx={{ fontWeight: 600 }}>
                                  {item.designation}
                                </Typography>
                                <Typography variant='caption' color='text.disabled'>
                                  Réf: {item.reference} | Qté: {item.qte}
                                </Typography>
                              </Box>
                              <Typography variant='body2' sx={{ fontWeight: 600, color: 'primary.main' }}>
                                {formatMoney(item.total_ttc)}
                              </Typography>
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
                        <Typography variant='caption'>Utilisateur: {sale.idutilisateur}</Typography>
                        <Typography variant='caption'>Session ID: {sale.sessionId}</Typography>
                      </Box>
                    </Box>
                  </Collapse>
                </TableCell>
              </TableRow>
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default SalesTab
