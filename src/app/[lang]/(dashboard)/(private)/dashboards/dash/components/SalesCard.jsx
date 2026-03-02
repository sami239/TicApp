import { Card, CardHeader, CardContent, Typography, Box, Divider, Stack } from '@mui/material'

const SalesCard = ({ data }) => (
  <Card
    sx={{
      bgcolor: '#5e50ee',
      color: 'white',
      height: '100%',

      backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)'
    }}
  >
    <CardHeader
      title='VENTES GLOBALES'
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
        {/* Section HT */}
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography
            variant='body2'
            sx={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.8)', textTransform: 'uppercase' }}
          >
            Total HT
          </Typography>
          <Typography variant='h6' sx={{ fontWeight: 700 }}>
            {(data?.totalHT || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
          </Typography>
        </Box>

        {/* Section TTC (Mise en avant) */}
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
            Total TTC
          </Typography>
          <Typography variant='h5' sx={{ fontWeight: 900, fontSize: '1.6rem' }}>
            {(data?.totalTTC || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
          </Typography>
        </Box>

        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />

        {/* Section Infos Secondaires (Crédit, Volume) */}
        <Stack direction='row' justifyContent='space-between'>
          <Box>
            <Typography variant='caption' sx={{ display: 'block', color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
              TOTAL CRÉDIT
            </Typography>
            <Typography variant='body2' sx={{ fontWeight: 800 }}>
              {(data?.totalCredit || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant='caption' sx={{ display: 'block', color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600 }}>
              NB. Ventes
            </Typography>
            <Typography variant='body2' sx={{ fontWeight: 800 }}>
              {data?.nbTickets || 0}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </CardContent>
  </Card>
)

export default SalesCard
