'use client'

import { useState, useEffect } from 'react'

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
  Box,
  CircularProgress,
  MenuItem,
  Chip,
  LinearProgress,
  Divider,
  Avatar,
  CardHeader,
  IconButton
} from '@mui/material'

// Core & Icons
import { Archive, AlertTriangle, PackageSearch, ArrowDownRight, RefreshCw } from 'lucide-react'

import CustomTextField from '@core/components/mui/TextField'

const StockManager = () => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [boutiques, setBoutiques] = useState([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [stockList, setStockList] = useState([])

  // 1. Charger les boutiques au montage (Standard de votre app)
  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tic_agences_data')

    if (stored) {
      try {
        const agences = JSON.parse(stored)
        const allBtqs = agences.flatMap(ag => ag.boutiques || [])

        setBoutiques(allBtqs)

        if (allBtqs.length > 0) {
          setSelectedBtq(allBtqs[0].idBtq)
          fetchStock(allBtqs[0].idBtq)
        }
      } catch (e) {
        console.error('Error parsing boutiques', e)
      }
    }
  }, [])

  // 2. Fetch des données de stock
  const fetchStock = async idBtq => {
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/stock/summary/${idBtq}`)
      const data = await res.json()

      setStockList(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error(err)
      setStockList([])
    } finally {
      setLoading(false)
    }
  }

  // 3. Calcul du statut visuel
  const getStatus = (actuel, initial) => {
    const ratio = initial > 0 ? (actuel / initial) * 100 : 0

    if (actuel <= 0) return { label: 'Rupture', color: 'error', val: 0 }
    if (ratio < 20) return { label: 'Critique', color: 'warning', val: ratio }

    return { label: 'En Stock', color: 'success', val: ratio }
  }

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant='h4'>📊 État des Stocks</Typography>
          <Typography variant='body2' color='text.secondary'>
            Suivi des quantités : Initial (Import Cloud) vs Actuel (Local)
          </Typography>
        </Box>
        {loading && <CircularProgress size={24} />}
      </Grid>

      {/* FILTRE BOUTIQUE */}
      <Grid item xs={12} md={5}>
        <Card>
          <CardContent>
            <CustomTextField
              select
              fullWidth
              label='Sélectionner le Dépôt'
              value={selectedBtq}
              onChange={e => {
                setSelectedBtq(e.target.value)
                fetchStock(e.target.value)
              }}
            >
              {boutiques.map(btq => (
                <MenuItem key={btq.idBtq} value={btq.idBtq}>
                  {btq.nom} ({btq.idBtq})
                </MenuItem>
              ))}
            </CustomTextField>
          </CardContent>
        </Card>
      </Grid>

      {/* CARTES DE STATS */}
      {stockList.length > 0 && (
        <Grid item xs={12} md={7}>
          <Grid container spacing={4}>
            <Grid item xs={6}>
              <Card sx={{ bgcolor: 'primary.lightOpacity' }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: '12px !important' }}>
                  <Avatar variant='rounded' sx={{ bgcolor: 'primary.main', width: 38, height: 38 }}>
                    <Archive size={20} />
                  </Avatar>
                  <Box>
                    <Typography variant='h6'>{stockList.length}</Typography>
                    <Typography variant='caption'>Produits</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={6}>
              <Card sx={{ bgcolor: 'error.lightOpacity' }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, py: '12px !important' }}>
                  <Avatar variant='rounded' sx={{ bgcolor: 'error.main', width: 38, height: 38 }}>
                    <AlertTriangle size={20} />
                  </Avatar>
                  <Box>
                    <Typography variant='h6'>{stockList.filter(i => i.actuel <= 0).length}</Typography>
                    <Typography variant='caption'>Ruptures</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      )}

      {/* TABLEAU DES ARTICLES */}
      <Grid item xs={12}>
        <Card>
          <CardHeader
            title="Détails de l'inventaire"
            sx={{ '& .MuiCardHeader-action': { m: 0 } }}
            action={
              <IconButton onClick={() => fetchStock(selectedBtq)}>
                <RefreshCw size={18} />
              </IconButton>
            }
          />
          <Divider />
          <TableContainer component={Paper} elevation={0}>
            <Table size='small'>
              <TableHead sx={{ bgcolor: 'action.hover' }}>
                <TableRow>
                  <TableCell>Article / Ref</TableCell>
                  <TableCell align='center'>Initial (Cloud)</TableCell>
                  <TableCell align='center'>Sorties (BS)</TableCell>
                  <TableCell align='center'>Actuel (Base)</TableCell>
                  <TableCell sx={{ width: 200 }}>Niveau</TableCell>
                  <TableCell align='center'>Statut</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading && stockList.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align='center' sx={{ py: 10 }}>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : stockList.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align='center' sx={{ py: 15 }}>
                      <PackageSearch size={48} opacity={0.2} />
                      <Typography sx={{ mt: 2, opacity: 0.5 }}>Aucun stock trouvé pour ce dépôt</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  stockList.map(row => {
                    const status = getStatus(row.actuel, row.initial)
                    const sorties = row.initial - row.actuel

                    return (
                      <TableRow key={row.refart} hover>
                        <TableCell>
                          <Typography variant='body2' sx={{ fontWeight: 600 }}>
                            {row.designation}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {row.refart}
                          </Typography>
                        </TableCell>
                        <TableCell align='center' sx={{ fontWeight: 500 }}>
                          {row.initial}
                        </TableCell>
                        <TableCell align='center' sx={{ color: 'error.main' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                            <ArrowDownRight size={14} /> {sorties}
                          </Box>
                        </TableCell>
                        <TableCell align='center'>
                          <Typography variant='subtitle2' sx={{ fontWeight: 700, color: `${status.color}.main` }}>
                            {row.actuel}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <LinearProgress
                              variant='determinate'
                              value={status.val}
                              color={status.color}
                              sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: 'action.hover' }}
                            />
                            <Typography variant='caption' sx={{ minWidth: 35 }}>
                              {Math.round(status.val)}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align='center'>
                          <Chip
                            label={status.label}
                            color={status.color}
                            variant='tonal'
                            size='small'
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Grid>
    </Grid>
  )
}

export default StockManager
