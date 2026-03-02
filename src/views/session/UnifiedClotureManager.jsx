'use client'

import React, { useState } from 'react'

import {
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Stack
} from '@mui/material'
import { Lock, LogOut, FastForward, AlertTriangle } from 'lucide-react'

const UnifiedClotureManager = ({ session, onComplete, isLocked }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [observation, setObservation] = useState('')

  const handleAction = async autoOpen => {
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/cloture-and-transfer/${session._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ observation, autoOpen })
      })

      const data = await res.json()

      if (data.success) {
        setOpen(false)
        if (onComplete) onComplete()

        // Si on a ouvert une nouvelle session, on peut rediriger vers elle
        if (autoOpen && data.newSessionId) {
          window.location.href = `?id=${data.newSessionId}`
        } else {
          window.location.reload()
        }
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  if (isLocked) return null

  return (
    <>
      <Button
        variant='contained'
        fullWidth
        color='error'
        size='large'
        startIcon={<Lock />}
        onClick={() => setOpen(true)}
        sx={{ mt: 4, height: 50, fontWeight: 'bold' }}
      >
        Clôturer la journée
      </Button>

      <Dialog open={open} onClose={() => !loading && setOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <AlertTriangle color='red' /> Clôture de la Session {session.numero}
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant='body1' sx={{ mb: 4 }}>
            Comment souhaitez-vous terminer cette session ?
          </Typography>

          <TextField
            fullWidth
            label='Observation (Optionnel)'
            multiline
            rows={2}
            value={observation}
            onChange={e => setObservation(e.target.value)}
            sx={{ mb: 4 }}
          />

          <Stack spacing={3}>
            {/* OPTION 1 : CLÔTURE SIMPLE */}
            <Button
              variant='outlined'
              color='secondary'
              fullWidth
              startIcon={<LogOut />}
              onClick={() => handleAction(false)}
              disabled={loading}
            >
              Clôturer uniquement (Fin de travail)
            </Button>

            {/* OPTION 2 : CLÔTURE + NOUVELLE SESSION */}
            <Button
              variant='contained'
              color='primary'
              fullWidth
              startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <FastForward />}
              onClick={() => handleAction(true)}
              disabled={loading}
            >
              Clôturer & Ouvrir la session de demain
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} disabled={loading}>
            Annuler
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default UnifiedClotureManager
