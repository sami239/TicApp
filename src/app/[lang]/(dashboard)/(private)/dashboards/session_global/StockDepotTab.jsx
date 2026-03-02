'use client'

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Chip, Box } from '@mui/material'

const StockDepotTab = ({ stockReport }) => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant='h6' sx={{ mb: 4, fontWeight: 600 }}>
        État du Stock au Dépôt Principal
      </Typography>
      <TableContainer>
        <Table size='small'>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>ARTICLE</TableCell>
              <TableCell align='center' sx={{ fontWeight: 600 }}>
                RÉFÉRENCE
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: 600 }}>
                STOCK INITIAL
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: 600 }}>
                SORTIES BS (-)
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: 600 }}>
                RETOURS BR/BRI (+)
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: 600 }}>
                STOCK ACTUEL (DÉPÔT)
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: 600 }}>
                ÉTAT
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stockReport?.map(item => (
              <TableRow key={item.reference} hover>
                <TableCell>
                  <Typography variant='body2' sx={{ fontWeight: 600 }}>
                    {item.designation}
                  </Typography>
                </TableCell>
                <TableCell align='center'>
                  <Typography variant='caption'>{item.reference}</Typography>
                </TableCell>

                {/* 1. Stock de départ (Table SessionStock) */}
                <TableCell align='center'>
                  <Typography variant='body2' fontWeight='600'>
                    {item.stockInitial}
                  </Typography>
                </TableCell>

                {/* 2. Somme des bons de sorties vers les camions */}
                <TableCell align='center' sx={{ color: 'error.main' }}>
                  -{item.totalBS}
                </TableCell>

                {/* 3. Somme des retours camions + retours inventaire */}
                <TableCell align='center' sx={{ color: 'success.main' }}>
                  +{item.totalBR + item.bri}
                </TableCell>

                {/* 4. Résultat final au dépôt */}
                <TableCell align='center'>
                  <Typography variant='body2' sx={{ fontWeight: 700 }}>
                    {item.stockDépôt}
                  </Typography>
                </TableCell>

                <TableCell align='center'>
                  <Chip
                    label={item.stockDépôt <= 0 ? 'Alerte' : 'En Stock'}
                    color={item.stockDépôt <= 0 ? 'error' : 'info'}
                    variant='tonal'
                    size='small'
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default StockDepotTab
