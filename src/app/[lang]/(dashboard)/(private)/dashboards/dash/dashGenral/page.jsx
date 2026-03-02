'use client'

import { useState, useEffect } from 'react'

import dynamic from 'next/dynamic'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableRow,
  LinearProgress
} from '@mui/material'
import { Users, AlertTriangle, Award, UserCheck, UserPlus } from 'lucide-react'

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false })

const PortfolioDashboard = () => {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/customer-portfolio-analysis/4731`)
      .then(res => res.json())
      .then(json => setData(json))
  }, [])

  if (!data) return <LinearProgress />

  // Config Graphique Zones
  const zoneChartConfig = {
    series: [{ data: data.zones.map(z => z.value) }],
    options: {
      chart: { type: 'bar', toolbar: { show: false } },
      plotOptions: { bar: { horizontal: true, borderRadius: 4 } },
      xaxis: { categories: data.zones.map(z => z.name) },
      colors: ['#7367f0']
    }
  }

  return (
    <Box sx={{ p: 6 }}>
      <Typography variant='h4' sx={{ mb: 6, fontWeight: 700 }}>
        Analyse Portefeuille Client
      </Typography>

      <Grid container spacing={6}>
        {/* --- 1. SECTION KPI (Haut) --- */}
        <Grid item xs={12} md={3}>
          <CardStats
            title='Taux Fidélisation'
            value={`${data.stats.tauxFidelisation}%`}
            icon={<UserCheck />}
            color='primary'
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <CardStats
            title='Risque Portefeuille'
            value={`${data.stats.risquePortefeuille}%`}
            icon={<AlertTriangle />}
            color='error'
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <CardStats title='Clients Actifs' value={data.stats.clientsActifs} icon={<Users />} color='success' />
        </Grid>
        <Grid item xs={12} md={3}>
          <CardStats title='Nouveaux (15j)' value={data.stats.clientsNouveaux} icon={<UserPlus />} color='info' />
        </Grid>

        {/* --- 2. GRAPHIQUE RÉPARTITION ZONES --- */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader title='Répartition CA par Zone' subheader='Classement géographique des ventes' />
            <CardContent>
              <ReactApexChart
                options={zoneChartConfig.options}
                series={zoneChartConfig.series}
                type='bar'
                height={350}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* --- 3. MÉTHODE ABC --- */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader title='Méthode ABC' subheader='Segmentation stratégique' />
            <CardContent>
              <Box className='flex flex-col gap-4'>
                <ABCRow label='A - Stratégiques (Top 20%)' count={data.abc.A} color='primary' />
                <ABCRow label='B - Clients Moyens' count={data.abc.B} color='warning' />
                <ABCRow label='C - Petits Clients' count={data.abc.C} color='secondary' />
                <Box sx={{ mt: 4, p: 4, bgcolor: 'action.hover', borderRadius: 1 }}>
                  <Typography variant='caption' color='text.secondary'>
                    La méthode ABC permet de focaliser l&apos;effort commercial sur les clients à forte valeur.
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* --- 4. TABLEAU ALERTES --- */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title='Alertes Automatiques'
              avatar={
                <Avatar sx={{ bgcolor: 'error.lightOpacity', color: 'error.main' }}>
                  <AlertTriangle size={20} />
                </Avatar>
              }
            />
            <Table size='small'>
              <TableBody>
                <AlertRow label='Clients sans visite (30 jours)' value={data.alerts.sansVisite} />
                <AlertRow label='Clients en retard de paiement' value={data.alerts.retard} />
                <AlertRow label='Clients VIP (A) non visités' value={data.alerts.vipOublie} color='error.main' />
              </TableBody>
            </Table>
          </Card>
        </Grid>

        {/* --- 5. CLASSIFICATION STATUT & VIP --- */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader title='Classification & VIP' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid item xs={6}>
                  <Typography variant='body2' sx={{ mb: 2 }}>
                    Par Statut :
                  </Typography>
                  <StatusBadge label='Actif' color='success' />
                  <StatusBadge label='Inactif' color='error' />
                  <StatusBadge label='Nouveau' color='warning' />
                </Grid>
                <Grid item xs={6} sx={{ borderLeft: '1px solid', borderColor: 'divider' }}>
                  <Typography variant='body2' sx={{ mb: 2 }}>
                    Meilleur Client VIP :
                  </Typography>
                  <Box className='flex items-center gap-2'>
                    <Avatar sx={{ bgcolor: 'warning.main', color: 'white' }}>
                      <Award />
                    </Avatar>
                    <Typography variant='h6' fontWeight='700'>
                      {data.topClient?.nom}
                    </Typography>
                  </Box>
                  <Typography variant='caption' color='primary' sx={{ display: 'block', mt: 2 }}>
                    CA : {data.topClient?.ca.toFixed(3)} DT
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

// --- SOUS-COMPOSANTS ---

const CardStats = ({ title, value, icon, color }) => (
  <Card sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
    <CardContent className='flex items-center gap-4'>
      <Avatar variant='rounded' sx={{ bgcolor: `${color}.lightOpacity`, color: `${color}.main` }}>
        {icon}
      </Avatar>
      <Box>
        <Typography variant='h5' sx={{ fontWeight: 700 }}>
          {value}
        </Typography>
        <Typography variant='caption' color='text.secondary'>
          {title}
        </Typography>
      </Box>
    </CardContent>
  </Card>
)

const ABCRow = ({ label, count, color }) => (
  <Box className='flex justify-between items-center'>
    <Typography variant='body2' fontWeight='600'>
      {label}
    </Typography>
    <Chip label={count} color={color} size='small' variant='tonal' sx={{ fontWeight: 800 }} />
  </Box>
)

const AlertRow = ({ label, value, color }) => (
  <TableRow hover>
    <TableCell sx={{ border: 0 }}>{label}</TableCell>
    <TableCell align='right' sx={{ border: 0, color: color || 'inherit', fontWeight: 700 }}>
      {value}
    </TableCell>
  </TableRow>
)

const StatusBadge = ({ label, color }) => (
  <Box className='flex items-center gap-2 mb-2'>
    <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: `var(--mui-palette-${color}-main)` }} />
    <Typography variant='caption' fontWeight='600'>
      {label}
    </Typography>
  </Box>
)

export default PortfolioDashboard
