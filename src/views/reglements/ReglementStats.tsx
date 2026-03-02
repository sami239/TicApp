'use client'
import { Grid, Card, CardContent, Typography, Avatar, Box } from '@mui/material'

const ReglementStats = ({ groupedData }: { groupedData: any }) => {
  const types = Object.keys(groupedData)

  const getIcon = (type: string) => {
    if (type.includes('ESPECE')) return 'tabler-cash'
    if (type.includes('CHEQUE')) return 'tabler-credit-card'

    return 'tabler-wallet'
  }

  const getColor = (type: string) => {
    if (type.includes('ESPECE')) return 'success'
    if (type.includes('CHEQUE')) return 'warning'

    return 'info'
  }

  return (
    <Grid container spacing={6}>
      {types.map(type => (
        <Grid item xs={12} sm={6} md={3} key={type}>
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
            <CardContent className='flex items-center gap-4'>
              <Avatar
                variant='rounded'
                sx={{ bgcolor: `${getColor(type)}.lightOpacity`, color: `${getColor(type)}.main` }}
              >
                <i className={getIcon(type)} />
              </Avatar>
              <Box>
                <Typography variant='h6'>
                  {groupedData[type].toLocaleString('fr-TN', { minimumFractionDigits: 3 })} TND
                </Typography>
                <Typography variant='caption'>{type}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default ReglementStats
