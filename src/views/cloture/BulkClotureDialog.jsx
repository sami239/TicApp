'use client'

import { useState } from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Stack,
  MenuItem
} from '@mui/material'
import { CheckCircle, AlertTriangle, Wallet, Landmark } from 'lucide-react'

const BulkClotureDialog = ({ open, onClose, pendingItems, idGlobal, onRefresh }) => {
  const totalAttendu = pendingItems.reduce((sum, item) => sum + item.montant, 0)

  const [montantReel, setMontantReel] = useState(totalAttendu)
  const [destination, setDestination] = useState('1')
  const [loading, setLoading] = useState(false)

  const accounts = [
    { id: '1', name: 'Caisse Principale', type: 'CAISSE' },
    { id: 'bna_01', name: 'BNA Bank', type: 'BANQUE' }
  ]

  const ecart = parseFloat(montantReel || 0) - totalAttendu

  const handleConfirm = async () => {
    setLoading(true)
    const acc = accounts.find(a => a.id === destination)

    try {
      const res = await fetch(`http://localhost:5000/api/session/performe-bulk-cloture`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reglementIds: pendingItems.map(i => i._id),
          idGlobal: idGlobal,
          montantReelTotal: Number(montantReel),
          destinationAccount: destination,
          accountName: acc.name
        })
      })

      if (res.ok) {
        onRefresh()
        onClose()
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='xs'>
      <DialogTitle sx={{ fontWeight: 'bold' }}>Clôture Globale de Caisse</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={5}>
          <Box sx={{ p: 4, bgcolor: 'primary.lightOpacity', borderRadius: 1, textAlign: 'center' }}>
            <Typography variant='caption' sx={{ fontWeight: 700 }}>
              TOTAL ATTENDU
            </Typography>
            <Typography variant='h4' color='primary.main' fontWeight='900'>
              {totalAttendu.toFixed(3)} DT
            </Typography>
          </Box>

          <TextField
            fullWidth
            label='Montant Total Réel (Espèces + Chèques)'
            type='number'
            value={montantReel}
            onChange={e => setMontantReel(e.target.value)}
          />

          {Math.abs(ecart) > 0.001 && (
            <Alert
              severity={ecart > 0 ? 'success' : 'error'}
              icon={ecart > 0 ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
            >
              Écart de caisse global : <strong>{ecart.toFixed(3)} DT</strong>
            </Alert>
          )}

          <TextField
            select
            fullWidth
            label='Compte de destination'
            value={destination}
            onChange={e => setDestination(e.target.value)}
          >
            {accounts.map(a => (
              <MenuItem key={a.id} value={a.id}>
                <Box display='flex' alignItems='center' gap={2}>
                  {a.type === 'CAISSE' ? <Wallet size={16} /> : <Landmark size={16} />}
                  {a.name}
                </Box>
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ pb: 6 }}>
        <Button onClick={onClose} color='secondary'>
          Annuler
        </Button>
        <Button
          variant='contained'
          color='success'
          onClick={handleConfirm}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <CheckCircle size={20} />}
        >
          Valider le versement global
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default BulkClotureDialog
