"use client"

import { useState, useEffect } from 'react'

import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip,
  CircularProgress,
  Button,
  Alert,
  Snackbar,
  IconButton,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid
} from '@mui/material'
import { Send, RefreshCw, Download, BookOpen } from 'lucide-react'

const ArticleFlowAnalysis = ({ idBtq }) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [syncLoading, setSyncLoading] = useState(false)
  const [syncProgress, setSyncProgress] = useState(0)
  const [syncDialog, setSyncDialog] = useState({ open: false, type: 'stock' }) // 'stock' or 'catalog'
  const [syncHistory, setSyncHistory] = useState([])
  const [stats, setStats] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    fetchAnalysis()
    loadSyncHistory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idBtq])

  const fetchAnalysis = async () => {
    if (!idBtq) return
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/bonsortie/articles-summary/${idBtq}`)
      const result = await res.json()

      if (result.success) {
        setData(result.articles || [])
        setStats(result.statsGlobales || null)
      }
    } catch (error) {
      showSnackbar('Erreur lors du chargement des données', 'error')
    } finally {
      setLoading(false)
    }
  }

  const loadSyncHistory = () => {
    try {
      const stored = localStorage.getItem(`syncHistory_${idBtq}`)

      if (stored) setSyncHistory(JSON.parse(stored))
    } catch (error) {
      console.error('Erreur historique:', error)
    }
  }

  const saveToHistory = (status, message, count = 0, type = 'stock') => {
    const newRecord = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      status,
      message,
      count,
      type // 'stock' or 'catalog'
    }

    const updatedHistory = [newRecord, ...syncHistory.slice(0, 5)]

    setSyncHistory(updatedHistory)
    localStorage.setItem(`syncHistory_${idBtq}`, JSON.stringify(updatedHistory))
  }

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }

  // Generic Sync Function (Handles both Stock and Catalog)
  const handlePerformSync = async () => {
    if (!idBtq || syncLoading) return
    const type = syncDialog.type
    const endpoint = type === 'catalog' ? 'send-catalog-to-win-dev' : 'send-stock-to-win-dev'

    setSyncLoading(true)
    setSyncProgress(0)

    try {
      const progressInterval = setInterval(() => {
        setSyncProgress(prev => (prev >= 90 ? 90 : prev + 10))
      }, 150)

      const response = await fetch(`http://localhost:5000/api/bonsortie/${endpoint}/${idBtq}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })

      clearInterval(progressInterval)
      const result = await response.json()

      if (result.success) {
        setSyncProgress(100)

        // Safety fix: use optional chaining result.data?.articlesCount
        const count = result.data?.articlesCount || 0

        showSnackbar(`${type === 'catalog' ? 'Catalogue' : 'Stock'} synchronisé: ${count} articles`, 'success')
        saveToHistory('success', 'Réussite', count, type)

        setTimeout(() => {
          setSyncDialog({ ...syncDialog, open: false })
          setSyncProgress(0)
          fetchAnalysis()
        }, 1500)
      } else {
        throw new Error(result.message || 'Erreur API')
      }
    } catch (error) {
      showSnackbar(`Erreur: ${error.message}`, 'error')
      saveToHistory('error', error.message, 0, type)
    } finally {
      setSyncLoading(false)
    }
  }

  const handleExportCSV = () => {
    if (data.length === 0) return showSnackbar('Aucune donnée à exporter', 'warning')
    const headers = ['Référence', 'Désignation', 'Sorties', 'Retours', 'Net']

    const csvRows = [
      headers.join(','),
      ...data.map(row =>
        [`"${row._id}"`, `"${row.designation}"`, row.totalSortie, row.totalRetour, row.totalNet].join(',')
      )
    ]

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')

    link.href = URL.createObjectURL(blob)
    link.download = `flux_${idBtq}.csv`
    link.click()
  }

  return (
    <>
      <Card sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
        <Box sx={{ p: 2, bgcolor: 'action.hover', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Grid container spacing={2} alignItems='center'>
            <Grid item xs={12} md={5}>
              <Typography variant='h6' fontWeight={700}>
                Analyse des Flux
              </Typography>
              {stats && (
                <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                  <Chip label={`${stats.totalArticles} articles`} size='small' variant='outlined' />
                  <Chip label={`Net: ${stats.soldeGlobal}`} size='small' color='success' />
                </Box>
              )}
            </Grid>

            <Grid item xs={12} md={7} sx={{ textAlign: { md: 'right' } }}>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
                <IconButton onClick={fetchAnalysis} disabled={loading} size='small'>
                  <RefreshCw size={18} />
                </IconButton>
                <Button variant='outlined' size='small' onClick={handleExportCSV}>
                  <Download size={16} />
                </Button>

                {/* Catalog Button */}
                <Button
                  variant='contained'
                  color='info'
                  size='small'
                  onClick={() => setSyncDialog({ open: true, type: 'catalog' })}
                >
                  <BookOpen size={16} style={{ marginRight: 4 }} /> Catalogue
                </Button>

                {/* Stock Button */}
                <Button
                  variant='contained'
                  color='primary'
                  size='small'
                  onClick={() => setSyncDialog({ open: true, type: 'stock' })}
                >
                  <Send size={16} style={{ marginRight: 4 }} /> Stock WinDev
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <TableContainer component={Paper} elevation={0}>
          <Table size='small'>
            <TableHead sx={{ bgcolor: 'action.hover' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>ARTICLE</TableCell>
                <TableCell align='center' sx={{ fontWeight: 700 }}>
                  SORTIES
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 700 }}>
                  RETOURS
                </TableCell>
                <TableCell align='right' sx={{ fontWeight: 700 }}>
                  NET
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} align='center' sx={{ py: 5 }}>
                    <CircularProgress size={24} />
                  </TableCell>
                </TableRow>
              ) : (
                data.map(row => (
                  <TableRow key={row._id} hover>
                    <TableCell>
                      <Typography variant='body2' fontWeight={600}>
                        {row.designation}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {row._id}
                      </Typography>
                    </TableCell>
                    <TableCell align='center'>{row.totalSortie}</TableCell>
                    <TableCell align='center'>{row.totalRetour}</TableCell>
                    <TableCell align='right'>
                      <Chip
                        label={row.totalNet}
                        size='small'
                        color={row.totalNet >= 0 ? 'success' : 'error'}
                        variant='outlined'
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Sync Dialog */}
      <Dialog
        open={syncDialog.open}
        onClose={() => !syncLoading && setSyncDialog({ ...syncDialog, open: false })}
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {syncDialog.type === 'catalog' ? <BookOpen size={20} /> : <Send size={20} />}
            Synchronisation {syncDialog.type === 'catalog' ? 'Catalogue' : 'Stock'}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity='info' sx={{ mb: 2 }}>
            Ceci enverra les données au dépôt destination depuis la source <strong>{idBtq}</strong>.
          </Alert>
          {syncLoading && (
            <Box sx={{ mb: 2 }}>
              <LinearProgress variant='determinate' value={syncProgress} sx={{ height: 8, borderRadius: 4, mb: 1 }} />
              <Typography variant='caption'>Traitement en cours...</Typography>
            </Box>
          )}
          {syncHistory.length > 0 && !syncLoading && (
            <Box sx={{ mt: 2 }}>
              <Typography variant='subtitle2' sx={{ mb: 1 }}>
                Historique:
              </Typography>
              {syncHistory
                .filter(h => h.type === syncDialog.type)
                .map(record => (
                  <Box
                    key={record.id}
                    sx={{
                      p: 1,
                      mb: 0.5,

                      borderRadius: 1
                    }}
                  >
                    <Typography variant='caption' display='block'>
                      {new Date(record.timestamp).toLocaleString()}
                    </Typography>
                    <Typography variant='body2' color={record.status === 'success' ? 'success.main' : 'error.main'}>
                      {record.status === 'success' ? `✓ ${record.count} articles` : `✗ ${record.message}`}
                    </Typography>
                  </Box>
                ))}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSyncDialog({ ...syncDialog, open: false })} disabled={syncLoading}>
            Fermer
          </Button>
          <Button onClick={handlePerformSync} variant='contained' disabled={syncLoading}>
            {syncLoading ? 'Envoi...' : 'Démarrer Synchronisation'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} variant='filled'>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  )
}

export default ArticleFlowAnalysis
