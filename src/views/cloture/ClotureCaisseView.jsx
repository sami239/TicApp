'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

import { useParams } from 'next/navigation'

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
  Typography,
  Box,
  Chip,
  Button,
  CircularProgress,
  Avatar,
  Tabs,
  Tab,
  TextField
} from '@mui/material'
import { Wallet, Banknote, History, CheckCircle, Search, FileText, TrendingUp } from 'lucide-react'

import ClotureCaisseDialog from './ClotureCaisseDialog'
import BulkClotureDialog from './BulkClotureDialog'
import FinancialJournalTab from './FinancialJournalTab'

const ClotureCaisseView = () => {
  useParams()

  const [activeTab, setActiveTab] = useState(0)
  const [list, setList] = useState([]) // Règlements
  const [ventes, setVentes] = useState([]) // Ventes liées
  const [loading, setLoading] = useState(true)
  const [idGlobal, setIdGlobal] = useState(null)

  // Initialisation des dates (Aujourd'hui)
  const today = new Date().toISOString().split('T')[0]
  const [dateDebut, setDateDebut] = useState(today)
  const [dateFin, setDateFin] = useState(today)

  // Modales
  const [clotureModal, setClotureModal] = useState({ open: false, data: null })
  const [bulkModalOpen, setBulkModalOpen] = useState(false)

  // 1. Récupération des données depuis la nouvelle route combinée
  const fetchLocalData = useCallback(async () => {
    const stored = JSON.parse(localStorage.getItem('tic_user_data') || '{}')
    const globalId = stored.sync_info?.session_id

    setIdGlobal(globalId)
    if (!globalId) return

    setLoading(true)

    try {
      // Construction de l'URL avec les paramètres de date
      const params = new URLSearchParams({
        startDate: dateDebut,
        endDate: dateFin
      })

      const res = await fetch(`http://localhost:5000/api/session/cloture-data/${globalId}?${params.toString()}`)
      const json = await res.json()

      if (json.success) {
        setList(json.data.reglements || [])
        setVentes(json.data.ventes || [])
      }
    } catch (e) {
      console.error('Erreur lors du chargement des données:', e)
    } finally {
      setLoading(false)
    }
  }, [dateDebut, dateFin])

  useEffect(() => {
    fetchLocalData()
  }, [fetchLocalData])

  // 2. Calcul des statistiques sur les règlements non clôturés
  const stats = useMemo(() => {
    const pending = list.filter(i => !i.cloture)
    const totalPending = pending.reduce((sum, i) => sum + (i.montant || 0), 0)

    const espece = pending
      .filter(r => (r.type || r.r_type_reg) === 'ESPECE')
      .reduce((sum, r) => sum + (r.montant || 0), 0)

    const cheque = pending
      .filter(r => (r.type || r.r_type_reg) === 'CHEQUE')
      .reduce((sum, r) => sum + (r.montant || 0), 0)

    return {
      totalPending,
      countPending: pending.length,
      espece,
      cheque,
      totalVentes: ventes.reduce((sum, v) => sum + (v.total_ttc || 0), 0)
    }
  }, [list, ventes])

  const formatMoney = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'

  if (loading && list.length === 0)
    return (
      <Box display='flex' justifyContent='center' p={20}>
        <CircularProgress />
      </Box>
    )

  return (
    <Box sx={{ p: 6 }}>
      <Typography variant='h4' sx={{ mb: 6, fontWeight: 700 }}>
        Gestion de Caisse Agence
      </Typography>

      {/* --- SECTION FILTRES --- */}
      <Card sx={{ mb: 6, p: 4 }}>
        <Grid container spacing={4} alignItems='center'>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label='Période du'
              type='date'
              size='small'
              value={dateDebut}
              onChange={e => setDateDebut(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label='au'
              type='date'
              size='small'
              value={dateFin}
              onChange={e => setDateFin(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button
              variant='contained'
              startIcon={<Search size={18} />}
              onClick={fetchLocalData}
              fullWidth
              disabled={loading}
            >
              {loading ? 'Chargement...' : 'Actualiser la caisse'}
            </Button>
          </Grid>
        </Grid>
      </Card>

      <Tabs
        value={activeTab}
        onChange={(e, v) => setActiveTab(v)}
        sx={{ mb: 6, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab icon={<Wallet size={18} />} label='Clôture & Règlements' iconPosition='start' />
        <Tab icon={<History size={18} />} label='Journal des Transactions' iconPosition='start' />
      </Tabs>

      {activeTab === 0 ? (
        <Grid container spacing={6}>
          {/* --- KPI CARDS --- */}
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Avatar variant='rounded' sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
                  <Banknote size={30} color='white' />
                </Avatar>
                <Box>
                  <Typography variant='h4' color='inherit' fontWeight='800'>
                    {formatMoney(stats.totalPending)}
                  </Typography>
                  <Typography variant='body2' color='inherit' sx={{ opacity: 0.8 }}>
                    Espèces & Chèques à clôturer
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ borderLeft: '4px solid #28c76f' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Avatar variant='rounded' sx={{ bgcolor: 'success.lightOpacity', color: 'success.main' }}>
                  <TrendingUp size={24} />
                </Avatar>
                <Box>
                  <Typography variant='h5' fontWeight='700'>
                    {formatMoney(stats.totalVentes)}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Chiffre d&apos;Affaire (Période)
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* --- TABLEAU DES RÈGLEMENTS --- */}
          <Grid item xs={12}>
            <Card>
              <CardHeader
                title='Flux de Caisse (Règlements)'
                subheader={`Règlements encaissés sur la période`}
                action={
                  <Button
                    variant='contained'
                    color='success'
                    startIcon={<CheckCircle size={18} />}
                    disabled={stats.countPending === 0}
                    onClick={() => setBulkModalOpen(true)}
                  >
                    Clôturer la sélection ({stats.countPending})
                  </Button>
                }
              />
              <TableContainer>
                <Table size='small'>
                  <TableHead sx={{ bgcolor: 'action.hover' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>CLIENT / DOC</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>MODE</TableCell>
                      <TableCell align='right' sx={{ fontWeight: 700 }}>
                        MONTANT
                      </TableCell>
                      <TableCell align='center' sx={{ fontWeight: 700 }}>
                        STATUT
                      </TableCell>
                      <TableCell align='center' sx={{ fontWeight: 700 }}>
                        ACTION
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {list.map(reg => (
                      <TableRow key={reg._id} hover>
                        <TableCell>
                          <Typography variant='body2' fontWeight='600'>
                            {reg.nom_clt || reg.nom}
                          </Typography>
                          <Typography variant='caption' color='primary'>
                            Doc: #{reg.id_doc}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={reg.type || reg.r_type_reg} size='small' variant='tonal' color='info' />
                        </TableCell>
                        <TableCell align='right' sx={{ fontWeight: 700 }}>
                          {formatMoney(reg.montant)}
                        </TableCell>
                        <TableCell align='center'>
                          <Chip
                            label={reg.cloture ? 'Clôturé' : 'En attente'}
                            color={reg.cloture ? 'success' : 'warning'}
                            size='small'
                            variant='tonal'
                          />
                        </TableCell>
                        <TableCell align='center'>
                          {!reg.cloture && (
                            <Button size='small' onClick={() => setClotureModal({ open: true, data: reg })}>
                              Détail
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>

          {/* --- TABLEAU DES DOCUMENTS (VENTES) --- */}
          <Grid item xs={12}>
            <Card>
              <CardHeader
                title='Justificatifs de Ventes'
                subheader='Ventes liées aux règlements ci-dessus'
                avatar={
                  <Avatar sx={{ bgcolor: 'info.main' }}>
                    <FileText size={20} />
                  </Avatar>
                }
              />
              <TableContainer>
                <Table size='small'>
                  <TableHead sx={{ bgcolor: 'action.hover' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>N° DOC</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>CLIENT</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>CAISSIER</TableCell>
                      <TableCell align='right' sx={{ fontWeight: 700 }}>
                        TOTAL TTC
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {ventes.map(v => (
                      <TableRow key={v._id} hover>
                        <TableCell sx={{ fontWeight: 600 }}>#{v.id_doc}</TableCell>
                        <TableCell>{v.client}</TableCell>
                        <TableCell>{v.idutilisateur}</TableCell>
                        <TableCell align='right' sx={{ fontWeight: 700 }}>
                          {formatMoney(v.total_ttc)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>
        </Grid>
      ) : (
        <FinancialJournalTab idGlobal={idGlobal} />
      )}

      {/* MODALES */}
      <ClotureCaisseDialog
        open={clotureModal.open}
        tirbihaId={clotureModal.data?.tirbihaId}
        onClose={() => setClotureModal({ open: false, data: null })}
        onRefresh={fetchLocalData}
      />
      <BulkClotureDialog
        open={bulkModalOpen}
        onClose={() => setBulkModalOpen(false)}
        pendingItems={list.filter(i => !i.cloture)}
        idGlobal={idGlobal}
        onRefresh={fetchLocalData}
      />
    </Box>
  )
}

export default ClotureCaisseView
