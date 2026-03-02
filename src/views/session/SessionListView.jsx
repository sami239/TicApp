"use client"

import { useState, useEffect, useCallback } from 'react'

import {
  Grid,
  Card,
  Typography,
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
  Stack
} from '@mui/material'
import { ChevronDown, Lock, LockOpen, MapPin, Clock, CheckCircle2, User, ArrowRight } from 'lucide-react'

const SessionListView = () => {
  const [loading, setLoading] = useState(true)
  const [sessions, setSessions] = useState([])
  const [idBtq, setIdBtq] = useState('')

  useEffect(() => {
    const storedBtq = localStorage.getItem('selected_idBtq')

    if (storedBtq) setIdBtq(storedBtq.trim())
  }, [])

  const fetchAllSessions = useCallback(async () => {
    if (!idBtq) return
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/all-with-bons/${idBtq}`)
      const result = await res.json()

      if (result.success) setSessions(result.data)
    } catch (err) {
      console.error('Erreur récup sessions:', err)
    } finally {
      setLoading(false)
    }
  }, [idBtq])

  useEffect(() => {
    if (idBtq) fetchAllSessions()
  }, [idBtq, fetchAllSessions])

  const formatMoney = amount => parseFloat(amount || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'

  // Helper pour formater la date et l'heure
  const formatDateTime = date => {
    if (!date) return '---'

    return new Date(date).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
        <CircularProgress />
      </Box>
    )

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography variant='h4' fontWeight={700}>
            📚 Toutes les Sessions
          </Typography>
          <Chip label={`Dépôt : ${idBtq}`} color='primary' variant='outlined' icon={<MapPin size={14} />} />
        </Box>
      </Grid>

      <Grid item xs={12}>
        {sessions.map(session => (
          <Accordion key={session._id} sx={{ mb: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
            <AccordionSummary expandIcon={<ChevronDown />}>
              <Grid container spacing={2} alignItems='center'>
                {/* 1. NUMÉRO & STATUT */}
                <Grid item xs={12} md={2}>
                  <Box display='flex' alignItems='center' gap={2}>
                    <Avatar
                      sx={{
                        bgcolor: session.status === 'Ouverte' ? 'success.main' : 'secondary.main',
                        width: 32,
                        height: 32
                      }}
                    >
                      {session.status === 'Ouverte' ? (
                        <LockOpen size={16} color='white' />
                      ) : (
                        <Lock size={16} color='white' />
                      )}
                    </Avatar>
                    <Typography fontWeight='700'>#{session.numero}</Typography>
                  </Box>
                </Grid>

                {/* 2. DATES : OUVERTURE -> FERMETURE */}
                <Grid item xs={12} md={5}>
                  <Stack direction='row' alignItems='center' spacing={2}>
                    <Box>
                      <Typography variant='caption' color='text.secondary' display='flex' alignItems='center' gap={1}>
                        <Clock size={12} /> OUVERT LE
                      </Typography>
                      <Typography variant='body2' fontWeight='600'>
                        {formatDateTime(session.date_ouverture)}
                      </Typography>
                    </Box>

                    <ArrowRight size={16} color='gray' />

                    <Box>
                      <Typography variant='caption' color='text.secondary' display='flex' alignItems='center' gap={1}>
                        <CheckCircle2 size={12} /> FERMÉ LE
                      </Typography>
                      <Typography
                        variant='body2'
                        fontWeight='600'
                        color={session.status === 'Fermée' ? 'error.main' : 'text.disabled'}
                      >
                        {session.status === 'Fermée' ? formatDateTime(session.date_fermeture) : 'En cours...'}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>

                {/* 3. CAISSIER */}
                <Grid item xs={12} md={2}>
                  <Typography variant='caption' color='text.secondary' display='flex' alignItems='center' gap={1}>
                    <User size={12} /> CAISSIER
                  </Typography>
                  <Typography variant='body2' fontWeight='600'>
                    {session.caissier || 'N/A'}
                  </Typography>
                </Grid>

                {/* 4. MONTANT NET */}
                <Grid item xs={12} md={3} sx={{ textAlign: { md: 'right' } }}>
                  <Typography variant='h6' color='primary' fontWeight='800'>
                    {formatMoney(session.montantNet)}
                  </Typography>
                  <Typography variant='caption' color='text.secondary'>
                    {session.nbBons} Documents enregistrés
                  </Typography>
                </Grid>
              </Grid>
              
            </AccordionSummary>

            <AccordionDetails>
              <Divider sx={{ mb: 4 }} />

              {/* Résumé des flux (cartes) */}
              <Grid container spacing={4} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={4}>
                  <Card variant='outlined' sx={{ p: 3, bgcolor: 'success.lightOpacity', textAlign: 'center' }}>
                    <Typography variant='caption' color='success.main' fontWeight='bold'>
                      TOTAL SORTIES (BS)
                    </Typography>
                    <Typography variant='h6'>{formatMoney(session.totalSorties)}</Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card variant='outlined' sx={{ p: 3, bgcolor: 'warning.lightOpacity', textAlign: 'center' }}>
                    <Typography variant='caption' color='warning.main' fontWeight='bold'>
                      TOTAL RETOURS (BR)
                    </Typography>
                    <Typography variant='h6'>{formatMoney(session.totalRetours)}</Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Card variant='outlined' sx={{ p: 3, bgcolor: 'primary.lightOpacity', textAlign: 'center' }}>
                    <Typography variant='caption' color='primary.main' fontWeight='bold'>
                      RÉSULTAT NET
                    </Typography>
                    <Typography variant='h6'>{formatMoney(session.montantNet)}</Typography>
                  </Card>
                </Grid>
              </Grid>

              {/* Tableau des Bons détaillés */}
              <TableContainer component={Paper} variant='outlined'>
                <Table size='small'>
                  <TableHead sx={{ bgcolor: 'action.hover' }}>
                    <TableRow>
                      <TableCell>N° Document</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>Heure Création</TableCell>
                      <TableCell>Destination</TableCell>
                      <TableCell align='right'>Total TTC</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {session.bons.map(bon => (
                      <TableRow key={bon._id}>
                        <TableCell sx={{ fontWeight: 'bold' }}>{bon.numero}</TableCell>
                        <TableCell>
                          <Chip
                            label={bon.type === 'Bon de Sortie' ? 'SORTIE' : 'RETOUR'}
                            color={bon.type === 'Bon de Sortie' ? 'primary' : 'warning'}
                            size='small'
                            variant='tonal'
                          />
                        </TableCell>
                        <TableCell>{new Date(bon.createdAt).toLocaleTimeString()}</TableCell>
                        <TableCell>{bon.depotDestination || 'N/A'}</TableCell>
                        <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                          {formatMoney(bon.totalTTC)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {session.observation && (
                <Box sx={{ mt: 3, p: 2, bgcolor: 'action.selected', borderRadius: 1 }}>
                  <Typography variant='caption' fontWeight='bold'>
                    OBSERVATION :
                  </Typography>
                  <Typography variant='body2'>{session.observation}</Typography>
                </Box>
              )}
            </AccordionDetails>
          </Accordion>
        ))}
      </Grid>
    </Grid>
  )
}

export default SessionListView
