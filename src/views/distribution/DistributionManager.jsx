'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import {
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Box,
  Snackbar,
  Alert,
  Divider
} from '@mui/material'

// Icon Imports
import { Download, CheckCircle, AlertCircle, RefreshCw, Warehouse, Eye, X, PackageSearch, Barcode } from 'lucide-react'

const DistributionManager = () => {
  // --- States ---
  const [mounted, setMounted] = useState(false)
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [importingId, setImportingId] = useState(null)
  const [userBoutiques, setUserBoutiques] = useState([])

  // Modal & Notification States
  const [openDetail, setOpenDetail] = useState(false)
  const [selectedDoc, setSelectedDoc] = useState({ header: null, articles: [] })
  const [loadingDetails, setLoadingDetails] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' })

  const [filters, setFilters] = useState({
    btq_reception: '',
    depotsource: '2002',
    date1: new Date().toISOString().split('T')[0],
    date2: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    setMounted(true)
    const storedAgences = localStorage.getItem('tic_agences_data')

    if (storedAgences) {
      try {
        const agences = JSON.parse(storedAgences)
        const allBoutiques = agences.flatMap(agence => agence.boutiques || [])

        setUserBoutiques(allBoutiques)
        if (allBoutiques.length > 0) setFilters(prev => ({ ...prev, btq_reception: allBoutiques[0].idBtq }))
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  // --- Helpers ---
  const showMessage = (msg, sev = 'info') => setSnackbar({ open: true, message: msg, severity: sev })

  const handleSearch = async () => {
    if (!filters.btq_reception) return showMessage('Veuillez sélectionner une boutique', 'warning')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:5000/api/distributions/fetch-external', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters)
      })

      const result = await res.json()

      setData(Array.isArray(result) ? result : [])
      if (result.length === 0) showMessage('Aucun document trouvé pour cette période', 'info')
    } catch (err) {
      showMessage('Erreur de connexion au serveur', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleImport = async item => {
    setImportingId(item.id)

    try {
      const res = await fetch('http://localhost:5000/api/distributions/import-details', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: item.id,
          btq_reception: filters.btq_reception,
          date1: filters.date1,
          date2: filters.date2
        })
      })

      const result = await res.json()

      if (res.ok) {
        setData(prev =>
          prev.map(row => (row.id === item.id ? { ...row, alreadyExists: true, id_doc: result.id_doc } : row))
        )

        return result.id_doc
      }
    } catch (err) {
      showMessage("Erreur pendant l'importation", 'error')
    } finally {
      setImportingId(null)
    }
  }

  const handleImportAll = async () => {
    const toImport = data.filter(r => !r.alreadyExists)

    if (toImport.length === 0) return showMessage('Rien à importer', 'warning')

    setLoading(true)
    let count = 0

    for (const item of toImport) {
      const success = await handleImport(item)

      if (success) count++
    }

    setLoading(false)
    showMessage(`${count} document(s) importé(s) avec succès`, 'success')
  }

  const handleViewDetails = async id_doc => {
    if (!id_doc) return showMessage('ID Document introuvable', 'error')
    setLoadingDetails(true)
    setOpenDetail(true)

    try {
      const res = await fetch(`http://localhost:5000/api/distributions/details/${id_doc}`)
      const result = await res.json()

      setSelectedDoc({ header: result.header || null, articles: result.articles || [] })
    } catch (err) {
      showMessage('Impossible de charger les détails', 'error')
    } finally {
      setLoadingDetails(false)
    }
  }

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Typography variant='h4'>📦 Gestion des Transferts</Typography>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='center'>
              <Grid item xs={12} sm={3}>
                <FormControl fullWidth size='small'>
                  <InputLabel>Boutique</InputLabel>
                  <Select
                    value={filters.btq_reception}
                    label='Boutique'
                    onChange={e => setFilters({ ...filters, btq_reception: e.target.value })}
                  >
                    {userBoutiques.map(btq => (
                      <MenuItem key={btq.idBtq} value={btq.idBtq}>
                        {btq.nom}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  size='small'
                  type='date'
                  label='Du'
                  value={filters.date1}
                  onChange={e => setFilters({ ...filters, date1: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  size='small'
                  type='date'
                  label='Au'
                  value={filters.date2}
                  onChange={e => setFilters({ ...filters, date2: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={2.5}>
                <Button
                  fullWidth
                  variant='contained'
                  onClick={handleSearch}
                  disabled={loading}
                  startIcon={<RefreshCw className={loading ? 'animate-spin' : ''} size={18} />}
                >
                  {loading ? 'Recherche...' : 'Filtrer'}
                </Button>
              </Grid>
              <Grid item xs={12} sm={2.5}>
                <Button
                  fullWidth
                  variant='tonal'
                  color='info'
                  onClick={handleImportAll}
                  disabled={loading || data.length === 0}
                  startIcon={<Download size={18} />}
                >
                  Tout Importer
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <TableContainer
          component={Paper}
          sx={{ border: '1px solid rgba(var(--mui-palette-customColors-mainChannel), 0.12)' }}
        >
          <Table>
            <TableHead sx={{ bgcolor: 'action.hover' }}>
              <TableRow>
                <TableCell>Réf Fichier</TableCell>
                <TableCell>Provenance</TableCell>
                <TableCell>Date / Heure</TableCell>
                <TableCell>Total</TableCell>
                <TableCell align='center'>Statut</TableCell>
                <TableCell align='center'>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading && data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align='center' sx={{ py: 10 }}>
                    <CircularProgress size={30} />
                  </TableCell>
                </TableRow>
              ) : data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align='center' sx={{ py: 12 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.5 }}>
                      <PackageSearch size={48} />
                      <Typography sx={{ mt: 2 }}>Aucun document à afficher</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                data.map(row => (
                  <TableRow key={row.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{row.idfichier || row.id}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Warehouse size={16} /> {row.depotenvoie}
                      </Box>
                    </TableCell>
                    <TableCell>
                      {row.date}{' '}
                      <Typography variant='caption' display='block' opacity={0.5}>
                        {row.heure}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: 'primary.main', fontWeight: 600 }}>{row.total} TND</TableCell>
                    <TableCell align='center'>
                      <Chip
                        label={row.alreadyExists ? 'En Base' : 'Nouveau'}
                        color={row.alreadyExists ? 'success' : 'info'}
                        size='small'
                        variant='tonal'
                        icon={row.alreadyExists ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                      />
                    </TableCell>
                    <TableCell align='center'>
                      {row.alreadyExists ? (
                        <IconButton color='secondary' onClick={() => handleViewDetails(row.id_doc)}>
                          <Eye size={20} />
                        </IconButton>
                      ) : (
                        <IconButton color='primary' onClick={() => handleImport(row)} disabled={importingId === row.id}>
                          {importingId === row.id ? <CircularProgress size={20} /> : <Download size={20} />}
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      {/* Details Dialog */}
      <Dialog open={openDetail} onClose={() => setOpenDetail(false)} maxWidth='lg' fullWidth scroll='paper'>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 6, py: 4 }}>
          <Box>
            <Typography variant='h5'>Détails du Chargement</Typography>
            <Typography variant='caption' color='text.secondary'>
              ID: {selectedDoc.header?.id_doc}
            </Typography>
          </Box>
          <IconButton onClick={() => setOpenDetail(false)}>
            <X size={20} />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ p: 0 }}>
          {loadingDetails ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer>
              <Table stickyHeader size='small'>
                <TableHead>
                  <TableRow>
                    <TableCell>Ref / CB</TableCell>
                    <TableCell>Désignation</TableCell>
                    <TableCell align='center'>Qté</TableCell>
                    <TableCell align='right'>Prix Unit.</TableCell>
                    <TableCell align='right'>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedDoc.articles.map((art, i) => (
                    <TableRow key={i} hover>
                      <TableCell>
                        <Typography variant='body2' sx={{ fontWeight: 500, color: 'text.primary' }}>
                          {art.refart}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.5 }}>
                          {/* Corrected Icon Name */}
                          <Barcode size={14} className='text-secondary' />
                          <Typography variant='caption' color='text.secondary'>
                            {art.CB || 'Sans Code-barres'}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ maxWidth: 300 }}>{art.designation}</TableCell>
                      <TableCell align='center'>
                        <Chip label={art.qte} size='small' variant='outlined' />
                      </TableCell>
                      <TableCell align='right'>{art.prix_unit} TND</TableCell>
                      <TableCell align='right' sx={{ fontWeight: 600, color: 'primary.main' }}>
                        {art.total} TND
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <Divider />
        <DialogActions sx={{ px: 6, py: 3, justifyContent: 'space-between' }}>
          <Typography variant='h6' color='primary'>
            Total Global: {selectedDoc.header?.total} TND
          </Typography>
          <Button onClick={() => setOpenDetail(false)} variant='tonal' color='secondary'>
            Fermer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notifications Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant='filled'
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Grid>
  )
}

export default DistributionManager
