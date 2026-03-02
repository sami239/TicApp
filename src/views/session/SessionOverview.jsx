"use client"

import { useState, useEffect, useCallback } from 'react'

import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  IconButton,
  CardHeader,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material'

import {
  TrendingUp,
  Lock,
  Scale,
  ShoppingBag,
  Layers,
  RefreshCw,
  Calendar,
  UserCheck,
  Hash,
  MapPin,
  CheckCircle
} from 'lucide-react'

const SessionOverview = ({ session, recap, onCloseSession }) => {
  const [openModal, setOpenModal] = useState(false)
  const [observation, setObservation] = useState('')
  const [isClosing, setIsClosing] = useState(false)

  // --- ÉTATS POUR LES BOUTIQUES ---
  const [boutiques, setBoutiques] = useState([])
  const [selectedBtqId, setSelectedBtqId] = useState('') // Boutique de la session globale
  const [analysisBtqId, setAnalysisBtqId] = useState('') // Boutique pour l'analyse des ventes cloud

  // --- ÉTATS POUR LES VENTES CLOUD ---
  const [salesLoading, setSalesLoading] = useState(false)
  const [salesData, setSalesData] = useState({ refSums: [], famSums: [], rawCount: 0 })

  // 1. Charger la liste des boutiques et initialiser les IDs
  useEffect(() => {
    const stored = localStorage.getItem('tic_user_data')

    if (stored) {
      try {
        const fullData = JSON.parse(stored)
        const agences = fullData.agences || []

        const allBtqs = agences.reduce((acc, ag) => {
          const list = []

          if (ag.principale) list.push({ ...ag.principale, nom_agence: ag.nom_agence, type: 'Agence' })
          if (ag.depots) ag.depots.forEach(dep => list.push({ ...dep, nom_agence: ag.nom_agence, type: 'Dépôt' }))

          return [...acc, ...list]
        }, [])

        setBoutiques(allBtqs)

        const currentActiveId = localStorage.getItem('selected_idBtq')

        setSelectedBtqId(currentActiveId || '')

        // Par défaut, l'analyse porte sur la boutique de la session
        setAnalysisBtqId(session?.idBtq || currentActiveId || '')
      } catch (e) {
        console.error('Erreur initialisation boutiques:', e)
      }
    }
  }, [session])

  // 2. Changer la boutique globale (Reload page)
  const handleBtqChange = event => {
    const newId = event.target.value

    localStorage.setItem('selected_idBtq', newId)
    window.location.reload()
  }

  // 3. Récupération des ventes Cloud (Utilise analysisBtqId)
  const fetchCloudSales = useCallback(async () => {
    const btqToFetch = analysisBtqId || session?.idBtq

    if (!btqToFetch || !session?.date_ouverture) return

    setSalesLoading(true)

    try {
      const url = `http://localhost:5000/api/session/sales-analysis?idBtq=${btqToFetch}&startDate=${session.date_ouverture}`
      const res = await fetch(url)
      const data = await res.json()

      if (data.success) {
        setSalesData(data)
      }
    } catch (err) {
      console.error('Erreur ventes cloud:', err)
    } finally {
      setSalesLoading(false)
    }
  }, [session, analysisBtqId])

  useEffect(() => {
    fetchCloudSales()
  }, [fetchCloudSales])

  // 4. Fonction de clôture de session
  const handleCloseSession = async () => {
    if (!session?._id) return

    setIsClosing(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/close-session/${session._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          observation,
          recap // On envoie le récapitulatif local (BS/BR) pour archive
        })
      })

      if (res.ok) {
        setOpenModal(false)
        if (onCloseSession) onCloseSession() // Notifier le parent SessionPage
      } else {
        const error = await res.json()

        alert(error.message || 'Erreur lors de la clôture')
      }
    } catch (err) {
      console.error('Erreur lors de la clôture:', err)
    } finally {
      setIsClosing(false)
    }
  }

  const formatMoney = val => parseFloat(val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'
  const totalCloudSales = salesData.refSums.reduce((acc, curr) => acc + curr.COL_TOTAL_SUM, 0)

  if (!session) {
    return (
      <Box sx={{ mt: 4 }}>
        <Card sx={{ mb: 6 }}>
          <CardHeader title='Sélecteur de Point de Vente' />
          <Divider />
          <CardContent>
            <FormControl fullWidth size='small'>
              <InputLabel>Dépôt</InputLabel>
              <Select value={selectedBtqId} label='Dépôt' onChange={handleBtqChange}>
                {boutiques.map(btq => (
                  <MenuItem key={btq.idBtq} value={btq.idBtq}>
                    {btq.nom} ({btq.nom_agence})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
        </Card>
        <Alert severity='warning' variant='tonal'>
          Aucune session ouverte pour ce dépôt.
        </Alert>
      </Box>
    )
  }

  return (
    <Grid container spacing={6}>
      {/* --- BANDEAU SÉLECTION BOUTIQUE GLOBALE --- */}
      <Grid item xs={12}>
        <Card sx={{ border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
          <CardContent sx={{ py: '12px !important' }}>
            <Grid container alignItems='center' spacing={4}>
              <Grid item xs={12} md={6}>
                <Box display='flex' alignItems='center' gap={3}>
                  <MapPin size={22} color='#7367f0' />
                  <Typography variant='h6' fontWeight='700'>
                    Session Boutique : {session.idBtq}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size='small'>
                  <Select value={selectedBtqId} onChange={handleBtqChange} sx={{ bgcolor: 'action.hover' }}>
                    {boutiques.map(btq => (
                      <MenuItem key={btq.idBtq} value={btq.idBtq}>
                        {btq.nom} ({btq.nom_agence})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* --- KPI CARDS (BS / CLOUD / NET) --- */}
      <Grid item xs={12} md={4}>
        <Card sx={{ borderLeft: '4px solid #28c76f', height: '100%' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar
              variant='rounded'
              sx={{ bgcolor: 'success.lightOpacity', color: 'success.main', width: 48, height: 48 }}
            >
              <TrendingUp size={24} />
            </Avatar>
            <Box>
              <Typography variant='caption' color='text.secondary' fontWeight='800'>
                FLUX SORTIES (BS)
              </Typography>
              <Typography variant='h5' fontWeight='700'>
                {formatMoney(recap?.totalSortie)}
              </Typography>
              <Typography variant='caption' color='text.secondary'>
                {recap?.qteSortie || 0} articles
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ borderLeft: '4px solid #ff9f43', height: '100%' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar
              variant='rounded'
              sx={{ bgcolor: 'warning.lightOpacity', color: 'warning.main', width: 48, height: 48 }}
            >
              <ShoppingBag size={24} />
            </Avatar>
            <Box>
              <Typography variant='caption' color='text.secondary' fontWeight='800'>
                VENTES CLOUD (TIRBIHA)
              </Typography>
              <Typography variant='h5' fontWeight='700' color='warning.main'>
                {salesLoading ? <CircularProgress size={20} /> : formatMoney(totalCloudSales)}
              </Typography>
              <Typography variant='caption' color='text.secondary'>
                {salesData.rawCount} tickets trouvés
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ bgcolor: 'primary.main', color: 'common.white', height: '100%' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar variant='rounded' sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', width: 48, height: 48 }}>
              <Scale size={24} />
            </Avatar>
            <Box>
              <Typography variant='caption' sx={{ opacity: 0.8 }} fontWeight='800'>
                SOLDE LOGISTIQUE
              </Typography>
              <Typography variant='h5' fontWeight='700' sx={{ color: 'white' }}>
                {formatMoney(recap?.netTTC)}
              </Typography>
              <Typography variant='caption' sx={{ opacity: 0.8 }}>
                Impact BS - BR
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* --- TABLEAU DES VENTES AVEC SÉLECTEUR DE DÉPÔT CIBLE --- */}
      <Grid item xs={12} md={8}>
        <Card sx={{ height: '100%' }}>
          <CardHeader
            title='Ventes Cloud par Article'
            avatar={
              <Avatar sx={{ bgcolor: 'info.lightOpacity', color: 'info.main' }}>
                <ShoppingBag size={20} />
              </Avatar>
            }
            action={
              <Box display='flex' alignItems='center' gap={3}>
                {/* SÉLECTEUR POUR CHANGER LE DEPOT DE L'ANALYSE CLOUD */}
                <FormControl size='small' sx={{ minWidth: 150 }}>
                  <Select
                    value={analysisBtqId}
                    onChange={e => setAnalysisBtqId(e.target.value)}
                    sx={{ fontSize: '0.75rem', height: '32px' }}
                  >
                    {boutiques.map(b => (
                      <MenuItem key={b.idBtq} value={b.idBtq} sx={{ fontSize: '0.75rem' }}>
                        {b.nom}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <IconButton onClick={fetchCloudSales} disabled={salesLoading}>
                  <RefreshCw size={20} className={salesLoading ? 'animate-spin' : ''} />
                </IconButton>
              </Box>
            }
          />
          <Divider />
          <TableContainer component={Box} sx={{ maxHeight: 440 }}>
            <Table stickyHeader size='small'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>ARTICLE</TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    QTÉ
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    TOTAL TTC
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {salesLoading ? (
                  <TableRow>
                    <TableCell colSpan={3} align='center' sx={{ py: 10 }}>
                      <CircularProgress size={30} />
                    </TableCell>
                  </TableRow>
                ) : salesData.refSums.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} align='center' sx={{ py: 10 }}>
                      Aucune vente cloud trouvée pour {analysisBtqId}
                    </TableCell>
                  </TableRow>
                ) : (
                  salesData.refSums.map((row, index) => (
                    <TableRow key={index} hover>
                      <TableCell>
                        <Typography variant='body2' fontWeight='600'>
                          {row.COL_DESIGNATION}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          {row.COL_REF}
                        </Typography>
                      </TableCell>
                      <TableCell align='center'>
                        <Chip label={row.COL_QTE_SUM} size='small' variant='tonal' color='info' />
                      </TableCell>
                      <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                        {formatMoney(row.COL_TOTAL_SUM)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Grid>

      {/* --- RÉSUMÉ PAR FAMILLE & INFOS SESSION --- */}
      <Grid item xs={12} md={4}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card>
              <CardHeader
                title='Par Famille'
                avatar={
                  <Avatar sx={{ bgcolor: 'secondary.lightOpacity', color: 'secondary.main' }}>
                    <Layers size={20} />
                  </Avatar>
                }
              />
              <Divider />
              <CardContent sx={{ p: 0 }}>
                <List disablePadding>
                  {salesData.famSums.map((fam, i) => (
                    <ListItem key={i} divider={i < salesData.famSums.length - 1}>
                      <ListItemText primary={fam.COL_FAMILLE} secondary={`${fam.COL_QTE_SUM} vendus`} />
                      <Typography variant='body2' fontWeight='bold'>
                        {formatMoney(fam.COL_TOTAL_SUM)}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card variant='outlined' sx={{ borderColor: 'divider' }}>
              <CardContent>
                <Typography variant='overline' color='text.secondary' fontWeight='800'>
                  DÉTAILS SESSION
                </Typography>
                <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box display='flex' justifyContent='space-between'>
                    <Typography variant='caption' display='flex' alignItems='center' gap={1}>
                      <Hash size={14} /> N°
                    </Typography>
                    <Typography variant='caption' fontWeight='bold'>
                      {session.numero}
                    </Typography>
                  </Box>
                  <Box display='flex' justifyContent='space-between'>
                    <Typography variant='caption' display='flex' alignItems='center' gap={1}>
                      <Calendar size={14} /> Début
                    </Typography>
                    <Typography variant='caption' fontWeight='bold'>
                      {new Date(session.date_ouverture).toLocaleTimeString()}
                    </Typography>
                  </Box>
                  <Box display='flex' justifyContent='space-between'>
                    <Typography variant='caption' display='flex' alignItems='center' gap={1}>
                      <UserCheck size={14} /> Agent
                    </Typography>
                    <Typography variant='caption' fontWeight='bold'>
                      {session.caissier}
                    </Typography>
                  </Box>
                </Box>

                {session.status === 'Ouverte' ? (
                  <Button
                    fullWidth
                    variant='contained'
                    color='error'
                    startIcon={<Lock size={16} />}
                    sx={{ mt: 4 }}
                    onClick={() => setOpenModal(true)}
                  >
                    Clôturer la Session
                  </Button>
                ) : (
                  <Chip
                    label='SESSION CLÔTURÉE'
                    color='error'
                    variant='tonal'
                    sx={{ width: '100%', mt: 4, fontWeight: 'bold' }}
                  />
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>

      {/* --- MODAL DE CLÔTURE (FONCTIONNEL) --- */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth='sm' fullWidth>
        <DialogTitle sx={{ color: 'error.main', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Lock size={24} /> Confirmation de Clôture
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant='body2' sx={{ mb: 4 }}>
            Confirmez-vous la fermeture définitive de la session <strong>{session.numero}</strong> pour le dépôt{' '}
            {session.idBtq} ?
          </Typography>
          <TextField
            fullWidth
            label='Observation finale (facultatif)'
            multiline
            rows={3}
            value={observation}
            onChange={e => setObservation(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ p: 4 }}>
          <Button onClick={() => setOpenModal(false)} color='secondary'>
            Annuler
          </Button>
          <Button
            onClick={handleCloseSession}
            variant='contained'
            color='error'
            disabled={isClosing}
            startIcon={isClosing ? <CircularProgress size={16} color='inherit' /> : <CheckCircle size={18} />}
          >
            {isClosing ? 'Clôture...' : 'Confirmer la Clôture'}
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default SessionOverview
