"use client"

import { useState, useEffect } from 'react'

import {
  Box,
  Typography,
  Button,
  Alert,
  Snackbar,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material'
import { RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'

const WinDevSyncManager = ({ idBtq }) => {
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [openDialog, setOpenDialog] = useState(false)
  const [currentStep, setCurrentStep] = useState('') // 'catalog', 'stock', 'done'
  const [history, setHistory] = useState([])
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    if (idBtq) loadHistory()
  }, [idBtq])

  const loadHistory = () => {
    const stored = localStorage.getItem(`sync_history_${idBtq}`)

    if (stored) setHistory(JSON.parse(stored))
  }

  const saveHistory = (type, status, msg) => {
    const record = { id: Date.now(), type, status, msg, date: new Date().toISOString() }
    const newHistory = [record, ...history].slice(0, 5)

    setHistory(newHistory)
    localStorage.setItem(`sync_history_${idBtq}`, JSON.stringify(newHistory))
  }

  const performSync = async () => {
    if (!idBtq || loading) return
    setLoading(true)
    setOpenDialog(true)
    setProgress(20)

    try {
      const storedUserData = JSON.parse(localStorage.getItem('tic_user_data') || '{}')
      const idUser = storedUserData.user?.id

      // Trouver l'agence principale
      const myAgency = storedUserData.agences?.find(
        ag => ag.principale?.idBtq === idBtq || ag.depots?.some(d => d.idBtq === idBtq)
      )

      const idPrincipal = myAgency?.principale?.idBtq || idBtq

      setCurrentStep('Synchronisation complète en cours...')

      // Appel de la route unifiée
      const url = `http://localhost:5000/api/bonsortie/sync-complete-to-windev/${idBtq}?idPrincipal=${idPrincipal}&id_user=${idUser}`

      const res = await fetch(url, { method: 'POST' })
      const data = await res.json()

      if (data.success) {
        setProgress(100)
        setCurrentStep('Terminé !')
        saveHistory(
          'Global Sync',
          'success',
          `Catalog: ${data.details.articlesSent}, Stock: ${data.details.stockRecordsSent}`
        )
      } else {
        throw new Error(data.message)
      }
    } catch (error) {
      setCurrentStep('Erreur de synchronisation')
      saveHistory('Global Sync', 'error', error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Button
        variant='contained'
        color='primary'
        startIcon={<RefreshCw size={18} className={loading ? 'animate-spin' : ''} />}
        onClick={performSync}
        disabled={loading || !idBtq}
      >
        Sync Stock/Articles
      </Button>

      {/* Boîte de dialogue de progression */}
      <Dialog open={openDialog} onClose={() => !loading && setOpenDialog(false)} fullWidth maxWidth='xs'>
        <DialogTitle>Synchronisation WinDev</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant='body2' sx={{ mb: 3 }}>
              Dépôt source : <strong>{idBtq}</strong>
            </Typography>

            <LinearProgress variant='determinate' value={progress} sx={{ height: 10, borderRadius: 5, mb: 2 }} />
            <Typography variant='h6' color='primary'>
              {currentStep}
            </Typography>
          </Box>

          <Divider sx={{ my: 3 }}>Historique récent</Divider>

          <List dense>
            {history.map(item => (
              <ListItem key={item.id}>
                <ListItemIcon>
                  {item.status === 'success' ? (
                    <CheckCircle size={18} color='green' />
                  ) : (
                    <AlertCircle size={18} color='red' />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={`${item.type}: ${item.msg}`}
                  secondary={new Date(item.date).toLocaleTimeString()}
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} disabled={loading}>
            Fermer
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant='filled'>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default WinDevSyncManager
