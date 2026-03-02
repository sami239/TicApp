"use client"

import { useState, useEffect, useCallback } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Box,
  CircularProgress,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  DialogActions,
  Snackbar,
  Alert,
  Tooltip,
  MenuItem,
  Stack,
  Avatar
} from '@mui/material'

// Icons
import {
  Eye,
  Trash2,
  Search,
  X,
  PackageSearch,
  Edit,
  RefreshCw,
  Calendar,
  Truck,
  MapPin,
  Lock,
  LockOpen
} from 'lucide-react'

const BonSortieList = ({ onEdit }) => {
  const [mounted, setMounted] = useState(false)
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  // États techniques
  const [sessionInfo, setSessionInfo] = useState({ idBtq: '', currentSessionId: '' })

  // États Modals
  const [openDetail, setOpenDetail] = useState(false)
  const [selectedBS, setSelectedBS] = useState(null)
  const [openConfirm, setOpenConfirm] = useState(false)
  const [idToDelete, setIdToDelete] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  // Filtres par défaut
  const [filters, setFilters] = useState({
    date1: new Date().toISOString().split('T')[0],
    date2: new Date().toISOString().split('T')[0],
    type: ''
  })

  // 1. Synchronisation avec le stockage local
  const syncWithSession = useCallback(() => {
    const activeBtq = localStorage.getItem('selected_idBtq')
    const userDataStr = localStorage.getItem('tic_user_data')

    let currentSessionId = ''

    if (userDataStr) {
      try {
        const userData = JSON.parse(userDataStr)

        // On convertit en String pour une comparaison sûre plus tard
        currentSessionId = String(userData?.sync_info?.session_id || '')
      } catch (e) {
        console.error('Erreur parsing user data')
      }
    }

    if (activeBtq) {
      setSessionInfo({
        idBtq: activeBtq.trim(),
        currentSessionId: currentSessionId
      })
    }
  }, [])

  useEffect(() => {
    setMounted(true)
    syncWithSession()
  }, [syncWithSession])

  // 2. Chargement de la liste
  const fetchList = useCallback(async () => {
    if (!sessionInfo.idBtq) return
    setLoading(true)

    try {
      const queryParams = new URLSearchParams({
        ...filters,
        idBtq: sessionInfo.idBtq
      }).toString()

      const res = await fetch(`http://localhost:5000/api/bonsortie/list?${queryParams}`)
      const result = await res.json()

      setData(Array.isArray(result) ? result : [])
    } catch (err) {
      showToast('Erreur lors du chargement', 'error')
    } finally {
      setLoading(false)
    }
  }, [sessionInfo.idBtq, filters])

  useEffect(() => {
    if (mounted && sessionInfo.idBtq) fetchList()
  }, [mounted, sessionInfo.idBtq, fetchList])

  // --- ACTIONS ---
  const showToast = (message, severity = 'success') => setSnackbar({ open: true, message, severity })

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return
    setSnackbar(prev => ({ ...prev, open: false }))
  }

  const executeDelete = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/bonsortie/${idToDelete}`, { method: 'DELETE' })

      if (res.ok) {
        showToast('Document supprimé avec succès')
        fetchList()
      }
    } catch (err) {
      showToast('Erreur de suppression', 'error')
    } finally {
      setOpenConfirm(false)
      setIdToDelete(null)
    }
  }

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      {/* HEADER */}
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant='h4' fontWeight={700}>
            📋 Documents de Transfert
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Historique des entrées et sorties du dépôt
          </Typography>
        </Box>
        <Button
          variant='contained'
          startIcon={<RefreshCw size={18} className={loading ? 'animate-spin' : ''} />}
          onClick={fetchList}
        >
          Actualiser
        </Button>
      </Grid>

      {/* FILTRES */}
      <Grid item xs={12}>
        <Card sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  size='small'
                  type='date'
                  label='Du'
                  value={filters.date1}
                  onChange={e => setFilters({ ...filters, date1: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  fullWidth
                  size='small'
                  type='date'
                  label='Au'
                  value={filters.date2}
                  onChange={e => setFilters({ ...filters, date2: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='Type'
                  value={filters.type}
                  onChange={e => setFilters({ ...filters, type: e.target.value })}
                >
                  <MenuItem value=''>Tous les types</MenuItem>
                  <MenuItem value='Bon de Sortie'>Sorties (BS)</MenuItem>
                  <MenuItem value='Bon de Retour'>Retours (BR)</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Button variant='tonal' fullWidth startIcon={<Search size={18} />} onClick={fetchList}>
                  Filtrer
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* TABLEAU */}
      <Grid item xs={12}>
        <TableContainer component={Paper} variant='outlined' sx={{ borderRadius: '12px', overflow: 'hidden' }}>
          <Table size='small'>
            <TableHead sx={{ bgcolor: 'action.hover' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>N° / DATE</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>DESTINATION</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>LOGISTIQUE</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>AUTEUR / SESSION</TableCell>
                <TableCell align='right' sx={{ fontWeight: 700 }}>
                  TOTAL TTC
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 700 }}>
                  ACTIONS
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align='center' sx={{ py: 10 }}>
                    <CircularProgress size={30} />
                  </TableCell>
                </TableRow>
              ) : data.length > 0 ? (
                data.map(row => {
                  // --- LOGIQUE DE VERROUILLAGE CORRIGÉE ---
                  const docSession = String(row.idsession_agance || '')
                  const activeSession = String(sessionInfo.currentSessionId || '')

                  // Verrouillé si les IDs sont différents OU si l'ID du document est vide
                  const isLocked = docSession === activeSession || docSession === '' || docSession === '0'

                  // Message de debug pour le survol
                  const lockReason = isLocked
                    ? `Verrouillé: Session Doc (${docSession}) ≠ Active (${activeSession})`
                    : 'Session Active : Modifiable'

                  return (
                    <TableRow key={row._id} hover sx={isLocked ? { bgcolor: 'rgba(0,0,0,0.02)' } : {}}>
                      {/* N° et Date */}
                      <TableCell>
                        <Typography variant='body2' fontWeight='bold' color='primary'>
                          {row.numero}
                        </Typography>
                        <Typography variant='caption' display='flex' alignItems='center' gap={1}>
                          <Calendar size={12} /> {row.date}
                        </Typography>
                      </TableCell>

                      {/* Flux */}
                      <TableCell>
                        <Chip
                          label={row.type === 'Bon de Sortie' ? 'SORTIE' : 'RETOUR'}
                          color={row.type === 'Bon de Sortie' ? 'primary' : 'warning'}
                          size='small'
                          variant='tonal'
                          sx={{ mb: 1, fontWeight: 'bold' }}
                        />
                        <Typography variant='caption' display='flex' alignItems='center' gap={1}>
                          <MapPin size={12} /> Vers: <strong>{row.depotDestination}</strong>
                        </Typography>
                      </TableCell>

                      {/* Logistique */}
                      <TableCell>
                        <Box display='flex' alignItems='center' gap={2}>
                          <Avatar sx={{ width: 28, height: 28, fontSize: '0.8rem' }}>{row.vendeur?.charAt(0)}</Avatar>
                          <Box>
                            <Typography variant='body2' fontWeight={600}>
                              {row.vendeur}
                            </Typography>
                            <Typography variant='caption' display='flex' alignItems='center' gap={1}>
                              <Truck size={12} /> {row.vehicle}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>

                      {/* Session et Auteur */}
                      <TableCell>
                        <Typography variant='body2' fontWeight={600}>
                          {row.user_name || 'Admin'}
                        </Typography>
                        <Tooltip title={lockReason} arrow>
                          <Typography
                            variant='caption'
                            color={isLocked ? 'text.disabled' : 'success.main'}
                            sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'help' }}
                          >
                            {isLocked ? <Lock size={12} /> : <LockOpen size={12} />}
                            Session: #{row.idsession_agance}
                          </Typography>
                        </Tooltip>
                      </TableCell>

                      {/* Total */}
                      <TableCell align='right' sx={{ fontWeight: 800 }}>
                        {parseFloat(row.totalTTC || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })} DT
                      </TableCell>

                      {/* Actions */}
                      <TableCell align='center'>
                        <Stack direction='row' spacing={1} justifyContent='center'>
                          <Tooltip title='Voir détails'>
                            <IconButton
                              color='info'
                              size='small'
                              onClick={() => {
                                setSelectedBS(row)
                                setOpenDetail(true)
                              }}
                            >
                              <Eye size={18} />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title={isLocked ? lockReason : 'Modifier'}>
                            <span>
                              <IconButton
                                color='warning'
                                size='small'
                                onClick={() => onEdit(row)}
                                disabled={isLocked} // PROTECTION
                              >
                                <Edit size={18} />
                              </IconButton>
                            </span>
                          </Tooltip>

                          <Tooltip title={isLocked ? lockReason : 'Supprimer'}>
                            <span>
                              <IconButton
                                color='error'
                                size='small'
                                onClick={() => {
                                  setIdToDelete(row._id)
                                  setOpenConfirm(true)
                                }}
                                disabled={isLocked} // PROTECTION
                              >
                                <Trash2 size={18} />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  )
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align='center' sx={{ py: 20 }}>
                    <PackageSearch size={48} color='gray' />
                    <Typography color='text.secondary' sx={{ mt: 2 }}>
                      Aucun document
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      {/* MODAL DÉTAILS ET CONFIRMATION SUPPRESSION (INCHANGÉS) */}
      <Dialog open={openDetail} onClose={() => setOpenDetail(false)} maxWidth='md' fullWidth scroll='paper'>
        <DialogTitle
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'action.hover' }}
        >
          <Typography variant='h5' fontWeight={700}>
            {selectedBS?.type} : {selectedBS?.numero}
          </Typography>
          <IconButton onClick={() => setOpenDetail(false)}>
            <X size={20} />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ p: 0 }}>
          <Table size='small'>
            <TableHead sx={{ bgcolor: 'action.selected' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Référence & Désignation</TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                  Qté
                </TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                  P.U (DT)
                </TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                  Total (DT)
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {selectedBS?.items?.map((item, idx) => (
                <TableRow key={idx} hover>
                  <TableCell>
                    <Typography variant='body2' fontWeight={600}>
                      {item.designation}
                    </Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {item.code}
                    </Typography>
                  </TableCell>
                  <TableCell align='center' fontWeight={700}>
                    {item.qte}
                  </TableCell>
                  <TableCell align='right'>{parseFloat(item.pu_ttc || 0).toFixed(3)}</TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    {parseFloat(item.total || 0).toFixed(3)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DialogContent>
        <Divider />
        <DialogActions sx={{ p: 4, justifyContent: 'space-between' }}>
          <Box>
            <Typography variant='caption' color='text.secondary'>
              Date : {selectedBS?.date}
            </Typography>
          </Box>
          <Button variant='contained' color='secondary' onClick={() => setOpenDetail(false)}>
            Fermer
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle sx={{ color: 'error.main', display: 'flex', alignItems: 'center', gap: 2 }}>
          <Trash2 size={24} /> Confirmation
        </DialogTitle>
        <DialogContent>
          <Typography>
            Voulez-vous vraiment supprimer le document <strong>{data.find(d => d._id === idToDelete)?.numero}</strong> ?
          </Typography>
          <Typography variant='caption' color='error'>
            * Cette action est irréversible et annulera l&apos;impact sur le stock calculé.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 4 }}>
          <Button onClick={() => setOpenConfirm(false)} variant='outlined' color='secondary'>
            Annuler
          </Button>
          <Button onClick={executeDelete} variant='contained' color='error'>
            Supprimer définitivement
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant='filled' sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Grid>
  )
}

export default BonSortieList
