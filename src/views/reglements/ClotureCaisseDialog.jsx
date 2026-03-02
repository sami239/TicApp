'use client'

import { useState, useEffect } from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Box,
  CircularProgress,
  TextField,
  Alert,
  Stack,
  Divider
} from '@mui/material'
import { Landmark, Wallet, CheckCircle, AlertTriangle } from 'lucide-react'

const ClotureCaisseDialog = ({ open, onClose, tirbihaId, onRefresh }) => {
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [details, setDetails] = useState(null)
  const [destination, setDestination] = useState('1') // Default: Caisse Principale
  const [montantReel, setMontantReel] = useState(0)

  // Liste des comptes (À synchroniser idéalement avec votre table Banques)
  const accounts = [
    { id: '1', name: 'Caisse Principale', type: 'CAISSE' },
    { id: 'bna_01', name: 'BNA Bank', type: 'BANQUE' },
    { id: 'attijari_02', name: 'Attijari Bank', type: 'BANQUE' }
  ]

  useEffect(() => {
    if (open && tirbihaId) {
      setLoading(true)
      fetch(`http://localhost:5000/api/session/reglement-details/${tirbihaId}`)
        .then(res => res.json())
        .then(json => {
          if (json.success) {
            setDetails(json.data)
            setMontantReel(json.data.montant || 0) // Initialiser avec le montant attendu
          }

          setLoading(false)
        })
        .catch(() => setLoading(false))
    }
  }, [open, tirbihaId])

  const handleConfirm = async () => {
    setSubmitting(true)
    const selectedAcc = accounts.find(a => a.id === destination)

    try {
      const res = await fetch(`http://localhost:5000/api/session/performe-cloture`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tirbihaId: tirbihaId,
          destinationAccount: destination,
          accountName: selectedAcc.name, // Envoyé pour le libellé de transaction
          montantReel: parseFloat(montantReel)
        })
      })

      if (res.ok) {
        onClose()
        if (onRefresh) onRefresh()
      }
    } catch (err) {
      console.error('Erreur clôture:', err)
    } finally {
      setSubmitting(false)
    }
  }

  // Calcul de l'écart en temps réel
  const ecart = parseFloat(montantReel || 0) - (details?.montant || 0)

  if (!open) return null

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='xs'>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold' }}>Validation du Versement</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress size={24} />
          </Box>
        ) : (
          <Stack spacing={4} sx={{ mt: 2 }}>
            {/* Résumé du montant attendu */}
            <Box sx={{ p: 4, bgcolor: 'action.hover', borderRadius: 1, textAlign: 'center' }}>
              <Typography variant='caption' color='text.secondary' sx={{ fontWeight: 600, textTransform: 'uppercase' }}>
                Montant Attendu (Cloud)
              </Typography>
              <Typography variant='h4' color='primary' fontWeight='900'>
                {(details?.montant || 0).toFixed(3)} DT
              </Typography>
              <Typography variant='caption' display='block' sx={{ mt: 1 }}>
                Client: {details?.nom_clt || details?.nom} | Doc: #{details?.id_doc}
              </Typography>
            </Box>

            {/* Saisie du montant réel */}
            <TextField
              fullWidth
              label='Montant Réel Encaissé'
              type='number'
              value={montantReel}
              onChange={e => setMontantReel(e.target.value)}
              inputProps={{ step: '0.001' }}
              helperText='Saisissez le montant exact que vous avez en main'
            />

            {/* Affichage de l'écart si différent de zéro */}
            {Math.abs(ecart) > 0.0001 && (
              <Alert
                severity={ecart > 0 ? 'success' : 'error'}
                icon={ecart > 0 ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
              >
                Écart constaté : <strong>{ecart.toFixed(3)} DT</strong>
              </Alert>
            )}

            <Divider />

            {/* Choix du compte */}
            <FormControl fullWidth size='small'>
              <InputLabel>Compte de destination</InputLabel>
              <Select value={destination} label='Compte de destination' onChange={e => setDestination(e.target.value)}>
                {accounts.map(acc => (
                  <MenuItem key={acc.id} value={acc.id}>
                    <Box display='flex' alignItems='center' gap={2}>
                      {acc.type === 'CAISSE' ? <Wallet size={16} /> : <Landmark size={16} />}
                      {acc.name}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ pb: 5, justifyContent: 'center', gap: 2 }}>
        <Button onClick={onClose} color='secondary' variant='tonal'>
          Annuler
        </Button>
        <Button
          variant='contained'
          color={Math.abs(ecart) > 0 ? 'warning' : 'success'}
          onClick={handleConfirm}
          disabled={submitting || loading}
          startIcon={submitting ? <CircularProgress size={18} color='inherit' /> : <CheckCircle size={18} />}
        >
          {Math.abs(ecart) > 0 ? 'Valider avec écart' : 'Confirmer le versement'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ClotureCaisseDialog
