import { Grid, Card, CardContent, Typography, Box, Avatar } from '@mui/material'
import { Package, AlertCircle, CheckCircle } from 'lucide-react'

const InventoryStats = ({ data }) => {
  const totalItems = data.length
  const outOfStock = data.filter(i => i.actuel <= 0).length
  const healthyStock = data.filter(i => (i.actuel / i.initial) * 100 >= 50).length

  const stats = [
    { title: 'Articles Total', value: totalItems, icon: <Package />, color: 'primary' },
    { title: 'En Rupture', value: outOfStock, icon: <AlertCircle />, color: 'error' },
    { title: 'Stock Sain (>50%)', value: healthyStock, icon: <CheckCircle />, color: 'success' }
  ]

  return (
    <Grid container spacing={6}>
      {stats.map((item, index) => (
        <Grid item xs={12} sm={4} key={index}>
          <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Avatar
                variant='rounded'
                sx={{
                  bgcolor: `var(--mui-palette-${item.color}-lightOpacity)`,
                  color: `var(--mui-palette-${item.color}-main)`
                }}
              >
                {item.icon}
              </Avatar>
              <Box>
                <Typography variant='h5' sx={{ fontWeight: 600 }}>
                  {item.value}
                </Typography>
                <Typography variant='caption' color='text.secondary'>
                  {item.title}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default InventoryStats
