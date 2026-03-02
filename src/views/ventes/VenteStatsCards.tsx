'use client'
import { Grid, Card, CardContent, Typography, Avatar, Box, LinearProgress } from '@mui/material'

const VenteStatsCards = ({ totalRealise, caObj }: { totalRealise: number; caObj: string }) => {
  const months = [
    'janvier',
    'fevrier',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'aout',
    'septembre',
    'octobre',
    'novembre',
    'decembre'
  ]

  const currentMonth = months[new Date().getMonth()]

  let monthlyGoal = 0

  try {
    if (caObj) {
      const goals = JSON.parse(caObj)

      monthlyGoal = parseFloat(goals[currentMonth]) || 0
    }
  } catch (e) {
    monthlyGoal = 0
  }

  const percentage = monthlyGoal > 0 ? (totalRealise / monthlyGoal) * 100 : 0

  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={4}>
        <Card sx={{ border: '1px solid', borderColor: 'divider' }} elevation={0}>
          <CardContent className='flex items-center gap-4'>
            <Avatar variant='rounded' sx={{ bgcolor: 'primary.lightOpacity', color: 'primary.main' }}>
              <i className='tabler-currency-dollar' />
            </Avatar>
            <Box>
              <Typography variant='h5'>
                {totalRealise.toLocaleString('fr-TN', { minimumFractionDigits: 3 })} TND
              </Typography>
              <Typography variant='body2'>Total Réalisé (Période)</Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ border: '1px solid', borderColor: 'divider' }} elevation={0}>
          <CardContent className='flex items-center gap-4'>
            <Avatar variant='rounded' sx={{ bgcolor: 'info.lightOpacity', color: 'info.main' }}>
              <i className='tabler-target' />
            </Avatar>
            <Box>
              <Typography variant='h5'>{monthlyGoal.toLocaleString('fr-TN')} TND</Typography>
              <Typography variant='body2'>Objectif {currentMonth}</Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ border: '1px solid', borderColor: 'divider' }} elevation={0}>
          <CardContent>
            <Box className='flex justify-between mb-2'>
              <Typography variant='body2' fontWeight='medium'>
                Progression Objectif
              </Typography>
              <Typography variant='body2' color='primary' fontWeight='bold'>
                {percentage.toFixed(1)}%
              </Typography>
            </Box>
            <LinearProgress
              variant='determinate'
              value={percentage > 100 ? 100 : percentage}
              color={percentage >= 100 ? 'success' : 'primary'}
              sx={{ height: 8, borderRadius: 4 }}
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default VenteStatsCards
