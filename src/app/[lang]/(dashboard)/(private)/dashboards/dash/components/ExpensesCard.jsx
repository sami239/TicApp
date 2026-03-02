import { Card, CardHeader, CardContent, Typography, Box, Stack } from '@mui/material'

const ExpensesCard = ({ data }) => (
  <Card
    sx={{
      bgcolor: '#e47712',
      color: 'white',
      height: '100%',

      backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)'
    }}
  >
    <CardHeader
      title='DÉPENSES'
      titleTypographyProps={{
        variant: 'overline',
        sx: {
          fontWeight: 900,
          color: 'rgba(255, 255, 255, 0.9)',
          letterSpacing: '1.5px',
          fontSize: '0.85rem'
        }
      }}
      sx={{
        textAlign: 'center',
        pb: 0,
        '& .MuiCardHeader-content': { borderBottom: '1px solid rgba(255,255,255,0.2)', pb: 2 }
      }}
    />

    <CardContent sx={{ pt: 6 }}>
      <Stack spacing={4}>
        {/* Dépenses Payées */}
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography
            variant='body2'
            sx={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.8)', textTransform: 'uppercase' }}
          >
            Payées
          </Typography>
          <Typography variant='h6' sx={{ fontWeight: 700 }}>
            {(data?.payees || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
          </Typography>
        </Box>

        {/* Dépenses Engagées */}
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography
            variant='body2'
            sx={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.8)', textTransform: 'uppercase' }}
          >
            Engagées
          </Typography>
          <Typography variant='h6' sx={{ fontWeight: 700 }}>
            {(data?.engagees || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
          </Typography>
        </Box>

        {/* Bloc Total (Mise en avant visuelle) */}
        <Box
          display='flex'
          justifyContent='space-between'
          alignItems='center'
          sx={{
            p: 3,
            borderRadius: '8px',
            bgcolor: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <Typography variant='body1' sx={{ fontWeight: 900, textTransform: 'uppercase' }}>
            Total
          </Typography>
          <Typography variant='h5' sx={{ fontWeight: 900, fontSize: '1.6rem' }}>
            {(data?.total || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
)

export default ExpensesCard
