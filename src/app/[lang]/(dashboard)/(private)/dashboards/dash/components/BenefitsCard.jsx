import { Card, CardContent, Typography, Box, Avatar, Divider, Stack } from '@mui/material'
import { TrendingUp, ShieldCheck } from 'lucide-react'

const BenefitsCard = ({ data }) => {
  const formatM = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      <CardContent>
        <Stack spacing={6}>
          {/* Section Revenus Bruts */}
          <Box display='flex' alignItems='center' gap={4}>
            <Avatar
              variant='rounded'
              sx={{
                bgcolor: 'primary.lightOpacity',
                color: 'primary.main',
                width: 48,
                height: 48,
                border: '1px solid',
                borderColor: 'primary.main'
              }}
            >
              <TrendingUp size={26} />
            </Avatar>
            <Box>
              <Typography
                variant='overline'
                sx={{ fontWeight: 800, color: 'text.secondary', lineHeight: 1, letterSpacing: '1px' }}
              >
                Revenus Bruts ~
              </Typography>
              <Typography variant='h4' sx={{ fontWeight: 900, color: 'primary.main', mt: 0.5 }}>
                {formatM(data?.brut)}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ borderStyle: 'dashed' }} />

          {/* Section Bénéfices Net */}
          <Box display='flex' alignItems='center' gap={4}>
            <Avatar
              variant='rounded'
              sx={{
                bgcolor: 'success.lightOpacity',
                color: 'success.main',
                width: 48,
                height: 48,
                border: '1px solid',
                borderColor: 'success.main'
              }}
            >
              <ShieldCheck size={26} />
            </Avatar>
            <Box>
              <Typography
                variant='overline'
                sx={{ fontWeight: 800, color: 'text.secondary', lineHeight: 1, letterSpacing: '1px' }}
              >
                Bénéfices Net
              </Typography>
              <Typography variant='h4' sx={{ fontWeight: 900, color: 'success.main', mt: 0.5 }}>
                {formatM(data?.net)}
              </Typography>
            </Box>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default BenefitsCard
