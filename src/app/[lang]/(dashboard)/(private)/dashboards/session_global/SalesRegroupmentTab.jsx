'use client'

import {
  Grid,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Chip
} from '@mui/material'

const SalesRegroupmentTab = ({ refSums, famSums, formatMoney }) => {
  return (
    <Grid container spacing={6} sx={{ p: 4 }}>
      {/* GAUCHE : Ventes par Article */}
      <Grid item xs={12} md={7}>
        <Card variant='outlined' sx={{ border: 'none', bgcolor: 'transparent' }}>
          <Box display='flex' alignItems='center' gap={2} mb={4}>
            <i className='tabler-list-check' style={{ fontSize: '1.5rem' }} />
            <Typography variant='h6' sx={{ fontWeight: 600 }}>
              Ventes par Article
            </Typography>
          </Box>
          <TableContainer>
            <Table size='small'>
              <TableHead>
                <TableRow
                  sx={{ '& .MuiTableCell-root': { textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 700 } }}
                >
                  <TableCell>Article</TableCell>
                  <TableCell align='center'>P.U</TableCell> {/* ✅ Nouvelle colonne */}
                  <TableCell align='center'>Qté</TableCell>
                  <TableCell align='right'>Total TTC</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {refSums?.map((row, index) => (
                  <TableRow key={index} hover>
                    <TableCell sx={{ py: 3 }}>
                      <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {row.designation}
                      </Typography>
                      <Typography variant='caption' color='text.disabled'>
                        {row.reference}
                      </Typography>
                    </TableCell>

                    {/* ✅ Affichage du Prix Unitaire */}
                    <TableCell align='center'>
                      <Typography variant='body2' color='text.secondary'>
                        {formatMoney(row.prix_unitaire)}
                      </Typography>
                    </TableCell>

                    <TableCell align='center'>
                      <Chip
                        label={row.qte}
                        size='small'
                        variant='tonal'
                        color='info'
                        sx={{ fontWeight: 600, borderRadius: '4px' }}
                      />
                    </TableCell>

                    <TableCell align='right'>
                      <Typography variant='body2' sx={{ fontWeight: 700 }}>
                        {formatMoney(row.total)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Grid>

      {/* DROITE : Ventes par Famille */}
      <Grid item xs={12} md={5}>
        <Box display='flex' alignItems='center' gap={2} mb={4}>
          <i className='tabler-layers-intersect' style={{ fontSize: '1.5rem' }} />
          <Typography variant='h6' sx={{ fontWeight: 600 }}>
            Ventes par Famille
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {famSums?.map((fam, index) => (
            <Card
              key={index}
              sx={{ p: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none', bgcolor: 'action.hover' }}
            >
              <Box display='flex' justifyContent='space-between' alignItems='center'>
                <Box>
                  <Typography variant='body1' sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {fam.famille}
                  </Typography>
                  <Typography variant='caption' color='text.secondary'>
                    {fam.qte} articles vendus
                  </Typography>
                </Box>
                <Typography variant='h6' sx={{ fontWeight: 700 }}>
                  {formatMoney(fam.total)}
                </Typography>
              </Box>
            </Card>
          ))}
        </Box>
      </Grid>
    </Grid>
  )
}

export default SalesRegroupmentTab
