'use client'

// Ajout de "Box" dans les imports
import { Grid, Card, CardContent, Typography, Avatar, Box } from '@mui/material'

const PlanStats = ({ data }: { data: any[] }) => {
  const stats = { annuler: 0, manquer: 0, accomplie: 0, nonPlanifier: 0, total: 0 }

  data.forEach(row => {
    row.json_data_ligne?.forEach((item: any) => {
      switch (item.statut) {
        case 'Annulée':
          stats.annuler++
          stats.total++
          break
        case 'Accomplie':
          stats.accomplie++
          stats.total++
          break
        case 'Non planifiée':
          stats.nonPlanifier++
          break
        default:
          stats.manquer++
          stats.total++
          break
      }
    })
  })

  const items = [
    { title: 'Accomplies', value: stats.accomplie, color: 'success', icon: 'tabler-circle-check' },
    { title: 'Annulées', value: stats.annuler, color: 'error', icon: 'tabler-circle-x' },
    { title: 'Manquées', value: stats.manquer, color: 'warning', icon: 'tabler-alert-circle' },
    { title: 'Total Planifié', value: stats.total, color: 'info', icon: 'tabler-calendar' }
  ]

  return (
    <Grid container spacing={6}>
      {items.map((item, i) => (
        <Grid item xs={12} sm={6} md={3} key={i}>
          {/* Correction ici : shadow='none' devient elevation={0} */}
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
            <CardContent className='flex items-center gap-4'>
              <Avatar
                variant='rounded'
                sx={{
                  bgcolor: `var(--mui-palette-${item.color}-lightOpacity)`,
                  color: `var(--mui-palette-${item.color}-main)`
                }}
              >
                <i className={item.icon} />
              </Avatar>
              <Box>
                <Typography variant='h5'>{item.value}</Typography>
                <Typography variant='body2'>{item.title}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default PlanStats
