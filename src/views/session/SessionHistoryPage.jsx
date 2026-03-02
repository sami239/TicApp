'use client'

import { useState, useEffect, useCallback } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Stack
} from '@mui/material'

// Icons Imports
import { Search, Calendar, ChevronDown, Lock, UserCheck, Eye, X, FileText } from 'lucide-react'

const SessionHistoryPage = () => {
  // --- States ---
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [idBtq, setIdBtq] = useState('')

  // States for Item Details Modal
  const [openDetail, setOpenDetail] = useState(false)
  const [selectedBon, setSelectedBon] = useState(null)

  // Filtres de date (7 derniers jours par défaut)
  const [filters, setFilters] = useState({
    date1: new Date(new Date().setDate(new Date().getDate() - 7)).toISOString().split('T')[0],
    date2: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    const storedBtq = localStorage.getItem('selected_idBtq')

    if (storedBtq) setIdBtq(storedBtq)
  }, [])

  const fetchHistory = useCallback(async () => {
    if (!idBtq) return
    setLoading(true)

    try {
      const queryParams = new URLSearchParams({
        idBtq: idBtq,
        date1: filters.date1,
        date2: filters.date2
      }).toString()

      const res = await fetch(`http://localhost:5000/api/session/history?${queryParams}`)
      const result = await res.json()

      if (result.success) {
        setData(result.sessions || [])
      } else {
        setData([])
      }
    } catch (err) {
      console.error('Erreur historique:', err)
    } finally {
      setLoading(false)
    }
  }, [idBtq, filters])

  useEffect(() => {
    if (idBtq) fetchHistory()
  }, [idBtq, fetchHistory])

  // --- Helpers ---
  const calculateSessionTotals = bons => {
    let totalSortie = 0
    let totalRetour = 0
    let totalInventaire = 0

    bons.forEach(bon => {
      if (bon.type === 'Bon de Sortie') totalSortie += bon.totalTTC || 0
      else if (bon.type === 'Bon de Retour') totalRetour += bon.totalTTC || 0
      else if (bon.type === 'Bon de Retour Inventaire') totalInventaire += bon.totalTTC || 0
    })

    return { totalSortie, totalRetour, totalInventaire, net: totalSortie - totalRetour - totalInventaire }
  }

  const formatMoney = amount => {
    return (
      parseFloat(amount || 0).toLocaleString('fr-TN', {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
      }) + ' DT'
    )
  }

  const handleOpenDetails = bon => {
    setSelectedBon(bon)
    setOpenDetail(true)
  }

  return (
    <Grid container spacing={6}>
      {/* 1. SECTION FILTRES */}
      <Grid item xs={12}>
        <Card>
          <CardHeader
            title='Historique des Sessions Fermées'
            subheader='Gestion et consultation des archives de caisse'
            avatar={
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                <Lock size={20} />
              </Avatar>
            }
          />
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size='small'
                  type='date'
                  label='Du'
                  InputLabelProps={{ shrink: true }}
                  value={filters.date1}
                  onChange={e => setFilters({ ...filters, date1: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size='small'
                  type='date'
                  label='Au'
                  InputLabelProps={{ shrink: true }}
                  value={filters.date2}
                  onChange={e => setFilters({ ...filters, date2: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Button
                  fullWidth
                  variant='contained'
                  startIcon={<Search size={18} />}
                  onClick={fetchHistory}
                  sx={{ height: '40px' }}
                >
                  Filtrer l&apos;historique
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* 2. LISTE DES SESSIONS ACCORDÉONS */}
      <Grid item xs={12}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 10 }}>
            <CircularProgress />
          </Box>
        ) : data.length === 0 ? (
          <Card sx={{ p: 10, textAlign: 'center', borderStyle: 'dashed', borderColor: 'divider' }}>
            <Typography variant='h6' color='text.secondary'>
              Aucune session fermée sur cette période.
            </Typography>
          </Card>
        ) : (
          <Stack spacing={4}>
            {data.map(session => {
              const stats = calculateSessionTotals(session.bons || [])

              return (
                <Accordion key={session._id} sx={{ border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
                  <AccordionSummary expandIcon={<ChevronDown />}>
                    <Box
                      sx={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        pr: 2
                      }}
                    >
                      <Box display='flex' alignItems='center' gap={3}>
                        <Avatar sx={{ bgcolor: 'secondary.lightOpacity', color: 'secondary.main' }}>
                          <Lock size={18} />
                        </Avatar>
                        <Box>
                          <Typography fontWeight='bold' variant='h6'>
                            Session #{session.numero}
                          </Typography>
                          <Typography variant='caption' display='flex' gap={1} color='text.secondary'>
                            <Calendar size={12} /> Fermée le:{' '}
                            {new Date(session.date_fermeture).toLocaleDateString('fr-FR')}
                          </Typography>
                        </Box>
                      </Box>

                      <Box display={{ xs: 'none', md: 'block' }}>
                        <Chip
                          icon={<UserCheck size={14} />}
                          label={session.caissier}
                          variant='tonal'
                          size='small'
                          color='info'
                        />
                      </Box>

                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant='h6' color='primary.main' fontWeight='800'>
                          {formatMoney(stats.net)}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          Valeur Finale Théorique
                        </Typography>
                      </Box>
                    </Box>
                  </AccordionSummary>

                  <AccordionDetails sx={{ bgcolor: 'action.hover', p: 4 }}>
                    <Divider sx={{ mb: 4 }} />

                    {/* RÉCAPITULATIF FINANCIER DE LA SESSION */}
                    <Grid container spacing={4} sx={{ mb: 4 }}>
                      <Grid item xs={12} md={4}>
                        <Box
                          sx={{
                            p: 3,
                            bgcolor: 'background.paper',
                            borderRadius: 1,
                            border: '1px solid',
                            borderColor: 'divider'
                          }}
                        >
                          <Typography variant='caption' fontWeight='bold' color='text.secondary'>
                            TOTAL SORTIES (BS)
                          </Typography>
                          <Typography variant='h6' color='primary'>
                            {formatMoney(stats.totalSortie)}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box
                          sx={{
                            p: 3,
                            bgcolor: 'background.paper',
                            borderRadius: 1,
                            border: '1px solid',
                            borderColor: 'divider'
                          }}
                        >
                          <Typography variant='caption' fontWeight='bold' color='text.secondary'>
                            TOTAL RETOURS (BR)
                          </Typography>
                          <Typography variant='h6' color='warning.main'>
                            {formatMoney(stats.totalRetour)}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box
                          sx={{
                            p: 3,
                            bgcolor: 'background.paper',
                            borderRadius: 1,
                            border: '1px solid',
                            borderColor: 'divider'
                          }}
                        >
                          <Typography variant='caption' fontWeight='bold' color='text.secondary'>
                            INVENTAIRE FINAL (BRI)
                          </Typography>
                          <Typography variant='h6' color='error.main'>
                            {formatMoney(stats.totalInventaire)}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>

                    <Typography
                      variant='subtitle2'
                      sx={{ mb: 2, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 2 }}
                    >
                      <FileText size={18} /> Journal des documents ({session.bons?.length})
                    </Typography>

                    <TableContainer component={Paper} variant='outlined'>
                      <Table size='small'>
                        <TableHead sx={{ bgcolor: 'action.selected' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>N° DOCUMENT</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>TYPE</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>HEURE</TableCell>
                            <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                              MONTANT TTC
                            </TableCell>
                            <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                              DÉTAILS
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {session.bons?.map(bon => (
                            <TableRow key={bon._id} hover>
                              <TableCell sx={{ fontWeight: 'bold' }}>{bon.numero}</TableCell>
                              <TableCell>
                                <Chip
                                  label={
                                    bon.type === 'Bon de Sortie' ? 'BS' : bon.type === 'Bon de Retour' ? 'BR' : 'BRI'
                                  }
                                  color={
                                    bon.type === 'Bon de Sortie'
                                      ? 'primary'
                                      : bon.type === 'Bon de Retour'
                                        ? 'warning'
                                        : 'error'
                                  }
                                  size='small'
                                  variant='tonal'
                                  sx={{ fontWeight: 'bold', fontSize: '0.65rem' }}
                                />
                              </TableCell>
                              <TableCell>{new Date(bon.createdAt).toLocaleTimeString('fr-FR')}</TableCell>
                              <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                                {formatMoney(bon.totalTTC)}
                              </TableCell>
                              <TableCell align='center'>
                                <IconButton size='small' color='info' onClick={() => handleOpenDetails(bon)}>
                                  <Eye size={18} />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>

                    {session.observation && (
                      <Box sx={{ mt: 4, p: 3, bgcolor: 'primary.lightOpacity', borderRadius: 1 }}>
                        <Typography variant='caption' fontWeight='bold' color='primary'>
                          OBSERVATION DE CLÔTURE :
                        </Typography>
                        <Typography variant='body2'>{session.observation}</Typography>
                      </Box>
                    )}
                  </AccordionDetails>
                </Accordion>
              )
            })}
          </Stack>
        )}
      </Grid>

      {/* 3. MODAL D'AFFICHAGE DES ARTICLES (ITEMS) */}
      <Dialog open={openDetail} onClose={() => setOpenDetail(false)} maxWidth='md' fullWidth>
        <DialogTitle
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'action.hover' }}
        >
          <Box>
            <Typography variant='h6' fontWeight='bold'>
              {selectedBon?.type} : {selectedBon?.numero}
            </Typography>
            <Typography variant='caption' color='text.secondary'>
              Dépôt : {selectedBon?.idBtq}
            </Typography>
          </Box>
          <IconButton onClick={() => setOpenDetail(false)}>
            <X size={20} />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ p: 0 }}>
          <TableContainer>
            <Table size='small'>
              <TableHead sx={{ bgcolor: 'action.selected' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>RÉFÉRENCE</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>DÉSIGNATION</TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    QTÉ
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    P.U TTC
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    TOTAL
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {selectedBon?.items?.map((item, index) => (
                  <TableRow key={index} hover>
                    <TableCell sx={{ fontFamily: 'monospace' }}>{item.code || item.reference}</TableCell>
                    <TableCell>
                      <Typography variant='body2' fontWeight='600'>
                        {item.designation}
                      </Typography>
                    </TableCell>
                    <TableCell align='center'>
                      <Chip label={item.qte} size='small' variant='outlined' color='primary' />
                    </TableCell>
                    <TableCell align='right'>{formatMoney(item.pu_ttc)}</TableCell>
                    <TableCell align='right' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      {formatMoney(item.total)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
        <Divider />
        <DialogActions sx={{ p: 4, bgcolor: 'background.paper', justifyContent: 'space-between' }}>
          <Typography variant='caption' color='text.secondary'>
            Agent: {selectedBon?.user_name}
          </Typography>
          <Box display='flex' alignItems='center' gap={2}>
            <Typography variant='h6' color='text.secondary'>
              Total TTC :
            </Typography>
            <Typography variant='h4' color='primary' fontWeight='900'>
              {formatMoney(selectedBon?.totalTTC)}
            </Typography>
          </Box>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default SessionHistoryPage
