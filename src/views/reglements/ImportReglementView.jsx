'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

import { useRouter, useParams } from 'next/navigation'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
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
  Button,
  TextField,
  CircularProgress,
  Alert,
  MenuItem,
  ListSubheader,
  IconButton,
  Tooltip,
  Avatar
} from '@mui/material'
import {
  RefreshCw,
  DownloadCloud,
  CheckCircle,
  AlertTriangle,
  Eye,
  TrendingUp,
  FileCheck,
  FileClock
} from 'lucide-react'

// --- Composant Carte Statistique ---
const StatCard = ({ title, value, icon: Icon, color }) => (
  <Card sx={{ height: '100%', boxShadow: '0 4px 18px 0 rgba(0,0,0,0.05)' }}>
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <Avatar
        variant='rounded'
        sx={{ bgcolor: `${color}.lightOpacity`, color: `${color}.main`, width: 48, height: 48 }}
      >
        <Icon size={26} />
      </Avatar>
      <Box>
        <Typography variant='h5' sx={{ fontWeight: 700 }}>
          {value}
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          {title}
        </Typography>
      </Box>
    </CardContent>
  </Card>
)

const ImportReglementView = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const [error, setError] = useState(null)
  const [agencesStructure, setAgencesStructure] = useState([])
  const [selectedDepot, setSelectedDepot] = useState('')

  const [dates, setDates] = useState({
    dt1: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    dt2: new Date().toISOString().split('T')[0]
  })

  // --- Initialisation ---
  useEffect(() => {
    const stored = localStorage.getItem('tic_user_data')

    if (stored) {
      try {
        const userData = JSON.parse(stored)
        const filteredAgencies = (userData.agences || []).filter(ag => ag.id_agence !== '0')

        setAgencesStructure(filteredAgencies)
        const activeBtq = localStorage.getItem('selected_idBtq') || userData.user_info?.selected_idBtq

        if (activeBtq) setSelectedDepot(activeBtq)
      } catch (e) {
        console.error('Erreur Storage', e)
      }
    }
  }, [])

  // --- Fetch Data ---
  const fetchPreview = useCallback(async () => {
    if (!selectedDepot) return
    setLoading(true)
    setError(null)

    try {
      const url = `http://localhost:5000/api/session/preview-external-reglements?idBtq=${selectedDepot}&dt1=${dates.dt1}&dt2=${dates.dt2}`
      const res = await fetch(url)
      const json = await res.json()

      if (json.success) setList(json.data)
      else setError(json.message)
    } catch (err) {
      setError('Erreur de connexion serveur.')
    } finally {
      setLoading(false)
    }
  }, [dates, selectedDepot])

  useEffect(() => {
    fetchPreview()
  }, [fetchPreview])

  // --- Import ---
  const handleBulkImport = async () => {
    const toImport = list.filter(item => !item.alreadyInLocal)

    if (toImport.length === 0) return
    setIsSyncing(true)
    const stored = JSON.parse(localStorage.getItem('tic_user_data') || '{}')

    try {
      const res = await fetch(`http://localhost:5000/api/session/sync-import-reglements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: toImport,
          id_btq_agance: stored.user_info?.selected_idBtq,
          idsession_agance: stored.sync_info?.session_id
        })
      })

      if (res.ok) fetchPreview()
    } catch (err) {
      console.error(err)
    } finally {
      setIsSyncing(false)
    }
  }

  // --- Calculs Stats ---
  const formatMoney = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'

  const stats = useMemo(() => {
    const total = list.reduce((sum, item) => sum + (item.montant || item.r_montant || 0), 0)
    const synced = list.filter(i => i.alreadyInLocal).length
    const pending = list.filter(i => !i.alreadyInLocal).length

    return { total, synced, pending }
  }, [list])

  return (
    <Grid container spacing={6}>
      {/* --- CARTES STATISTIQUES --- */}
      <Grid item xs={12} md={4}>
        <StatCard title='Total Règlements' value={formatMoney(stats.total)} icon={TrendingUp} color='primary' />
      </Grid>
      <Grid item xs={12} md={4}>
        <StatCard title='Déjà Synchronisés' value={stats.synced} icon={FileCheck} color='success' />
      </Grid>
      <Grid item xs={12} md={4}>
        <StatCard title='À Importer' value={stats.pending} icon={FileClock} color='warning' />
      </Grid>

      {/* --- TABLEAU --- */}
      <Grid item xs={12}>
        <Card>
          <CardHeader
            title='Synchronisation des Règlements'
            action={
              <Box display='flex' gap={3} flexWrap='wrap'>
                <TextField
                  select
                  size='small'
                  label='Dépôt / Camion'
                  value={selectedDepot}
                  onChange={e => setSelectedDepot(e.target.value)}
                  sx={{ minWidth: 220 }}
                >
                  {agencesStructure.map(agence => [
                    <ListSubheader key={`h-${agence.id_agence}`} sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      🏢 {agence.nom_agence}
                    </ListSubheader>,
                    agence.principale && (
                      <MenuItem key={`m-${agence.principale.idBtq}`} value={agence.principale.idBtq} sx={{ pl: 4 }}>
                        Magasin
                      </MenuItem>
                    ),
                    ...(agence.depots || []).map(d => (
                      <MenuItem key={d.idBtq} value={d.idBtq} sx={{ pl: 6 }}>
                        🚚 {d.nom}
                      </MenuItem>
                    ))
                  ])}
                </TextField>
                <TextField
                  type='date'
                  size='small'
                  value={dates.dt1}
                  onChange={e => setDates({ ...dates, dt1: e.target.value })}
                />
                <TextField
                  type='date'
                  size='small'
                  value={dates.dt2}
                  onChange={e => setDates({ ...dates, dt2: e.target.value })}
                />
                <Button variant='tonal' color='secondary' onClick={fetchPreview} disabled={loading}>
                  <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                </Button>
              </Box>
            }
          />
          <CardContent>
            {error && (
              <Alert severity='error' sx={{ mb: 4 }} variant='tonal'>
                {error}
              </Alert>
            )}

            <TableContainer component={Paper} variant='outlined' sx={{ borderRadius: '12px' }}>
              <Table size='small'>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>DATE / HEURE</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>CLIENT</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>ID DOC</TableCell> {/* ✅ Colonne ID Doc */}
                    <TableCell sx={{ fontWeight: 700 }}>MODE</TableCell>
                    <TableCell align='right' sx={{ fontWeight: 700 }}>
                      MONTANT
                    </TableCell>
                    <TableCell align='center' sx={{ fontWeight: 700 }}>
                      STATUT
                    </TableCell>
                    <TableCell align='center'>ACTIONS</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={7} align='center' sx={{ py: 10 }}>
                        <CircularProgress />
                      </TableCell>
                    </TableRow>
                  ) : list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} align='center' sx={{ py: 10 }}>
                        Aucune donnée.
                      </TableCell>
                    </TableRow>
                  ) : (
                    list.map((reg, i) => (
                      <TableRow key={i} hover>
                        <TableCell>
                          <Typography variant='body2' fontWeight='600'>
                            {new Date(reg.date).toLocaleDateString()}
                          </Typography>
                          <Typography variant='caption'>{reg.heure}</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant='body2'>{reg.nom_clt || reg.nom}</Typography>
                        </TableCell>

                        {/* ✅ Affichage ID Document */}
                        <TableCell>
                          <Chip
                            label={reg.id_doc || reg.iddoc}
                            size='small'
                            variant='outlined'
                            sx={{ fontFamily: 'monospace' }}
                          />
                        </TableCell>

                        <TableCell>
                          <Chip label={reg.type} size='small' variant='tonal' color='info' />
                        </TableCell>
                        <TableCell align='right' sx={{ fontWeight: 700 }}>
                          {formatMoney(reg.montant)}
                        </TableCell>
                        <TableCell align='center'>
                          {reg.alreadyInLocal ? (
                            <Chip
                              icon={<CheckCircle size={14} />}
                              label='Sync'
                              color='success'
                              size='small'
                              variant='tonal'
                            />
                          ) : (
                            <Chip
                              icon={<AlertTriangle size={14} />}
                              label='Attente'
                              color='warning'
                              size='small'
                              variant='tonal'
                            />
                          )}
                        </TableCell>
                        <TableCell align='center'>
                          <Tooltip title='Détails'>
                            <IconButton
                              size='small'
                              color='primary'
                              onClick={() => {
                                const idToView = reg.tirbihaId || reg._id

                                router.push(`/${locale}/dashboards/import-reglements/${idToView}`)
                              }}
                            >
                              <Eye size={18} />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))
                  )}

                  {/* ✅ LIGNE DE TOTAL GÉNÉRAL */}
                  {!loading && list.length > 0 && (
                    <TableRow sx={{ bgcolor: 'action.hover' }}>
                      <TableCell colSpan={4} align='right' sx={{ fontWeight: 800, fontSize: '1rem' }}>
                        TOTAL GÉNÉRAL :
                      </TableCell>
                      <TableCell align='right' sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'primary.main' }}>
                        {formatMoney(stats.total)}
                      </TableCell>
                      <TableCell colSpan={2} />
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ mt: 6, display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant='contained'
                color='primary'
                startIcon={isSyncing ? <CircularProgress size={20} color='inherit' /> : <DownloadCloud size={20} />}
                disabled={isSyncing || stats.pending === 0}
                onClick={handleBulkImport}
              >
                Importer ({stats.pending}) Règlements
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default ImportReglementView
