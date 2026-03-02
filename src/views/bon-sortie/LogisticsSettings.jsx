'use client'

import { useState, useEffect } from 'react'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  IconButton,
  Box,
  Typography,
  Divider,
  Snackbar,
  Alert,
  MenuItem,
  TableHead,
  Chip,
  CircularProgress
} from '@mui/material'
import { Trash2, Truck, User } from 'lucide-react'

const LogisticsSettings = () => {
  const [mounted, setMounted] = useState(false)
  const [vendeurs, setVendeurs] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [sessionInfo, setSessionInfo] = useState({ idBtq: null, sessionId: null })

  // --- Formulaires ---
  // FIX: On utilise "telephone" pour matcher le schéma backend
  const [vendeurForm, setVendeurForm] = useState({ nom: '', telephone: '', adresse: '' })

  const [vehicleForm, setVehicleForm] = useState({
    plate: '',
    marque: '',
    model: '',
    numeroSerie: '',
    vendeurId: ''
  })

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    const activeBtq = localStorage.getItem('selected_idBtq')?.trim()
    const activeSess = localStorage.getItem('active_session_id')

    if (activeBtq) setSessionInfo({ idBtq: activeBtq, sessionId: activeSess })
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && sessionInfo.idBtq) fetchData()
  }, [mounted, sessionInfo.idBtq])

  const fetchData = async () => {
    setLoading(true)

    try {
      const fetchJson = async url => {
        const res = await fetch(url)

        return res.ok ? await res.json() : []
      }

      const [dataV, dataVeh] = await Promise.all([
        fetchJson(`http://localhost:5000/api/references/vendeurs?idBtq=${sessionInfo.idBtq}`),
        fetchJson(`http://localhost:5000/api/references/vehicles?idBtq=${sessionInfo.idBtq}`)
      ])

      setVendeurs(dataV)
      setVehicles(dataVeh)
    } finally {
      setLoading(false)
    }
  }

  const showToast = (msg, sev = 'success') => setSnackbar({ open: true, message: msg, severity: sev })

  const handleAdd = async (path, body, resetFunc) => {
    const storedUserData = localStorage.getItem('tic_user_data')
    const userData = storedUserData ? JSON.parse(storedUserData) : null

    if (!userData) {
      showToast('Erreur de session utilisateur', 'error')

      return
    }

    const bodyWithTrace = {
      ...body,
      idBtq: userData.user_info.selected_idBtq,
      id_user: userData.user.id,
      user_name: userData.user.name,
      idsession_agance: userData.sync_info.session_id,
      idsession: localStorage.getItem('active_session_id')
    }

    try {
      const res = await fetch(`http://localhost:5000/api/references/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyWithTrace)
      })

      if (res.ok) {
        showToast('Enregistré avec succès')
        resetFunc()
        fetchData()
      } else {
        const err = await res.json()

        showToast(err.message || "Erreur lors de l'ajout", 'error')
      }
    } catch (e) {
      showToast('Erreur connexion au serveur', 'error')
    }
  }

  const handleDelete = async (path, id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/references/${path}/${id}`, { method: 'DELETE' })

      if (res.ok) {
        showToast('Élément supprimé', 'info')
        fetchData()
      }
    } catch (e) {
      showToast('Erreur lors de la suppression', 'error')
    }
  }

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography variant='h4'>⚙️ Configuration Logistique</Typography>
          <Chip label={`Dépôt: ${sessionInfo.idBtq || '...'}`} color='primary' variant='outlined' />
        </Box>
      </Grid>

      {/* 1. GESTION DES VENDEURS */}
      <Grid item xs={12} md={4}>
        <Card>
          <CardHeader title='Vendeurs' avatar={<User size={20} />} />
          <Divider />
          <CardContent>
            <Box className='flex flex-col gap-3 mb-4'>
              <TextField
                fullWidth
                size='small'
                label='Nom complet *'
                value={vendeurForm.nom}
                onChange={e => setVendeurForm({ ...vendeurForm, nom: e.target.value })}
              />
              <TextField
                fullWidth
                size='small'
                label='Téléphone'
                placeholder='Ex: 20 000 000'
                value={vendeurForm.telephone}
                onChange={e => setVendeurForm({ ...vendeurForm, telephone: e.target.value })}
              />
              <TextField
                fullWidth
                size='small'
                label='Adresse'
                value={vendeurForm.adresse}
                onChange={e => setVendeurForm({ ...vendeurForm, adresse: e.target.value })}
              />
              <Button
                variant='contained'
                fullWidth
                onClick={() =>
                  handleAdd('vendeurs', vendeurForm, () => setVendeurForm({ nom: '', telephone: '', adresse: '' }))
                }
              >
                Ajouter Vendeur
              </Button>
            </Box>
            <TableContainer component={Paper} variant='outlined' sx={{ maxHeight: 400 }}>
              <Table size='small' stickyHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell align='center'>
                        <CircularProgress size={20} />
                      </TableCell>
                    </TableRow>
                  ) : (
                    vendeurs.map(v => (
                      <TableRow key={v._id} hover>
                        <TableCell>
                          <Typography variant='body2' fontWeight='600'>
                            {v.nom}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {/* FIX: On affiche v.telephone */}
                            {v.telephone || 'Pas de numéro'}
                          </Typography>
                        </TableCell>
                        <TableCell align='right'>
                          <IconButton color='error' size='small' onClick={() => handleDelete('vendeurs', v._id)}>
                            <Trash2 size={16} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>

      {/* 2. VÉHICULES */}
      <Grid item xs={12} md={8}>
        <Card>
          <CardHeader title='Parc Automobile' avatar={<Truck size={20} />} />
          <Divider />
          <CardContent>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Matricule *'
                  value={vehicleForm.plate}
                  onChange={e => setVehicleForm({ ...vehicleForm, plate: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Marque'
                  value={vehicleForm.marque}
                  onChange={e => setVehicleForm({ ...vehicleForm, marque: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size='small'
                  label='Modèle'
                  value={vehicleForm.model}
                  onChange={e => setVehicleForm({ ...vehicleForm, model: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size='small'
                  label='N° de Série'
                  value={vehicleForm.numeroSerie}
                  onChange={e => setVehicleForm({ ...vehicleForm, numeroSerie: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='Vendeur assigné'
                  value={vehicleForm.vendeurId}
                  onChange={e => setVehicleForm({ ...vehicleForm, vendeurId: e.target.value })}
                >
                  <MenuItem value=''>
                    <em>Libre (Aucun)</em>
                  </MenuItem>
                  {vendeurs.map(v => (
                    <MenuItem key={v._id} value={v._id}>
                      {v.nom}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant='contained'
                  fullWidth
                  onClick={() =>
                    handleAdd('vehicles', vehicleForm, () =>
                      setVehicleForm({ plate: '', marque: '', model: '', numeroSerie: '', vendeurId: '' })
                    )
                  }
                >
                  Ajouter le véhicule
                </Button>
              </Grid>
            </Grid>

            <TableContainer component={Paper} variant='outlined'>
              <Table size='small'>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Matricule</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Marque / Modèle</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>N° Série</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Affectation</TableCell>
                    <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vehicles.map(v => (
                    <TableRow key={v._id} hover>
                      <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>{v.plate}</TableCell>
                      <TableCell>
                        {v.marque} {v.model}
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
                        {v.numeroSerie || '-'}
                      </TableCell>
                      <TableCell>
                        {v.vendeurId ? (
                          <Chip
                            label={typeof v.vendeurId === 'object' ? v.vendeurId.nom : 'Assigné'}
                            size='small'
                            color='primary'
                            variant='tonal'
                          />
                        ) : (
                          <Typography variant='caption' color='text.disabled'>
                            Libre
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell align='right'>
                        <IconButton color='error' size='small' onClick={() => handleDelete('vehicles', v._id)}>
                          <Trash2 size={16} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} variant='filled' sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Grid>
  )
}

export default LogisticsSettings
