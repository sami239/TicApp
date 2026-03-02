"use client"

import React, { useState } from 'react'

import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
  CircularProgress
} from '@mui/material'
import { ShoppingCart, AlertCircle, Send, PlusCircle } from 'lucide-react'

const VenteEcartManager = ({ session, onComplete, isLocked }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [observation, setObservation] = useState('')
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' })

  const handleCreateVente = async () => {
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/create-vente-ecart/${session._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ observation })
      })

      const data = await res.json()

      if (data.success) {
        setSnackbar({ open: true, message: data.message, severity: 'success' })
        setOpen(false)
        if (onComplete) onComplete() // Rafraîchit les données de la vue
      } else {
        setSnackbar({ open: true, message: data.message, severity: 'error' })
      }
    } catch (e) {
      setSnackbar({ open: true, message: 'Erreur de connexion', severity: 'error' })
    } finally {
      setLoading(false)
    }
  }

  // Si la session est déjà fermée, on ne peut plus faire d'ajustement
  if (isLocked) return null

  return (
    <Box sx={{ mt: 4 }}>
      <Card sx={{ bgcolor: 'warning.lightOpacity', border: '1px dashed', borderColor: 'warning.main' }}>
        <CardContent
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: '15px !important' }}
        >
          <Box display='flex' alignItems='center' gap={3}>
            <Avatar sx={{ bgcolor: 'warning.main', color: 'white' }}>
              <ShoppingCart size={20} />
            </Avatar>
            <Box>
              <Typography variant='h6' fontWeight='700'>
                Ajustement de Stock (Vente)
              </Typography>
              <Typography variant='caption'>Transformer les écarts en vente pour vider le dépôt</Typography>
            </Box>
          </Box>
          <Button
            variant='contained'
            color='warning'
            startIcon={<PlusCircle size={18} />}
            onClick={() => setOpen(true)}
          >
            Vente d&apos;Écart
          </Button>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => !loading && setOpen(false)} maxWidth='xs' fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <AlertCircle color='orange' /> Créer une vente d&apos;ajustement
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant='body2' sx={{ mb: 4 }}>
            Cette action va identifier tous les articles restants en stock et créer une
            <b> Vente Passagère</b> sur le Cloud pour remettre votre stock théorique à zéro.
          </Typography>
          <TextField
            fullWidth
            label='Observation'
            multiline
            rows={2}
            value={observation}
            onChange={e => setObservation(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpen(false)} color='inherit'>
            Annuler
          </Button>
          <Button
            variant='contained'
            color='warning'
            onClick={handleCreateVente}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={16} color='inherit' /> : <Send size={16} />}
          >
            Valider la Vente
          </Button>
        </DialogActions>
      </Dialog>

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

export default VenteEcartManager
