import React from 'react'

import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Checkbox,
  Button
} from '@mui/material'

import type { TransactionDetailType } from '../../types/transaction.types'

interface TransactionTableProps {
  transactionDetails: TransactionDetailType[]
  hideZeroQuantities: boolean
  isValidated: boolean
  onToggleHideZero: (checked: boolean) => void
  onValidateTransaction: () => void
  onPrintTransaction: () => void
}

const formatNumber = (num: number) => num.toFixed(2)

const calculateTotals = (details: TransactionDetailType[]) => {
  return details.reduce(
    (acc, item) => ({
      sortie: acc.sortie + item.sortie,
      retour: acc.retour + item.retour,
      vente: acc.vente + item.vente,
      inventaire: acc.inventaire + item.inventaire,
      ecart: acc.ecart + item.ecart,
      total: acc.total + item.total
    }),
    { sortie: 0, retour: 0, vente: 0, inventaire: 0, ecart: 0, total: 0 }
  )
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactionDetails,
  hideZeroQuantities,
  isValidated,
  onToggleHideZero,
  onValidateTransaction,
  onPrintTransaction
}) => {
  const getFilteredTransactionDetails = () => {
    if (!hideZeroQuantities) return transactionDetails

    return transactionDetails.filter(
      detail => detail.sortie > 0 || detail.retour > 0 || detail.vente > 0 || detail.inventaire > 0
    )
  }

  const filteredDetails = getFilteredTransactionDetails()
  const totals = calculateTotals(transactionDetails)

  return (
    <Card>
      <CardHeader
        title='Détails des Transactions'
        action={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Checkbox size='small' checked={hideZeroQuantities} onChange={e => onToggleHideZero(e.target.checked)} />
              <Typography variant='body2'>Masquer quantité zéro</Typography>
            </Box>
            <Typography variant='body2' color='text.secondary'>
              {filteredDetails.length} article(s) {hideZeroQuantities ? 'affiché(s)' : 'total'}
            </Typography>
          </Box>
        }
      />
      <CardContent sx={{ p: 0 }}>
        <TableContainer component={Paper} variant='outlined'>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>REF</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>DESIGNATION</TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  PRIX U
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'success.main' }}>
                  Sortie
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                  Retour
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  Vente
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'info.main' }}>
                  Inventaire
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'error.main' }}>
                  Écart
                </TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  TOTAL
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDetails.map(detail => (
                <TableRow
                  key={detail.id}
                  hover
                  sx={{
                    '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                    opacity: isValidated ? 0.7 : 1
                  }}
                >
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{detail.ref}</TableCell>
                  <TableCell sx={{ fontWeight: 'medium' }}>{detail.designation}</TableCell>
                  <TableCell align='right' sx={{ fontFamily: 'monospace' }}>
                    {detail.prixU.toFixed(3)}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'success.main', fontFamily: 'monospace' }}>
                    {formatNumber(detail.sortie)}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'warning.main', fontFamily: 'monospace' }}>
                    {formatNumber(detail.retour)}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'primary.main', fontFamily: 'monospace' }}>
                    {formatNumber(detail.vente)}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'info.main', fontFamily: 'monospace' }}>
                    {formatNumber(detail.inventaire)}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'error.main', fontFamily: 'monospace' }}>
                    {formatNumber(detail.ecart)}
                  </TableCell>
                  <TableCell align='right' sx={{ fontFamily: 'monospace' }}>
                    {detail.total.toFixed(3)}
                  </TableCell>
                </TableRow>
              ))}

              {/* Totals Row */}
              <TableRow sx={{ backgroundColor: 'primary.50', fontWeight: 'bold' }}>
                <TableCell sx={{ fontWeight: 'bold' }} colSpan={3}>
                  TOTAL
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'success.main', fontFamily: 'monospace' }}>
                  {formatNumber(totals.sortie)}
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'warning.main', fontFamily: 'monospace' }}>
                  {formatNumber(totals.retour)}
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'primary.main', fontFamily: 'monospace' }}>
                  {formatNumber(totals.vente)}
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'info.main', fontFamily: 'monospace' }}>
                  {formatNumber(totals.inventaire)}
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold', color: 'error.main', fontFamily: 'monospace' }}>
                  {formatNumber(totals.ecart)}
                </TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
                  {totals.total.toFixed(3)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {/* Action Buttons Area */}
        <Box sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {isValidated && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <i className='tabler-check-circle' style={{ color: 'green' }} />
                  <Typography variant='body2' color='success.main' sx={{ fontWeight: 'bold' }}>
                    Transaction validée
                  </Typography>
                </Box>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                variant='contained'
                color='error'
                startIcon={<i className='tabler-check' />}
                onClick={onValidateTransaction}
                disabled={isValidated}
                sx={{ minWidth: 120 }}
              >
                {isValidated ? 'Session Clôturé' : 'Clôture session'}
              </Button>

              <Button
                variant='contained'
                color='primary'
                startIcon={<i className='tabler-printer' />}
                onClick={onPrintTransaction}
                sx={{ minWidth: 120 }}
              >
                Imprimer
              </Button>
            </Box>
          </Box>

          {isValidated && (
            <Box sx={{ mt: 2, p: 2, backgroundColor: 'success.50', borderRadius: 1 }}>
              <Typography variant='body2' color='success.main' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <i className='tabler-checkbox' />
                <span>
                  Cette transaction a été validée et ne peut plus être modifiée. Vous pouvez toujours l&apos;imprimer ou
                  consulter les détails
                </span>
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}
