'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

import { useRouter, useParams } from 'next/navigation'

import {
  Box,
  Card,
  Grid,
  Typography,
  TextField,
  Button,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  InputAdornment,
  Divider,
  CircularProgress,
  Avatar,
  Stack,
  Chip
} from '@mui/material'
import { Search, Calculator } from 'lucide-react'

const ClotureCaisseView = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  // --- ÉTATS ---
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState(1) // 0: Règlements, 1: Documents
  const [list, setList] = useState([]) // Données brutes de l'API
  const [idGlobal, setIdGlobal] = useState(null)

  // Filtres
  const [dateDebut, setDateDebut] = useState(new Date().toISOString().split('T')[0])
  const [dateFin, setDateFin] = useState(new Date().toISOString().split('T')[0])
  const [compte, setCompte] = useState('1')

  // Saisie
  const [comptagePhysique, setComptagePhysique] = useState('0.000')

  // --- 1. RÉCUPÉRATION DES DONNÉES (VOTRE LOGIQUE ORIGINALE) ---
  const fetchLocalData = useCallback(async () => {
    const stored = JSON.parse(localStorage.getItem('tic_user_data') || '{}')
    const globalId = stored.sync_info?.session_id

    setIdGlobal(globalId)

    if (!globalId) return
    setLoading(true)

    try {
      // Appel à votre API existante
      const res = await fetch(`http://localhost:5000/api/session/local-reglements/${globalId}`)
      const json = await res.json()

      // On ne garde que les règlements NON clôturés pour la clôture actuelle
      const pending = (json.data || []).filter(item => !item.cloture)

      setList(pending)
    } catch (e) {
      console.error('Erreur chargement:', e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLocalData()
  }, [fetchLocalData])

  // --- 2. LOGIQUE DE FILTRAGE ET REGROUPEMENT ---

  // Liste filtrée par les dates sélectionnées dans l'interface
  const filteredList = useMemo(() => {
    return list.filter(item => {
      const itemDate = new Date(item.date).toISOString().split('T')[0]

      return itemDate >= dateDebut && itemDate <= dateFin
    })
  }, [list, dateDebut, dateFin])

  // Regroupement par Document (pour l'onglet Documents)
  const documentsGrouped = useMemo(() => {
    const groups = {}

    filteredList.forEach(reg => {
      const key = reg.id_doc

      if (!groups[key]) {
        groups[key] = {
          id_doc: reg.id_doc,
          type: 'Vente / Commande',
          client: reg.nom_clt || reg.nom || 'Client Inconnu',
          tirbihaId: reg.tirbihaId,
          montantTotal: 0
        }
      }

      groups[key].montantTotal += reg.montant
    })

    return Object.values(groups)
  }, [filteredList])

  // --- 3. CALCULS DES STATISTIQUES (RÉCAPITULATIF) ---
  const stats = useMemo(() => {
    const espece = filteredList
      .filter(r => r.type === 'ESPECE' || r.mode_paiement === 'ESPECE')
      .reduce((sum, r) => sum + r.montant, 0)

    const cheque = filteredList
      .filter(r => r.type === 'CHEQUE' || r.mode_paiement === 'CHEQUE')
      .reduce((sum, r) => sum + r.montant, 0)

    const total = filteredList.reduce((sum, r) => sum + r.montant, 0)

    return { espece, cheque, total }
  }, [filteredList])

  // --- 4. ACTION DE CLÔTURE ---
  const handleValiderCloture = async () => {
    if (filteredList.length === 0) return
    setSubmitting(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/performe-bulk-cloture`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reglementIds: filteredList.map(r => r._id),
          idGlobal: idGlobal,
          montantReelTotal: parseFloat(comptagePhysique),
          destinationAccount: compte,
          accountName: compte === '1' ? 'Caisse Principale' : 'Banque'
        })
      })

      if (res.ok) {
        alert('Clôture réussie !')
        fetchLocalData() // Recharger la liste (elle sera vide si tout est clôturé)
        setComptagePhysique('0.000')
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading)
    return (
      <Box display='flex' justifyContent='center' p={20}>
        <CircularProgress />
      </Box>
    )

  return (
    <Box sx={{ p: 6, bgcolor: '#1a1d2d', minHeight: '100vh', color: '#fff' }}>
      {/* TITRE ET FILTRES */}
      <Box sx={{ mb: 6 }}>
        <Typography variant='h4' sx={{ fontWeight: 700, mb: 1 }}>
          Clôture de Caisse
        </Typography>
        <Typography variant='body2' sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}>
          Sélectionnez la période et le compte à clôturer
        </Typography>

        <Card sx={{ bgcolor: '#282c44', p: 4, borderRadius: 2, border: '1px solid #3b405d' }}>
          <Grid container spacing={4} alignItems='center'>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label='Date Début'
                type='date'
                value={dateDebut}
                onChange={e => setDateDebut(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={fieldStyle}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label='Date Fin'
                type='date'
                value={dateFin}
                onChange={e => setDateFin(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={fieldStyle}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                select
                label='Compte / Caisse'
                value={compte}
                onChange={e => setCompte(e.target.value)}
                SelectProps={{ native: true }}
                sx={fieldStyle}
              >
                <option value='1'>Caisse Principale</option>
                <option value='2'>Compte Bancaire</option>
              </TextField>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant='contained'
                startIcon={<Search size={18} />}
                onClick={fetchLocalData}
                sx={{ bgcolor: '#7367f0', height: '54px', fontWeight: 600 }}
              >
                Charger
              </Button>
            </Grid>
          </Grid>
        </Card>
      </Box>

      {/* CONTENU PRINCIPAL */}
      <Grid container spacing={6}>
        {/* PARTIE GAUCHE : LISTES */}
        <Grid item xs={12} md={8}>
          <Card sx={{ bgcolor: '#282c44', borderRadius: 2, border: '1px solid #3b405d' }}>
            <Tabs
              value={activeTab}
              onChange={(e, v) => setActiveTab(v)}
              sx={{
                borderBottom: '1px solid #3b405d',
                '& .MuiTab-root': { color: 'rgba(255,255,255,0.5)', textTransform: 'none', fontWeight: 600 },
                '& .Mui-selected': { color: '#7367f0 !important' }
              }}
            >
              <Tab label={`Règlements (${filteredList.length})`} />
              <Tab label={`Documents (${documentsGrouped.length})`} />
            </Tabs>

            <TableContainer sx={{ maxHeight: 500 }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow
                    sx={{
                      '& th': {
                        bgcolor: '#282c44',
                        color: 'rgba(255,255,255,0.6)',
                        borderBottom: '1px solid #3b405d',
                        fontWeight: 700
                      }
                    }}
                  >
                    {activeTab === 0 ? (
                      <>
                        <TableCell>MODE</TableCell>
                        <TableCell>CLIENT</TableCell>
                        <TableCell>DATE</TableCell>
                        <TableCell align='right'>MONTANT</TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell>DOCUMENT</TableCell>
                        <TableCell>CLIENT</TableCell>
                        <TableCell>TRANSACTION LIÉE</TableCell>
                        <TableCell align='right'>MONTANT DOC</TableCell>
                      </>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(activeTab === 0 ? filteredList : documentsGrouped).map((row, index) => (
                    <TableRow
                      key={index}
                      hover
                      sx={{ '& td': { color: '#fff', borderBottom: '1px solid #3b405d', py: 2 } }}
                    >
                      {activeTab === 0 ? (
                        <>
                          <TableCell>
                            <Chip label={row.type} size='small' sx={{ bgcolor: '#3b405d', color: '#fff' }} />
                          </TableCell>
                          <TableCell>{row.nom_clt || row.nom}</TableCell>
                          <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                          <TableCell align='right' sx={{ fontWeight: 700 }}>
                            {row.montant.toFixed(3)} DT
                          </TableCell>
                        </>
                      ) : (
                        <>
                          <TableCell>{row.type}</TableCell>
                          <TableCell>{row.client}</TableCell>
                          <TableCell sx={{ color: '#7367f0' }}>{row.tirbihaId}</TableCell>
                          <TableCell align='right' sx={{ fontWeight: 700 }}>
                            {row.montantTotal.toFixed(3)} DT
                          </TableCell>
                        </>
                      )}
                    </TableRow>
                  ))}
                  {filteredList.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} align='center' sx={{ py: 10, color: 'rgba(255,255,255,0.3)' }}>
                        Aucune donnée à clôturer pour cette période.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* PARTIE DROITE : RÉCAPITULATIF */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{ bgcolor: '#282c44', p: 4, borderRadius: 2, border: '1px solid #3b405d', position: 'sticky', top: 20 }}
          >
            <Box display='flex' alignItems='center' gap={3} mb={4}>
              <Avatar sx={{ bgcolor: '#7367f0', width: 48, height: 48 }}>
                <Calculator size={24} />
              </Avatar>
              <Box>
                <Typography variant='h6' sx={{ fontWeight: 700 }}>
                  Récapitulatif
                </Typography>
                <Typography variant='caption' sx={{ color: 'rgba(255,255,255,0.5)' }}>
                  Validation de la caisse agence
                </Typography>
              </Box>
            </Box>

            <Stack spacing={3} sx={{ mb: 5 }}>
              <Box display='flex' justifyContent='space-between'>
                <Typography sx={{ color: 'rgba(255,255,255,0.7)' }}>Total Espèce (Système)</Typography>
                <Typography sx={{ color: '#28c76f', fontWeight: 700 }}>{stats.espece.toFixed(3)} DT</Typography>
              </Box>
              <Box display='flex' justifyContent='space-between'>
                <Typography sx={{ color: 'rgba(255,255,255,0.7)' }}>Total Chèque</Typography>
                <Typography sx={{ fontWeight: 700 }}>{stats.cheque.toFixed(3)} DT</Typography>
              </Box>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', borderStyle: 'dashed' }} />
              <Box display='flex' justifyContent='space-between' alignItems='center'>
                <Typography variant='h6' sx={{ fontWeight: 800 }}>
                  TOTAL THÉORIQUE
                </Typography>
                <Typography variant='h6' sx={{ fontWeight: 800, color: '#7367f0' }}>
                  {stats.total.toFixed(3)} DT
                </Typography>
              </Box>
            </Stack>

            <Box sx={{ bgcolor: 'rgba(0,0,0,0.2)', p: 3, borderRadius: 2, mb: 4 }}>
              <Typography
                variant='caption'
                sx={{
                  color: 'rgba(255,255,255,0.4)',
                  fontWeight: 700,
                  mb: 1,
                  display: 'block',
                  textTransform: 'uppercase'
                }}
              >
                Comptage Physique (Espèce)
              </Typography>
              <TextField
                fullWidth
                variant='outlined'
                value={comptagePhysique}
                onChange={e => setComptagePhysique(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end' sx={{ '& p': { color: 'rgba(255,255,255,0.3)' } }}>
                      TND
                    </InputAdornment>
                  )
                }}
                sx={inputComptageStyle}
              />
            </Box>

            <Button
              fullWidth
              variant='contained'
              disabled={submitting || filteredList.length === 0}
              onClick={handleValiderCloture}
              sx={{
                bgcolor: '#4a47a3',
                height: '56px',
                borderRadius: '10px',
                fontWeight: 700,
                textTransform: 'none',
                fontSize: '1rem',
                '&:hover': { bgcolor: '#7367f0' }
              }}
            >
              {submitting ? <CircularProgress size={24} color='inherit' /> : 'Valider la Clôture'}
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

// --- STYLES ---
const fieldStyle = {
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    '& fieldset': { borderColor: '#3b405d' },
    '&:hover fieldset': { borderColor: '#7367f0' }
  },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' }
}

const inputComptageStyle = {
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    fontSize: '1.4rem',
    fontWeight: 800,
    '& fieldset': { borderColor: '#3b405d' }
  }
}

export default ClotureCaisseView
