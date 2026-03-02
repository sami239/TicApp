'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Divider,
  Box,
  CircularProgress,
  Autocomplete,
  Snackbar,
  Alert,
  CardHeader,
  ListSubheader
} from '@mui/material'
import { Save, Trash2, RefreshCcw, Home, Truck } from 'lucide-react'

const BonSortieCreate = ({ editModeData, onSuccess, overrideType, fixedSession, sessionId, urlType }) => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [sessionData, setSessionData] = useState(fixedSession)

  // --- ÉTATS DE DONNÉES ---
  const [transporters, setTransporters] = useState([])
  const [vehicles, setVehicles] = useState([])
  const [importedArticles, setImportedArticles] = useState([])
  const [agencesStructure, setAgencesStructure] = useState([])
  const [principalBtqId, setPrincipalBtqId] = useState('')

  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const [form, setForm] = useState({
    type: overrideType || urlType || 'Bon de Sortie',
    transporter: '',
    vehicle: '',
    depotSource: '',
    depotDestination: '',
    observation: '',
    items: []
  })

  // 1. Initialisation des données de base
  // 1. Initialisation des données de base
  useEffect(() => {
    setMounted(true)
    const storedAgences = localStorage.getItem('tic_agences_data')
    const storedUserData = localStorage.getItem('tic_user_data')
    const activeBtq = fixedSession?.idBtq || localStorage.getItem('selected_idBtq')?.trim() || ''

    if (storedAgences && storedUserData) {
      const agences = JSON.parse(storedAgences)

      setAgencesStructure(agences)

      const myAgance = agences.find(
        ag =>
          (ag.principale && ag.principale.idBtq === activeBtq) ||
          (ag.depots && ag.depots.some(d => d.idBtq === activeBtq))
      )

      const pId = myAgance?.principale?.idBtq || activeBtq

      setPrincipalBtqId(pId)

      if (sessionId && !fixedSession) {
        loadSessionData(sessionId, pId)
      } else if (editModeData) {
        setForm(editModeData)
      } else {
        // --- LOGIQUE DE CRÉATION : AJOUT DU PRÉ-REMPLISSAGE ---
        const type = overrideType || urlType || 'Bon de Sortie'
        const isBR = type === 'Bon de Retour' || type === 'Bon de Retour Inventaire'

        setForm(prev => ({
          ...prev,
          type: type,
          depotSource: isBR ? activeBtq : pId,
          depotDestination: isBR ? pId : activeBtq,

          // AUTO-SÉLECTION : On utilise les données de fixedSession
          transporter: fixedSession?.vendeur?.nom || '',
          vehicle: fixedSession?.vehicle?.plate || ''
        }))
      }

      loadReferencesAndCatalog(pId)
    }
  }, [editModeData, fixedSession, overrideType, sessionId, urlType])

  // 2. Chargement des références globales (Vendeurs/Véhicules) + Catalogue
  const loadReferencesAndCatalog = async principalId => {
    setLoading(true)

    try {
      const cloudSessId = localStorage.getItem('active_session_id')

      // A. On récupère TOUS les vendeurs et véhicules (SANS FILTRE IDBTQ)
      // On utilise les routes de références générales pour qu'ils apparaissent toujours
      const [resV, resVeh] = await Promise.all([
        fetch(`http://localhost:5000/api/references/vendeurs`),
        fetch(`http://localhost:5000/api/references/vehicles`)
      ])

      const dataV = await resV.json()
      const dataVeh = await resVeh.json()

      setTransporters(Array.isArray(dataV) ? dataV : [])
      setVehicles(Array.isArray(dataVeh) ? dataVeh : [])

      // B. On charge le catalogue de l'agence principale
      const resArt = await fetch(
        `http://localhost:5000/api/bonsortie/init-bs/${principalId}?cloudSessionId=${cloudSessId}`
      )

      const dataArt = await resArt.json()

      setImportedArticles(dataArt.articles || [])
    } catch (err) {
      console.error('Erreur chargement références:', err)
      showToast('Erreur lors du chargement des listes', 'error')
    } finally {
      setLoading(false)
    }
  }

  const loadSessionData = async (sessionId, principalId) => {
    try {
      const resSession = await fetch(`http://localhost:5000/api/session/details/${sessionId}`)
      const sessionData = await resSession.json()

      if (sessionData.success && sessionData.session) {
        const sess = sessionData.session

        setSessionData(sess)

        const type = overrideType || urlType || 'Bon de Sortie'
        const isBR = type === 'Bon de Retour' || type === 'Bon de Retour Inventaire'

        setForm(prev => ({
          ...prev,
          type: type,
          depotSource: isBR ? sess.idBtq : principalId,
          depotDestination: isBR ? principalId : sess.idBtq,

          // AUTO-SÉLECTION : On utilise les données reçues de l'API
          transporter: sess.vendeur?.nom || '',
          vehicle: sess.vehicle?.plate || ''
        }))
      }
    } catch (err) {
      console.error('Erreur chargement session:', err)
    }
  }

  const showToast = (msg, sev = 'success') => setSnackbar({ open: true, message: msg, severity: sev })

  const handleItemChange = (code, field, value) => {
    const updatedValue = parseFloat(value) || 0

    setForm(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.code === code) {
          const updatedItem = { ...item, [field]: updatedValue }

          updatedItem.total = updatedItem.qte * updatedItem.pu_ttc

          return updatedItem
        }

        return item
      })
    }))
  }

  const addItem = article => {
    const existingIndex = form.items.findIndex(i => i.code === article.reference)

    if (existingIndex > -1) {
      const newItems = [...form.items]

      newItems[existingIndex].qte += 1
      newItems[existingIndex].total = newItems[existingIndex].qte * newItems[existingIndex].pu_ttc
      setForm({ ...form, items: newItems })
    } else {
      const newItem = {
        ...article,
        code: article.reference,
        qte: 1,
        pu_ttc: Number(article.prix_vente_1 || 0),
        total: Number(article.prix_vente_1 || 0)
      }

      setForm({ ...form, items: [...form.items, newItem] })
    }
  }

  const handleSave = async () => {
    const storedUserData = localStorage.getItem('tic_user_data')
    const userData = storedUserData ? JSON.parse(storedUserData) : null

    if (!userData) return showToast('Session expirée', 'error')
    if (form.items.length === 0) return showToast('Panier vide', 'warning')

    const isUpdate = !!editModeData?._id

    setIsSaving(true)
    const totalGlobal = form.items.reduce((acc, i) => acc + Number(i.total || 0), 0)

    try {
      const url = isUpdate
        ? `http://localhost:5000/api/bonsortie/update/${editModeData._id}`
        : 'http://localhost:5000/api/bonsortie/save-bs'

      const finalSessionMongoId = editModeData?.sessionId || sessionId || fixedSession?._id || sessionData?._id

      const finalIdBtq =
        editModeData?.idBtq || fixedSession?.idBtq || sessionData?.idBtq || userData.user_info.selected_idBtq

      const finalIdsessionAgance =
        editModeData?.idsession_agance ||
        fixedSession?.idsession_agance ||
        sessionData?.idsession_agance ||
        userData.sync_info.session_id

      const payload = {
        ...form,
        type: isUpdate ? form.type : overrideType || urlType || form.type,
        idBtq: finalIdBtq,
        id_user: String(userData.user.id),
        user_name: userData.user.name,
        sessionId: finalSessionMongoId,
        idsession_agance: finalIdsessionAgance,
        totalTTC: totalGlobal
      }

      const res = await fetch(url, {
        method: isUpdate ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await res.json()

      if (res.ok) {
        showToast('Enregistré avec succès !', 'success')
        if (onSuccess) setTimeout(() => onSuccess(data.doc), 500)
      } else {
        showToast(data.message || 'Erreur', 'error')
      }
    } catch (err) {
      showToast('Erreur serveur', 'error')
    } finally {
      setIsSaving(false)
    }
  }

  const renderBoutiqueMenuItems = () => {
    const items = []

    agencesStructure
      .filter(ag => ag.id_agence !== '0')
      .forEach(group => {
        items.push(
          <ListSubheader
            key={`ag-${group.id_agence}`}
            sx={{ fontWeight: 800, color: 'primary.main', bgcolor: 'action.hover' }}
          >
            {group.nom_agence.toUpperCase()}
          </ListSubheader>
        )

        if (group.principale) {
          items.push(
            <MenuItem key={group.principale.idBtq} value={group.principale.idBtq} sx={{ pl: 4 }}>
              <Home size={14} style={{ marginRight: 8 }} /> {group.principale.nom} (Magasin)
            </MenuItem>
          )
        }

        if (group.depots) {
          group.depots.forEach(dep => {
            items.push(
              <MenuItem key={dep.idBtq} value={dep.idBtq} sx={{ pl: 8 }}>
                <Truck size={14} style={{ marginRight: 8 }} /> {dep.nom} (Camion)
              </MenuItem>
            )
          })
        }
      })

    return items
  }

  if (!mounted) return null
  const isLocked = fixedSession?.status === 'Fermée' || sessionData?.status === 'Fermée'

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Alert
          severity={form.type === 'Bon de Retour' || form.type === 'Bon de Retour Inventaire' ? 'warning' : 'info'}
          icon={<RefreshCcw />}
        >
          Mode: <strong>{form.type}</strong> | Flux: {form.depotSource} ➔ {form.depotDestination}
        </Alert>
      </Grid>

      <Grid item xs={12}>
        <Card variant='outlined'>
          <CardContent>
            <Grid container spacing={4}>
              <Grid item xs={12} sm={3}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='Type'
                  value={form.type}
                  disabled
                  sx={{ '& .MuiInputBase-input.Mui-readOnly': { cursor: 'not-allowed' } }}
                >
                  <MenuItem value='Bon de Sortie'>Sortie (BS)</MenuItem>
                  <MenuItem value='Bon de Retour'>Retour (BR)</MenuItem>
                  <MenuItem value='Bon de Retour Inventaire'>Retour Inventaire (BRI)</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={4.5}>
                <TextField select fullWidth size='small' label='Source' value={form.depotSource} disabled>
                  {renderBoutiqueMenuItems()}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={4.5}>
                <TextField select fullWidth size='small' label='Destination' value={form.depotDestination} disabled>
                  {renderBoutiqueMenuItems()}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='Vendeur'
                  value={form.transporter}
                  onChange={e => setForm({ ...form, transporter: e.target.value })}
                  disabled={isLocked}
                >
                  {transporters.map(t => (
                    <MenuItem key={t._id} value={t.nom}>
                      {t.nom}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='Véhicule'
                  value={form.vehicle}
                  onChange={e => setForm({ ...form, vehicle: e.target.value })}
                  disabled={isLocked}
                >
                  {vehicles.map(v => (
                    <MenuItem key={v._id} value={v.plate}>
                      {v.plate} ({v.marque})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ height: '100%' }}>
          <CardHeader title='Catalogue' subheader={`Source: ${principalBtqId}`} />
          <Divider />
          <CardContent>
            <Autocomplete
              options={importedArticles}
              loading={loading}
              disabled={isLocked || loading}
              getOptionLabel={o => `${o.reference} - ${o.designation}`}
              onChange={(e, v) => v && addItem(v)}
              renderInput={p => <TextField {...p} label='Ajouter un article' size='small' />}
            />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={8}>
        <Card shadow='none' sx={{ border: '1px solid', borderColor: 'divider' }}>
          <TableContainer>
            <Table size='small'>
              <TableHead sx={{ bgcolor: 'action.hover' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>ARTICLE</TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    QTÉ
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    P.U TTC
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    TOTAL
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    ACTION
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {form.items.map((item, index) => (
                  <TableRow key={index} hover>
                    <TableCell>
                      {item.designation}
                      <br />
                      <Typography variant='caption'>{item.code}</Typography>
                    </TableCell>
                    <TableCell align='center'>
                      <TextField
                        type='number'
                        size='small'
                        sx={{ width: 70 }}
                        value={item.qte}
                        disabled={isLocked}
                        onChange={e => handleItemChange(item.code, 'qte', e.target.value)}
                      />
                    </TableCell>
                    <TableCell align='right'>
                      <TextField
                        type='text'
                        size='small'
                        sx={{ width: 110 }}
                        value={parseFloat(item.pu_ttc || 0).toFixed(3)}
                        disabled={isLocked}
                        onChange={e => handleItemChange(item.code, 'pu_ttc', e.target.value.replace(/[^0-9.]/g, ''))}
                        inputProps={{ style: { textAlign: 'right' } }}
                      />
                    </TableCell>
                    <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                      {parseFloat(item.total || 0).toFixed(3)}
                    </TableCell>
                    <TableCell align='center'>
                      <IconButton
                        color='error'
                        disabled={isLocked}
                        onClick={() => setForm({ ...form, items: form.items.filter(i => i.code !== item.code) })}
                      >
                        <Trash2 size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Divider />
          <Box sx={{ p: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant='h5' fontWeight={800} color='primary'>
              Total: {form.items.reduce((acc, i) => acc + (i.total || 0), 0).toFixed(3)} DT
            </Typography>
            <Button
              variant='contained'
              color={form.type.includes('Retour') ? 'warning' : 'primary'}
              startIcon={isSaving ? <CircularProgress size={20} color='inherit' /> : <Save />}
              onClick={handleSave}
              disabled={isSaving || isLocked || form.items.length === 0}
            >
              {isSaving ? 'Envoi...' : 'Enregistrer'}
            </Button>
          </Box>
        </Card>
      </Grid>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} variant='filled'>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Grid>
  )
}

export default BonSortieCreate
