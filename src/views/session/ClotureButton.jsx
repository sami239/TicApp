'use client'

import { useState, useEffect, useCallback } from 'react'

import {
  Grid,
  Card,
  CardContent,
  Avatar,
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Stack,
  DialogActions,
  CircularProgress,
  Tooltip,
  Alert
} from '@mui/material'
import { Lock, FastForward, LogOut } from 'lucide-react'

const ClotureButton = ({ specificSession, isLocked, showToast }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [observation, setObservation] = useState('')

  // États pour la validation du stock
  const [canCloture, setCanCloture] = useState(false)
  const [checkingStock, setCheckingStock] = useState(true)
  const [totalRemaining, setTotalRemaining] = useState(0)

  // 1. Fonction pour vérifier l'état du stock
  const checkStockStatus = useCallback(async () => {
    if (!specificSession?._id) return

    setCheckingStock(true)

    try {
      const res = await fetch(
        `http://localhost:5000/api/session/session-report/${specificSession.idBtq}/${specificSession.id_user}?sessionId=${specificSession._id}`
      )

      const data = await res.json()

      if (data.success) {
        // On calcule la somme absolue des stocks finaux pour être sûr que tout est à 0
        const total = data.report.reduce((acc, item) => acc + Math.abs(item.stockFinal), 0)

        setTotalRemaining(total)
        setCanCloture(total === 0)
      }
    } catch (e) {
      console.error('Erreur vérification stock:', e)
      setCanCloture(false)
    } finally {
      setCheckingStock(false)
    }
  }, [specificSession])

  // Vérifier le stock au montage et quand la session change
  useEffect(() => {
    if (!isLocked) {
      checkStockStatus()
    }
  }, [specificSession, isLocked, checkStockStatus])

  const handleCloture = async autoOpen => {
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/cloture-and-transfer/${specificSession._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ observation, autoOpen })
      })

      const data = await res.json()

      if (data.success) {
        showToast(data.message, 'success')
        setTimeout(() => {
          if (autoOpen && data.newSessionId) window.location.href = `?id=${data.newSessionId}`
          else window.location.reload()
        }, 1000)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Grid item xs={12} md={4}>
      <Card
        sx={{
          bgcolor: canCloture ? 'primary.lightOpacity' : 'action.hover',
          border: '1px dashed',
          borderColor: canCloture ? 'primary.main' : 'divider',
          height: '100%'
        }}
      >
        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box display='flex' alignItems='center' gap={3}>
            <Avatar sx={{ bgcolor: canCloture ? 'primary.main' : 'text.disabled', color: 'white' }}>
              <Lock size={20} />
            </Avatar>
            <Box>
              <Typography variant='subtitle2' fontWeight='700'>
                Clôturer Journée
              </Typography>
              <Typography variant='caption'>
                {checkingStock ? 'Vérification...' : canCloture ? 'Prêt à fermer' : `${totalRemaining} art. restants`}
              </Typography>
            </Box>
          </Box>

          {!isLocked && (
            <Tooltip title={!canCloture ? 'Le stock final doit être à 0 pour clôturer' : 'Ouvrir la clôture'}>
              <span>
                <Button
                  variant='contained'
                  color='primary'
                  onClick={() => setOpen(true)}
                  disabled={loading || !canCloture || checkingStock}
                >
                  {checkingStock ? <CircularProgress size={18} color='inherit' /> : <Lock size={18} />}
                </Button>
              </span>
            </Tooltip>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Lock color='green' /> Clôture de Session
        </DialogTitle>
        <DialogContent dividers>
          <Alert severity='success' sx={{ mb: 4 }}>
            Inventaire validé : Le stock est à 0.
          </Alert>
          <TextField
            fullWidth
            label='Observation'
            multiline
            rows={2}
            value={observation}
            onChange={e => setObservation(e.target.value)}
            sx={{ mb: 4, mt: 2 }}
          />
          <Stack spacing={3}>
            <Button
              variant='contained'
              color='primary'
              startIcon={<FastForward />}
              onClick={() => handleCloture(true)}
              disabled={loading}
            >
              Clôturer & Ouvrir demain
            </Button>
            <Button
              variant='outlined'
              color='secondary'
              startIcon={<LogOut />}
              onClick={() => handleCloture(false)}
              disabled={loading}
            >
              Clôturer uniquement
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default ClotureButton
