import { useState, useEffect } from 'react'

import {
  Grid,
  Card,
  CardContent,
  Typography,
  Tabs,
  Tab,
  Box,
  Chip,

  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from '@mui/material'
import { ShoppingCart, Package, AlertTriangle } from 'lucide-react'

const SessionGlobalView = ({ sessionId }) => {
  const [tabIndex, setTabIndex] = useState(0)
  const [data, setData] = useState(null)

  useEffect(() => {
    // Appel à l'API summary créée au dessus
    fetch(`/api/session/session-summary/${sessionId}`)
      .then(res => res.json())
      .then(json => setData(json))
  }, [sessionId])

  if (!data) return <Typography>Chargement...</Typography>

  return (
    <Box sx={{ p: 4 }}>
      {/* --- ENTÊTE --- */}
      <Box display='flex' justifyContent='space-between' alignItems='center' mb={4}>
        <Box>
          <Typography variant='h4'>Session #{data.session.numero}</Typography>
          <Typography color='textSecondary'>Caissier: {data.session.caissier}</Typography>
        </Box>
        <Chip
          label={data.session.status}
          color={data.session.status === 'Ouverte' ? 'success' : 'error'}
          variant='tonal'
        />
      </Box>

      {/* --- CARTES KPI --- */}
      <Grid container spacing={4} mb={4}>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: 'primary.lightOpacity' }}>
            <CardContent>
              <Typography variant='caption'>Chiffre d'Affaire</Typography>
              <Typography variant='h5' fontWeight='bold'>
                {data.statsVentes.totalCA.toFixed(3)} DT
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: 'error.lightOpacity' }}>
            <CardContent>
              <Typography variant='caption'>Total Crédit</Typography>
              <Typography variant='h5' fontWeight='bold'>
                {data.statsVentes.totalCredit.toFixed(3)} DT
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant='caption'>Tickets / Articles</Typography>
              <Typography variant='h5' fontWeight='bold'>
                {data.statsVentes.nbTickets} / {data.statsVentes.nbArticlesVendus}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* --- ONGLETS DE NAVIGATION --- */}
      <Tabs value={tabIndex} onChange={(e, v) => setTabIndex(v)} sx={{ mb: 2 }}>
        <Tab icon={<ShoppingCart size={18} />} label='Ventes Tickets' />
        <Tab icon={<AlertTriangle size={18} />} label='État des Stocks' />
        <Tab icon={<Package size={18} />} label='Logistique (BS/BR)' />
      </Tabs>

      {/* CONTENU ONGLET 1 : LISTE DES VENTES */}
      {tabIndex === 0 && (
        <TableContainer>
          <Table size='small'>
            <TableHead>
              <TableRow>
                <TableCell>Ticket</TableCell>
                <TableCell>Heure</TableCell>
                <TableCell>Client</TableCell>
                <TableCell align='right'>Montant</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.ventes.map(v => (
                <TableRow key={v._id}>
                  <TableCell>#{v.id_doc}</TableCell>
                  <TableCell>{v.heure}</TableCell>
                  <TableCell>{v.client}</TableCell>
                  <TableCell align='right'>{v.total_ttc.toFixed(3)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* CONTENU ONGLET 2 : ÉTAT DES STOCKS (RAPPORT) */}
      {tabIndex === 1 && (
        <TableContainer>
          <Table size='small'>
            <TableHead>
              <TableRow>
                <TableCell>Référence</TableCell>
                <TableCell align='center'>Initial</TableCell>
                <TableCell align='center'>Vendu</TableCell>
                <TableCell align='center'>BRI</TableCell>
                <TableCell align='center'>Final</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.stockReport.map(s => (
                <TableRow key={s.reference}>
                  <TableCell>{s.designation}</TableCell>
                  <TableCell align='center'>{s.stockInitial}</TableCell>
                  <TableCell align='center' sx={{ color: 'error.main' }}>
                    -{s.qteVendue}
                  </TableCell>
                  <TableCell align='center'>-{s.totalQteBRI}</TableCell>
                  <TableCell
                    align='center'
                    sx={{ fontWeight: 'bold', bgcolor: s.stockFinal !== 0 ? 'warning.lightOpacity' : 'transparent' }}
                  >
                    {s.stockFinal}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  )
}
