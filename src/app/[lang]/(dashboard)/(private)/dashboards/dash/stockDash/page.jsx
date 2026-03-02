'use client'

import { useState, useEffect, useCallback } from 'react'

import { useRouter, useParams } from 'next/navigation'

import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  MenuItem,
  TextField,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  ListSubheader,
  Avatar
} from '@mui/material'
import { TrendingUp, Package, AlertTriangle, ShoppingCart, Ban } from 'lucide-react'

const StockAgentDashboard = () => {
  const router = useRouter()
  const { lang: locale } = useParams()

  // --- États ---
  const [agencesStructure, setAgencesStructure] = useState([])
  const [selectedBtq, setSelectedBtq] = useState('all')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [idGlobal, setIdGlobal] = useState(null)
  const [fetchError, setFetchError] = useState(null)

  // 1. Initialisation des agences
  const initAgences = useCallback(() => {
    const storedUserData = localStorage.getItem('tic_user_data')

    if (!storedUserData) {
      router.push(`/${locale}/login`)

      return
    }

    try {
      const userData = JSON.parse(storedUserData)
      const globalId = userData.sync_info?.session_id

      setIdGlobal(globalId)
      const filteredAgencies = (userData.agences || []).filter(ag => ag.id_agence !== '0')

      setAgencesStructure(filteredAgencies)
    } catch (err) {
      console.error('Erreur parsing localstorage:', err)
    }
  }, [locale, router])

  // 2. Récupération des données
  const fetchStockData = useCallback(async () => {
    if (!idGlobal) return
    setLoading(true)
    setFetchError(null)

    try {
      const url = `http://localhost:5000/api/session/stock-agent-analysis/${idGlobal}?idBtq=${selectedBtq}`
      const res = await fetch(url)

      if (!res.ok) throw new Error(`Erreur serveur: ${res.status}`)

      const json = await res.json()

      if (json.success) setData(json)
      else setFetchError(json.message)
    } catch (err) {
      setFetchError('Impossible de récupérer les données de stock.')
    } finally {
      setLoading(false)
    }
  }, [idGlobal, selectedBtq])

  useEffect(() => {
    initAgences()
  }, [initAgences])
  useEffect(() => {
    if (idGlobal) fetchStockData()
  }, [idGlobal, fetchStockData])

  if (loading && !data)
    return (
      <Box display='flex' justifyContent='center' alignItems='center' height='80vh'>
        <CircularProgress thickness={4} size={50} />
      </Box>
    )

  return (
    <Box sx={{ p: { xs: 4, md: 6 } }}>
      {/* --- HEADER --- */}
      <Box display='flex' justifyContent='space-between' alignItems='center' mb={8} flexWrap='wrap' gap={4}>
        <Box>
          <Typography variant='h4' fontWeight='900' color='white' sx={{ letterSpacing: -1 }}>
            BLOC STOCK AGENT
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Analyse des flux et rotation des stocks par véhicule
          </Typography>
        </Box>

        <TextField
          select
          size='small'
          value={selectedBtq}
          onChange={e => setSelectedBtq(e.target.value)}
          sx={{ minWidth: 280, bgcolor: 'background.paper', borderRadius: 1 }}
          label='Filtrer par Camion / Dépôt'
        >
          <MenuItem value='all'>
            <em> Tous les véhicules</em>
          </MenuItem>
          {agencesStructure.map(agence => [
            <ListSubheader
              key={`header-${agence.id_agence}`}
              sx={{ fontWeight: 800, lineHeight: '40px', color: 'primary.main', bgcolor: 'action.hover' }}
            >
              {agence.nom_agence.toUpperCase()}
            </ListSubheader>,
            ...(agence.depots || []).map(dep => (
              <MenuItem key={dep.idBtq} value={dep.idBtq} sx={{ pl: 6 }}>
                {dep.nom}
              </MenuItem>
            ))
          ])}
        </TextField>
      </Box>

      {fetchError && (
        <Alert severity='error' variant='tonal' sx={{ mb: 6 }}>
          {fetchError}
        </Alert>
      )}

      {/* --- KPI CARDS (VIBRANT LOOK) --- */}
      <Grid container spacing={6} mb={8}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4, py: '25px !important' }}>
              <Avatar variant='rounded' sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}>
                <ShoppingCart size={24} />
              </Avatar>
              <Box>
                <Typography variant='h3' fontWeight='900' color='white'>
                  {data?.stats.totalVendu || 0}
                </Typography>
                <Typography variant='overline' sx={{ opacity: 0.8, fontWeight: 700, color: 'white' }}>
                  STOCK VENDU
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: 'success.main', color: 'white' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4, py: '25px !important' }}>
              <Avatar variant='rounded' sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}>
                <Package size={24} />
              </Avatar>
              <Box>
                <Typography variant='h3' fontWeight='900' color='white'>
                  {data?.stats.totalActuel || 0}
                </Typography>
                <Typography variant='overline' sx={{ opacity: 0.8, fontWeight: 700, color: 'white' }}>
                  STOCK ACTUEL (CAMION)
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: 'error.main', color: 'white' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4, py: '25px !important' }}>
              <Avatar variant='rounded' sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}>
                <AlertTriangle size={24} />
              </Avatar>
              <Box>
                <Typography variant='h3' fontWeight='900' color='white'>
                  {data?.stats.totalPerte || 0}
                </Typography>
                <Typography variant='overline' sx={{ opacity: 0.8, fontWeight: 700, color: 'white' }}>
                  STOCK PERTE / ÉCARTS
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* --- TABLES SECTION --- */}
      <Grid container spacing={6}>
        {/* TOP 20 VENDUS */}
        <Grid item xs={12} md={6}>
          <Card>
            <Box
              sx={{
                p: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                borderBottom: '1px solid',
                borderColor: 'divider'
              }}
            >
              <Avatar sx={{ bgcolor: 'success.lightOpacity', color: 'success.main' }}>
                <TrendingUp size={20} />
              </Avatar>
              <Typography variant='h6' fontWeight='800'>
                Top 20 Articles Plus Vendus
              </Typography>
            </Box>
            <TableContainer>
              <Table size='small'>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>DÉSIGNATION</TableCell>
                    <TableCell align='right' sx={{ fontWeight: 700 }}>
                      QTÉ VENDUE
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data?.topVendus.length > 0 ? (
                    data.topVendus.map((item, i) => (
                      <TableRow key={i} hover>
                        <TableCell sx={{ py: 3 }}>
                          <Typography variant='body2' fontWeight='600'>
                            {item.designation}
                          </Typography>
                          <Typography variant='caption' color='text.disabled'>
                            {item.reference}
                          </Typography>
                        </TableCell>
                        <TableCell align='right'>
                          <Chip
                            label={item.vendu}
                            color='success'
                            variant='tonal'
                            size='small'
                            sx={{ fontWeight: 700, borderRadius: '4px' }}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} align='center' sx={{ py: 6 }}>
                        Aucune donnée disponible
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* FAIBLE ROTATION */}
        <Grid item xs={12} md={6}>
          <Card>
            <Box
              sx={{
                p: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                borderBottom: '1px solid',
                borderColor: 'divider'
              }}
            >
              <Avatar sx={{ bgcolor: 'warning.lightOpacity', color: 'warning.main' }}>
                <Ban size={20} />
              </Avatar>
              <Typography variant='h6' fontWeight='800'>
                Top 20 Faible Rotation
              </Typography>
            </Box>
            <TableContainer>
              <Table size='small'>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>DÉSIGNATION</TableCell>
                    <TableCell align='right' sx={{ fontWeight: 700 }}>
                      STOCK DORT
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data?.faibleRotation.length > 0 ? (
                    data.faibleRotation.map((item, i) => (
                      <TableRow key={i} hover>
                        <TableCell sx={{ py: 3 }}>
                          <Typography variant='body2' fontWeight='600'>
                            {item.designation}
                          </Typography>
                          <Typography variant='caption' color='text.disabled'>
                            {item.reference}
                          </Typography>
                        </TableCell>
                        <TableCell align='right'>
                          <Chip
                            label={item.stockActuel}
                            color='warning'
                            variant='tonal'
                            size='small'
                            sx={{ fontWeight: 700, borderRadius: '4px' }}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} align='center' sx={{ py: 6 }}>
                        Aucune donnée disponible
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default StockAgentDashboard
