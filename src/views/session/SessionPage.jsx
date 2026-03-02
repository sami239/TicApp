'use client'

import { useState, useEffect, useCallback } from 'react'

import { useRouter, useParams } from 'next/navigation'

// MUI Imports
import {
  Grid,
  Card,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  ListSubheader,
  Snackbar,
  Alert,
  Stack
} from '@mui/material'

// Icons
import { Play, Eye, Truck, Home, RefreshCw, MapPin, Lock, LockOpen, User, Clock } from 'lucide-react'

const SessionPage = () => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isOpening, setIsOpening] = useState(false)
  const [openModal, setOpenModal] = useState(false)

  // --- ÉTATS DES DONNÉES ---
  const [sessions, setSessions] = useState([])
  const [agencesStructure, setAgencesStructure] = useState([])
  const [idBtqActive, setIdBtqActive] = useState('')

  // --- ÉTATS DES RÉFÉRENCES (GLOBALES) ---
  const [vendeurs, setVendeurs] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [selectedDepot, setSelectedDepot] = useState('')
  const [selectedVendeur, setSelectedVendeur] = useState('')
  const [selectedVehicle, setSelectedVehicle] = useState('')

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const router = useRouter()
  const params = useParams()
  const locale = params.lang || 'fr'

  const showToast = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity })
  }

  // 1. Charger toutes les références globales (Vendeurs & Véhicules)
  const fetchGlobalReferences = useCallback(async () => {
    try {
      const [resV, resVeh] = await Promise.all([
        fetch(`http://localhost:5000/api/references/vendeurs`),
        fetch(`http://localhost:5000/api/references/vehicles`)
      ])

      const dataV = await resV.json()
      const dataVeh = await resVeh.json()

      setVendeurs(Array.isArray(dataV) ? dataV : [])
      setVehicles(Array.isArray(dataVeh) ? dataVeh : [])
    } catch (e) {
      console.error('Erreur chargement références globales', e)
    }
  }, [])

  // 2. Initialisation : Charger l'historique et les agences
  const initData = useCallback(async () => {
    setLoading(true)
    const storedUserData = localStorage.getItem('tic_user_data')
    const activeBtq = localStorage.getItem('selected_idBtq')

    if (!storedUserData) {
      router.push(`/${locale}/login`)

      return
    }

    try {
      const userData = JSON.parse(storedUserData)
      const currentIdBtq = (activeBtq || userData.user_info?.selected_idBtq || '').trim()
      const idUser = userData.user.id

      const filteredAgencies = (userData.agences || []).filter(ag => ag.id_agence !== '0')

      setAgencesStructure(filteredAgencies)
      setIdBtqActive(currentIdBtq)
      setSelectedDepot(currentIdBtq)

      const res = await fetch(`http://localhost:5000/api/session/user-all-sessions/${idUser}`)
      const result = await res.json()

      if (result.success) {
        setSessions(result.data)
      }
    } catch (err) {
      console.error('Erreur chargement initData:', err)
    } finally {
      setLoading(false)
    }
  }, [router, locale])

  useEffect(() => {
    setMounted(true)
    initData()
    fetchGlobalReferences()
  }, [initData, fetchGlobalReferences])

  // 3. Ouvrir une session
  const handleOpenSession = useCallback(async () => {
    if (!selectedDepot || !selectedVendeur || !selectedVehicle) {
      showToast('Veuillez sélectionner un dépôt, un chauffeur et un camion', 'warning')

      return
    }

    setIsOpening(true)

    // --- RÉCUPÉRATION DES OBJETS SÉLECTIONNÉS ---
    const vendeurObj = vendeurs.find(v => v.nom === selectedVendeur)
    const vehicleObj = vehicles.find(v => v.plate === selectedVehicle)

    const storedUserData = localStorage.getItem('tic_user_data')
    const userData = storedUserData ? JSON.parse(storedUserData) : null

    if (!userData) {
      showToast('Session utilisateur introuvable', 'error')
      setIsOpening(false)

      return
    }

    const payload = {
      idBtq: selectedDepot,
      id_user: userData.user.id,
      user_name: userData.user.name,
      idsession_agance: userData.sync_info.session_id,
      id_btq_agance: userData.user_info?.selected_idBtq || '',

      vendeur_id: vendeurObj?._id,
      vendeur_nom: vendeurObj?.nom,
      vendeur_phone: vendeurObj?.telephone || vendeurObj?.numero_telephone,

      vehicle_id: vehicleObj?._id,
      vehicle_plate: vehicleObj?.plate,
      vehicle_marque: `${vehicleObj?.marque || ''} ${vehicleObj?.model || ''}`.trim()
    }

    try {
      const res = await fetch('http://localhost:5000/api/session/open', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json()

      if (res.ok) {
        // ✅ --- MISE À JOUR DU LOCAL STORAGE ---
        const updatedUserData = {
          ...userData, // On garde tout l'existant (profile_info, sync_info, agences)
          vendeur: {
            id: vendeurObj?._id,
            nom: vendeurObj?.nom,
            telephone: vendeurObj?.telephone || vendeurObj?.numero_telephone || ''
          },
          vehicle: {
            id: vehicleObj?._id,
            plate: vehicleObj?.plate,
            marque_modele: `${vehicleObj?.marque || ''} ${vehicleObj?.model || ''}`.trim()
          }
        }

        // Sauvegarde de l'objet complet fusionné
        localStorage.setItem('tic_user_data', JSON.stringify(updatedUserData))
        localStorage.setItem('selected_idBtq', selectedDepot)

        showToast(data.message || 'Session ouverte avec succès !', 'success')
        setOpenModal(false)
        setTimeout(() => initData(), 1000)
      } else {
        showToast(data.message || "Erreur lors de l'ouverture", 'error')
      }
    } catch (err) {
      showToast('Erreur de connexion au serveur', 'error')
    } finally {
      setIsOpening(false)
    }
  }, [selectedDepot, selectedVendeur, selectedVehicle, initData, vendeurs, vehicles])

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Box display='flex' justifyContent='space-between' alignItems='center' flexWrap='wrap' gap={4}>
          <Box>
            <Typography variant='h4' fontWeight={700}>
              Gestion des Sessions
            </Typography>
            <Box display='flex' alignItems='center' gap={2} sx={{ mt: 1 }}>
              <MapPin size={16} color='#7367f0' />
              <Typography variant='body2' color='text.secondary'>
                Dépôt actif : <strong>{idBtqActive}</strong>
              </Typography>
            </Box>
          </Box>
          <Box display='flex' gap={3}>
            <Button variant='outlined' color='secondary' startIcon={<RefreshCw size={18} />} onClick={initData}>
              Actualiser
            </Button>
            <Button
              variant='contained'
              color='success'
              startIcon={<Play size={18} />}
              onClick={() => setOpenModal(true)}
            >
              Démarrer Session
            </Button>
          </Box>
        </Box>
      </Grid>

      {/* TABLEAU HISTORIQUE */}
      <Grid item xs={12}>
        <Card shadow='none' sx={{ border: '1px solid', borderColor: 'divider' }}>
          <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 10 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Table size='small'>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>N° / CAISSIER</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>LOGISTIQUE (CHAUFFEUR/CAMION)</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>DATES (OUV. / FERM.)</TableCell>
                    <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                      STATUT
                    </TableCell>
                    <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                      FLUX NET
                    </TableCell>
                    <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                      DÉTAILS
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sessions.map(row => (
                    <TableRow key={row._id} hover>
                      {/* 1. N° et Caissier */}
                      <TableCell>
                        <Box display='flex' flexDirection='column'>
                          <Typography variant='body2' fontWeight='700' color='primary'>
                            #{row.numero}
                          </Typography>
                          <Typography variant='caption' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <User size={12} /> {row.caissier}
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* 2. Vendeur et Véhicule (Logistique) */}
                      <TableCell>
                        <Box display='flex' flexDirection='column' gap={0.5}>
                          <Typography
                            variant='body2'
                            fontWeight='600'
                            sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                          >
                            <User size={14} color='#7367f0' /> {row.vendeur?.nom || 'N/A'}
                          </Typography>
                          <Typography variant='caption' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Truck size={14} /> {row.vehicle?.plate} ({row.vehicle?.marque_modele})
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* 3. Dates Ouverture / Fermeture */}
                      <TableCell>
                        <Box display='flex' flexDirection='column'>
                          <Typography
                            variant='caption'
                            sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'success.main' }}
                          >
                            <Clock size={12} /> {formatDateTime(row.date_ouverture)}
                          </Typography>
                          {row.status === 'Fermée' ? (
                            <Typography
                              variant='caption'
                              sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'error.main' }}
                            >
                              <Lock size={12} /> {formatDateTime(row.date_fermeture)}
                            </Typography>
                          ) : (
                            <Typography variant='caption' sx={{ fontStyle: 'italic', color: 'text.disabled', ml: 4 }}>
                              En cours...
                            </Typography>
                          )}
                        </Box>
                      </TableCell>

                      {/* 4. Statut */}
                      <TableCell align='center'>
                        <Chip
                          label={row.status.toUpperCase()}
                          color={row.status === 'Ouverte' ? 'success' : 'secondary'}
                          size='small'
                          variant='tonal'
                          icon={row.status === 'Ouverte' ? <LockOpen size={14} /> : <Lock size={14} />}
                          sx={{ fontWeight: 'bold' }}
                        />
                      </TableCell>

                      {/* 5. Flux Net */}
                      <TableCell align='right'>
                        <Box>
                          <Typography variant='body2' fontWeight='bold' color='primary'>
                            {parseFloat(row.montantNet || 0).toFixed(3)} DT
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            Dépôt: {row.idBtq}
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* 6. Actions */}
                      <TableCell align='center'>
                        <IconButton
                          color='info'
                          onClick={() => router.push(`/${locale}/dashboards/sessions/details?id=${row._id}`)}
                        >
                          <Eye size={20} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </TableContainer>
        </Card>
      </Grid>

      {/* MODAL OUVERTURE SESSION */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} fullWidth maxWidth='xs'>
        <DialogTitle sx={{ fontWeight: 'bold', textAlign: 'center' }}>Ouverture de Session</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={5} sx={{ mt: 2 }}>
            <FormControl fullWidth size='small'>
              <InputLabel>Dépôt de travail</InputLabel>
              <Select value={selectedDepot} label='Dépôt de travail' onChange={e => setSelectedDepot(e.target.value)}>
                {agencesStructure.map(agence => [
                  <ListSubheader key={`header-${agence.id_agence}`} sx={{ fontWeight: 800, color: 'primary.main' }}>
                    🏢 {agence.nom_agence.toUpperCase()}
                  </ListSubheader>,
                  agence.principale && (
                    <MenuItem key={`main-${agence.principale.idBtq}`} value={agence.principale.idBtq} sx={{ pl: 4 }}>
                      <Home size={14} sx={{ mr: 2 }} /> {agence.principale.nom}
                    </MenuItem>
                  ),
                  ...(agence.depots || []).map(dep => (
                    <MenuItem key={`dep-${dep.idBtq}`} value={dep.idBtq} sx={{ pl: 8 }}>
                      <Truck size={14} sx={{ mr: 2 }} /> {dep.nom}
                    </MenuItem>
                  ))
                ])}
              </Select>
            </FormControl>

            <FormControl fullWidth size='small'>
              <InputLabel>Affecter un Chauffeur</InputLabel>
              <Select
                value={selectedVendeur}
                label='Affecter un Chauffeur'
                onChange={e => setSelectedVendeur(e.target.value)}
              >
                {vendeurs.map(v => (
                  <MenuItem key={v._id} value={v.nom}>
                    {v.nom}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth size='small'>
              <InputLabel>Choisir le Camion</InputLabel>
              <Select
                value={selectedVehicle}
                label='Choisir le Camion'
                onChange={e => setSelectedVehicle(e.target.value)}
              >
                {vehicles.map(v => (
                  <MenuItem key={v._id} value={v.plate}>
                    {v.plate} ({v.marque})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ pb: 5, justifyContent: 'center' }}>
          <Button onClick={() => setOpenModal(false)} color='secondary' variant='tonal'>
            Annuler
          </Button>
          <Button
            onClick={handleOpenSession}
            variant='contained'
            color='success'
            disabled={isOpening || !selectedVendeur || !selectedVehicle}
            startIcon={isOpening && <CircularProgress size={20} color='inherit' />}
          >
            Confirmer l&apos;Ouverture
          </Button>
        </DialogActions>
      </Dialog>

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

const formatDateTime = date =>
  date
    ? new Date(date).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    : '---'

export default SessionPage
