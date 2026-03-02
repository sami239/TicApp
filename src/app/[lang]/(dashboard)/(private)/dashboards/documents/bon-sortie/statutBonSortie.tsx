'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

interface DeliveryNoteStatsProps {
  onBack: () => void
}

// Mock statistics data
const mockStats = {
  totalDeliveryNotes: 245,
  deliveredNotes: 189,
  pendingNotes: 34,
  shippedNotes: 18,
  cancelledNotes: 4,
  averageDeliveryTime: 2.3, // en jours
  totalWeight: 1250.5, // kg
  totalPackages: 567,
  monthlyDeliveries: [
    { month: 'Jan', deliveries: 28, weight: 180.5, onTime: 85 },
    { month: 'Fév', deliveries: 35, weight: 220.3, onTime: 90 },
    { month: 'Mar', deliveries: 42, weight: 275.8, onTime: 88 },
    { month: 'Avr', deliveries: 38, weight: 195.2, onTime: 92 },
    { month: 'Mai', deliveries: 45, weight: 310.4, onTime: 87 },
    { month: 'Juin', deliveries: 57, weight: 358.9, onTime: 94 }
  ],
  topClients: [
    { name: 'SARL TechSolutions', deliveries: 23, weight: 125.8, onTime: 95 },
    { name: 'Global Services', deliveries: 18, weight: 98.5, onTime: 88 },
    { name: 'Entreprise Moderne', deliveries: 15, weight: 87.2, onTime: 92 },
    { name: 'Innovation Corp', deliveries: 12, weight: 65.3, onTime: 90 },
    { name: 'Digital Partners', deliveries: 10, weight: 45.7, onTime: 85 }
  ],
  deliveryTypes: {
    standard: { count: 156, percentage: 63.7 },
    express: { count: 67, percentage: 27.3 },
    retrait_magasin: { count: 22, percentage: 9.0 }
  },
  transporteurs: [
    { name: 'Transport Express', deliveries: 89, onTime: 92, weight: 445.2 },
    { name: 'Logistique Rapide', deliveries: 67, onTime: 88, weight: 334.7 },
    { name: 'Auto-livraison', deliveries: 45, onTime: 95, weight: 256.3 },
    { name: 'Livraison Plus', deliveries: 34, onTime: 85, weight: 189.8 },
    { name: 'Coursier Rapide', deliveries: 10, onTime: 90, weight: 24.5 }
  ]
}

