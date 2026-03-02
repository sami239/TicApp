'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'

// Third-party Imports
import { useReactToPrint } from 'react-to-print'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Chip,
  Stack,
  IconButton,
  Tooltip,
  Paper,
  Avatar
} from '@mui/material'

// Icons Imports
import { MapPin, Hash, ClipboardList, Printer, RefreshCw, TrendingUp, AlertTriangle, Package } from 'lucide-react'

// Import des sous-composants
import BRInventaireManager from './BRInventaireManager'
import InventoryPrint from './InventoryPrint'
import InventoryPrint1 from './InventoryPrint1' // <-- Import ajouté

const StockSessionTable = ({ specificSession, onAction, onEdit, isLocked }) => {
  // --- États ---
  const [loading, setLoading] = useState(true)
  const [report, setReport] = useState([])
  const [sessionMeta, setSessionMeta] = useState(specificSession || null)
  const [totals, setTotals] = useState(null)
  const [showZeroStock] = useState(true)

  const printRef = useRef()
  const printRef1 = useRef() // <-- Référence ajoutée

  // --- Données Profil & Utilisateur ---
  const storedData = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('tic_user_data') || '{}') : {}
  const profile = storedData.profile_info || {}

  // --- Impression ---
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Inventaire_Session_${sessionMeta?.numero || '000'}`
  })

  // --- Impression Modèle 1 ---
  const handlePrint1 = useReactToPrint({
    // <-- Logique ajoutée
    contentRef: printRef1,
    documentTitle: `Inventaire_Session_V2_${sessionMeta?.numero || '000'}`
  })

  // --- API : Récupération du rapport ---
  const fetchReport = useCallback(async () => {
    const idBtq = specificSession ? specificSession.idBtq : localStorage.getItem('selected_idBtq')
    const idUser = specificSession ? specificSession.id_user : storedData?.user?.id

    if (!idBtq || !idUser) {
      setLoading(false)

      return
    }

    try {
      setLoading(true)
      const sessId = specificSession?._id || ''

      const res = await fetch(
        `http://localhost:5000/api/session/session-report/${idBtq}/${idUser}${sessId ? `?sessionId=${sessId}` : ''}`
      )

      const json = await res.json()

      if (json.success) {
        setReport(json.report || [])
        setTotals(json.totals || null)
        if (!specificSession) setSessionMeta(json.session)
      }
    } catch (e) {
      console.error('Erreur rapport:', e)
    } finally {
      setLoading(false)
    }
  }, [specificSession, storedData?.user?.id])

  useEffect(() => {
    fetchReport()
  }, [fetchReport])

  // --- Filtrage ---
  const filteredReport = showZeroStock
    ? report
    : report.filter(
        row => Math.abs(row.stockInitial) > 0 || Math.abs(row.qteVendue) > 0 || Math.abs(row.totalQteBRI) > 0
      )

  const formatM = val => parseFloat(val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })

  if (loading)
    return (
      <Box sx={{ p: 20, textAlign: 'center' }}>
        <CircularProgress size={50} />
        <Typography sx={{ mt: 4 }} color='text.secondary'>
          Analyse des flux de session...
        </Typography>
      </Box>
    )

  return (
    <Grid container spacing={6} sx={{ p: 2 }}>
      {/* --- HEADER --- */}
      <Grid item xs={12}>
        <Box display='flex' justifyContent='space-between' alignItems='center' flexWrap='wrap' gap={4}>
          <Box>
            <Typography variant='h4' fontWeight={800} sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <ClipboardList size={30} color='#7367f0' /> Inventaire de Session
            </Typography>
            <Stack direction='row' spacing={2} sx={{ mt: 2 }}>
              <Chip
                size='small'
                icon={<MapPin size={14} />}
                label={`Dépôt: ${sessionMeta?.idBtq}`}
                variant='tonal'
                color='primary'
              />
              <Chip
                size='small'
                icon={<Hash size={14} />}
                label={`Session: ${sessionMeta?.numero}`}
                variant='tonal'
                color='secondary'
              />
              <Chip
                size='small'
                label={sessionMeta?.status?.toUpperCase()}
                color={sessionMeta?.status === 'Ouverte' ? 'success' : 'error'}
                variant='tonal'
              />
            </Stack>
          </Box>

          <Box display='flex' gap={2}>
            {/* 1. Bouton pour l'Inventaire Global de la Session */}
            <Tooltip title='Imprimer Bon de Sortie '>
              <IconButton onClick={handlePrint} color='info' sx={{ bgcolor: 'info.lightOpacity' }}>
                <ClipboardList size={22} /> {/* Icône de liste pour le rapport global */}
              </IconButton>
            </Tooltip>

            {/* 2. Bouton pour le Bon de Sortie (Quantités Finales) */}
            <Tooltip title='Imprimer Rapport de Session '>
              <IconButton onClick={handlePrint1} color='warning' sx={{ bgcolor: 'warning.lightOpacity' }}>
                <Printer size={22} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Grid>

      {/* --- KPI CARDS --- */}
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ borderLeft: '4px solid #7367f0' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar variant='rounded' sx={{ bgcolor: 'primary.lightOpacity', color: 'primary.main' }}>
              <Package />
            </Avatar>
            <Box>
              <Typography variant='caption' fontWeight={700} color='text.secondary'>
                VALEUR INITIALE
              </Typography>
              <Typography variant='h6' fontWeight={800}>
                {formatM(totals?.totalMontantInitial)} DT
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ borderLeft: '4px solid #28c76f' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar variant='rounded' sx={{ bgcolor: 'success.lightOpacity', color: 'success.main' }}>
              <TrendingUp />
            </Avatar>
            <Box>
              <Typography variant='caption' fontWeight={700} color='text.secondary'>
                TOTAL VENTES
              </Typography>
              <Typography variant='h6' fontWeight={800}>
                {formatM(totals?.totalMontantVentes)} DT
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ borderLeft: '4px solid #00cfe8' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar variant='rounded' sx={{ bgcolor: 'info.lightOpacity', color: 'info.main' }}>
              <RefreshCw />
            </Avatar>
            <Box>
              <Typography variant='caption' fontWeight={700} color='text.secondary'>
                RETOUR INV (BRI)
              </Typography>
              <Typography variant='h6' fontWeight={800}>
                {formatM(totals?.totalMontantBRI)} DT
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Card sx={{ borderLeft: '4px solid #ea5455' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar variant='rounded' sx={{ bgcolor: 'error.lightOpacity', color: 'error.main' }}>
              <AlertTriangle />
            </Avatar>
            <Box>
              <Typography variant='caption' fontWeight={700} color='text.secondary'>
                ÉCART FINAL
              </Typography>
              <Typography variant='h6' fontWeight={800}>
                {formatM(totals?.totalMontantFinal)} DT
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* --- TABLEAU --- */}
      <Grid item xs={12}>
        <TableContainer component={Paper} variant='outlined' sx={{ borderRadius: '8px' }}>
          <Table size='small' stickyHeader>
            <TableHead>
              <TableRow
                sx={{
                  '& th': { fontWeight: 800, bgcolor: 'action.hover', textTransform: 'uppercase', fontSize: '0.7rem' }
                }}
              >
                <TableCell>Article / Référence</TableCell>
                <TableCell align='center'>P.U</TableCell>
                <TableCell align='center' sx={{ color: 'error.main' }}>
                  BS (-)
                </TableCell>
                <TableCell align='center' sx={{ color: 'success.main' }}>
                  BR (+)
                </TableCell>
                <TableCell align='center' sx={{ bgcolor: 'primary.lightOpacity' }}>
                  INITIAL
                </TableCell>
                <TableCell align='center' sx={{ color: 'warning.main' }}>
                  VENTES (-)
                </TableCell>
                <TableCell align='center' sx={{ color: 'info.main' }}>
                  BRI (INV)
                </TableCell>
                <TableCell align='center' sx={{ bgcolor: 'primary.main', color: 'white' }}>
                  FINAL
                </TableCell>
                <TableCell align='right'>MONTANT</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredReport.map((row, index) => (
                <TableRow key={index} hover>
                  <TableCell>
                    <Typography variant='body2' fontWeight={700}>
                      {row.designation}
                    </Typography>
                    <Typography variant='caption' color='text.disabled'>
                      {row.reference}
                    </Typography>
                  </TableCell>
                  <TableCell align='center'>{formatM(row.prixUnitaire)}</TableCell>
                  <TableCell align='center' sx={{ color: 'error.main' }}>
                    {row.totalQteBS > 0 ? `-${row.totalQteBS}` : '0'}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'success.main' }}>
                    {row.totalQteBR > 0 ? `+${row.totalQteBR}` : '0'}
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 700 }}>
                    {row.stockInitial}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'warning.main', fontWeight: 700 }}>
                    -{row.qteVendue}
                  </TableCell>
                  <TableCell align='center' sx={{ color: 'info.main' }}>
                    {row.totalQteBRI > 0 ? `-${row.totalQteBRI}` : '0'}
                  </TableCell>
                  <TableCell
                    align='center'
                    sx={{
                      bgcolor: row.stockFinal !== 0 ? 'warning.lightOpacity' : 'primary.main',
                      color: row.stockFinal !== 0 ? 'inherit' : 'white',
                      fontWeight: 900
                    }}
                  >
                    {row.stockFinal}
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 700 }}>
                    {formatM(row.montantFinale)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>

      {/* --- SECTION BAS DE PAGE (BRI) --- */}
      <Grid item xs={12}>
        <BRInventaireManager specificSession={sessionMeta} onAction={onAction} onEdit={onEdit} isLocked={isLocked} />
      </Grid>

      {/* --- ZONE D'IMPRESSION (INVISIBLE) --- */}
      <div style={{ display: 'none' }}>
        <div ref={printRef}>
          <InventoryPrint report={filteredReport} session={sessionMeta} profile={profile} totals={totals} />
        </div>
        <div ref={printRef1}>
          {' '}
          {/* <-- Zone ajoutée */}
          <InventoryPrint1 report={filteredReport} session={sessionMeta} profile={profile} totals={totals} />
        </div>
      </div>
    </Grid>
  )
}

export default StockSessionTable
