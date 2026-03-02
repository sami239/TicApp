'use client'

import { useState, useEffect, useCallback } from 'react'

import {
  Box,
  Grid,
  Card,
  CardHeader,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Divider,
  Snackbar,
  Alert
} from '@mui/material'
import { Info, Edit } from 'lucide-react'

// Imports des sous-composants
import BRIActionButton from './BRIActionButton'
import VenteEcartButton from './VenteEcartButton'
import ClotureButton from './ClotureButton'

const BRInventaireManager = ({ specificSession, onAction, onEdit, isLocked }) => {
  const [, setLoading] = useState(true)
  const [briBons, setBriBons] = useState([])

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' })

  const fetchBRIs = useCallback(async () => {
    if (!specificSession?._id) return
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/details/${specificSession._id}`)
      const json = await res.json()

      if (json.success) setBriBons(json.bons?.filter(b => b.type === 'Bon de Retour Inventaire') || [])
    } finally {
      setLoading(false)
    }
  }, [specificSession])

  useEffect(() => {
    fetchBRIs()
  }, [fetchBRIs])

  const showToast = (message, severity = 'info') => setSnackbar({ open: true, message, severity })
  const formatM = val => parseFloat(val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })

  return (
    <Box sx={{ mt: 6 }}>
      <Grid container spacing={6} sx={{ mb: 6 }}>
        <BRIActionButton
          specificSession={specificSession}
          briBons={briBons}
          onAction={onAction}
          isLocked={isLocked}
          showToast={showToast}
        />
        <VenteEcartButton
          specificSession={specificSession}
          onSuccess={fetchBRIs}
          isLocked={isLocked}
          showToast={showToast}
        />
        <ClotureButton specificSession={specificSession} isLocked={isLocked} showToast={showToast} />
      </Grid>

      <Card variant='outlined' sx={{ shadow: 'none', border: '1px solid', borderColor: 'divider' }}>
        <CardHeader
          title="Archive des Bons d'Inventaire (BRI)"
          avatar={
            <Avatar sx={{ bgcolor: 'error.lightOpacity', color: 'error.main' }}>
              <Info size={18} />
            </Avatar>
          }
        />
        <Divider />
        <TableContainer>
          <Table size='small'>
            <TableHead sx={{ bgcolor: 'action.hover' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>N° DOCUMENT / DATE</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>FLUX</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>ARTICLES DÉTAILLÉS</TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                  VALEUR RENDUE
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                  ACTIONS
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {briBons.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align='center' sx={{ py: 6 }}>
                    Aucun BRI enregistré
                  </TableCell>
                </TableRow>
              ) : (
                briBons.map(bon => (
                  <TableRow key={bon._id} hover>
                    <TableCell sx={{ verticalAlign: 'middle' }}>
                      <Typography variant='body2' fontWeight='bold' color='primary'>
                        {bon.numero}
                      </Typography>
                      <Typography variant='caption'>{new Date(bon.createdAt).toLocaleTimeString('fr-FR')}</Typography>
                    </TableCell>
                    <TableCell sx={{ verticalAlign: 'middle' }}>
                      <Box display='flex' alignItems='center' gap={2}>
                        <Typography variant='body2' fontWeight='600'>
                          {bon.depotSource}
                        </Typography>
                        <Typography color='text.secondary'>▶</Typography>
                        <Typography variant='body2' fontWeight='600'>
                          {bon.depotDestination}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      {bon.items.map((it, i) => (
                        <Box key={i} display='flex' justifyContent='space-between' sx={{ minWidth: 220, pb: 0.5 }}>
                          <Typography variant='caption'>{it.designation}</Typography>
                          <Typography variant='caption' fontWeight='bold'>
                            x{it.qte}
                          </Typography>
                        </Box>
                      ))}
                    </TableCell>
                    <TableCell align='right' sx={{ verticalAlign: 'middle', fontWeight: 'bold' }}>
                      {formatM(bon.totalTTC)} DT
                    </TableCell>
                    <TableCell align='center' sx={{ verticalAlign: 'middle' }}>
                      <IconButton color='warning' size='small' onClick={() => onEdit(bon)} disabled={isLocked}>
                        <Edit size={16} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} variant='filled'>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default BRInventaireManager