const DeliveryNoteStats = ({ onBack }: DeliveryNoteStatsProps) => {
  const t = useT()

  // States
  const [selectedPeriod, setSelectedPeriod] = useState('6months')
  const [selectedYear, setSelectedYear] = useState('2024')

  // Helper functions
  const formatWeight = (weight: number) => {
    return `${weight.toFixed(1)} kg`
  }

  const getStatusColor = (status: string) => {
    const colors = {
      delivered: 'success',
      pending: 'warning',
      shipped: 'info',
      cancelled: 'error'
    }

    return colors[status as keyof typeof colors] || 'default'
  }

  const calculateDeliveryRate = () => {
    return Math.round((mockStats.deliveredNotes / mockStats.totalDeliveryNotes) * 100)
  }

  const calculateAverageOnTime = () => {
    const totalOnTime = mockStats.monthlyDeliveries.reduce((sum, month) => sum + month.onTime, 0)

    return Math.round(totalOnTime / mockStats.monthlyDeliveries.length)
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Typography variant='h4' className='font-bold'>
          Statistiques des Bons de Sortie
        </Typography>
        <Box className='flex gap-2'>
          <TextField
            select
            size='small'
            value={selectedPeriod}
            onChange={e => setSelectedPeriod(e.target.value)}
            label='Période'
            className='min-w-[120px]'
          >
            <MenuItem value='3months'>3 derniers mois</MenuItem>
            <MenuItem value='6months'>6 derniers mois</MenuItem>
            <MenuItem value='1year'>1 an</MenuItem>
            <MenuItem value='2years'>2 ans</MenuItem>
          </TextField>
          <TextField
            select
            size='small'
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            label='Année'
            className='min-w-[100px]'
          >
            <MenuItem value='2022'>2022</MenuItem>
            <MenuItem value='2023'>2023</MenuItem>
            <MenuItem value='2024'>2024</MenuItem>
          </TextField>
          <Button variant='outlined' startIcon={<i className='tabler-download' />}>
            Exporter
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Overview Cards */}
        <Grid size={{ xs: 12 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-primary-50 text-primary-600'>
                      <i className='tabler-truck text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {mockStats.totalDeliveryNotes}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        Total des bons de sortie
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-success-50 text-success-600'>
                      <i className='tabler-check text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {calculateDeliveryRate()}%
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        Taux de livraison
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-info-50 text-info-600'>
                      <i className='tabler-clock text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {mockStats.averageDeliveryTime}j
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        Délai moyen de livraison
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-warning-50 text-warning-600'>
                      <i className='tabler-percentage text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {calculateAverageOnTime()}%
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        Livraisons à temps
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Status Distribution */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title='Répartition par statut' />
            <CardContent>
              <Box className='space-y-4'>
                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label='Livré' color='success' variant='filled' />
                      <Typography variant='body2'>{mockStats.deliveredNotes} bons de sortie</Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {Math.round((mockStats.deliveredNotes / mockStats.totalDeliveryNotes) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={(mockStats.deliveredNotes / mockStats.totalDeliveryNotes) * 100}
                    color='success'
                    className='h-2 rounded'
                  />
                </Box>

                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label='En préparation' color='warning' variant='filled' />
                      <Typography variant='body2'>{mockStats.pendingNotes} bons de sortie</Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {Math.round((mockStats.pendingNotes / mockStats.totalDeliveryNotes) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={(mockStats.pendingNotes / mockStats.totalDeliveryNotes) * 100}
                    color='warning'
                    className='h-2 rounded'
                  />
                </Box>

                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label='Expédié' color='info' variant='filled' />
                      <Typography variant='body2'>{mockStats.shippedNotes} bons de sortie</Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {Math.round((mockStats.shippedNotes / mockStats.totalDeliveryNotes) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={(mockStats.shippedNotes / mockStats.totalDeliveryNotes) * 100}
                    color='info'
                    className='h-2 rounded'
                  />
                </Box>

                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label='Annulé' color='error' variant='filled' />
                      <Typography variant='body2'>{mockStats.cancelledNotes} bons de sortie</Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {Math.round((mockStats.cancelledNotes / mockStats.totalDeliveryNotes) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={(mockStats.cancelledNotes / mockStats.totalDeliveryNotes) * 100}
                    color='error'
                    className='h-2 rounded'
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Delivery Types */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title='Types de livraison' />
            <CardContent>
              <Box className='space-y-4'>
                {Object.entries(mockStats.deliveryTypes).map(([type, data]) => {
                  const typeLabels = {
                    standard: 'Livraison standard',
                    express: 'Livraison express',
                    retrait_magasin: 'Retrait en magasin'
                  }

                  return (
                    <Box key={type}>
                      <Box className='flex justify-between items-center mbe-2'>
                        <Typography variant='body2' className='font-medium'>
                          {typeLabels[type as keyof typeof typeLabels]}
                        </Typography>
                        <Box className='flex items-center gap-2'>
                          <Typography variant='body2' color='text.secondary'>
                            {data.count} livraisons
                          </Typography>
                          <Typography variant='body2' className='font-medium'>
                            {data.percentage}%
                          </Typography>
                        </Box>
                      </Box>
                      <LinearProgress variant='determinate' value={data.percentage} className='h-2 rounded' />
                    </Box>
                  )
                })}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Monthly Performance */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardHeader title='Performance mensuelle' />
            <CardContent>
              <Box className='space-y-4'>
                {mockStats.monthlyDeliveries.map((month, index) => (
                  <Box key={month.month} className='flex items-center gap-4'>
                    <Box className='min-w-[60px]'>
                      <Typography variant='body2' className='font-medium'>
                        {month.month}
                      </Typography>
                    </Box>
                    <Box className='flex-1'>
                      <LinearProgress
                        variant='determinate'
                        value={
                          (month.deliveries / Math.max(...mockStats.monthlyDeliveries.map(m => m.deliveries))) * 100
                        }
                        className='h-3 rounded'
                        color={month.onTime >= 90 ? 'success' : month.onTime >= 85 ? 'warning' : 'error'}
                      />
                    </Box>
                    <Box className='min-w-[200px] text-right'>
                      <Typography variant='body2' className='font-bold'>
                        {month.deliveries} livraisons
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {formatWeight(month.weight)} • {month.onTime}% à temps
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Clients */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title='Top 5 des clients' />
            <CardContent>
              <Box className='space-y-4'>
                {mockStats.topClients.map((client, index) => (
                  <Box key={client.name} className='flex items-center gap-4'>
                    <Box className='w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center'>
                      <Typography variant='body2' className='font-bold' color='primary'>
                        {index + 1}
                      </Typography>
                    </Box>
                    <Box className='flex-1'>
                      <Typography variant='body2' className='font-medium'>
                        {client.name}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {client.deliveries} livraisons • {formatWeight(client.weight)}
                      </Typography>
                    </Box>
                    <Box className='text-right'>
                      <Chip
                        size='small'
                        label={`${client.onTime}%`}
                        color={client.onTime >= 90 ? 'success' : client.onTime >= 85 ? 'warning' : 'error'}
                        variant='outlined'
                      />
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Transporteurs Performance */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title='Performance des transporteurs' />
            <CardContent>
              <Box className='space-y-4'>
                {mockStats.transporteurs.map((transporteur, index) => (
                  <Box key={transporteur.name}>
                    <Box className='flex justify-between items-center mbe-2'>
                      <Typography variant='body2' className='font-medium'>
                        {transporteur.name}
                      </Typography>
                      <Box className='flex items-center gap-2'>
                        <Typography variant='caption' color='text.secondary'>
                          {transporteur.deliveries} livraisons
                        </Typography>
                        <Chip
                          size='small'
                          label={`${transporteur.onTime}%`}
                          color={
                            transporteur.onTime >= 90 ? 'success' : transporteur.onTime >= 85 ? 'warning' : 'error'
                          }
                          variant='filled'
                        />
                      </Box>
                    </Box>
                    <Box className='flex items-center gap-2 mbe-1'>
                      <LinearProgress
                        variant='determinate'
                        value={
                          (transporteur.deliveries / Math.max(...mockStats.transporteurs.map(t => t.deliveries))) * 100
                        }
                        className='h-2 rounded flex-1'
                        color={transporteur.onTime >= 90 ? 'success' : transporteur.onTime >= 85 ? 'warning' : 'error'}
                      />
                      <Typography variant='caption' color='text.secondary'>
                        {formatWeight(transporteur.weight)}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Additional Metrics */}
        <Grid size={{ xs: 12 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Typography variant='h5' className='font-bold text-primary-600'>
                    {formatWeight(mockStats.totalWeight)}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Poids total livré
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Typography variant='h5' className='font-bold text-success-600'>
                    {mockStats.totalPackages}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Colis expédiés
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Typography variant='h5' className='font-bold text-info-600'>
                    {Math.round((mockStats.totalWeight / mockStats.totalPackages) * 10) / 10}kg
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Poids moyen/colis
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Typography variant='h5' className='font-bold text-warning-600'>
                    {Math.round(mockStats.totalDeliveryNotes / 6)}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Livraisons/mois
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  )
}

export default DeliveryNoteStats
