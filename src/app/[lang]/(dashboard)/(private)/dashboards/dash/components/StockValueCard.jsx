import { Card, CardHeader, CardContent, Typography, Box } from '@mui/material'

const StockValueCard = ({ data }) => (
  <Card
    sx={{
      bgcolor: '#079c4a',
      color: 'white',
      height: '100%',

      backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)'
    }}
  >
    <CardHeader
      title='VALEUR DU STOCK'
      titleTypographyProps={{
        variant: 'overline', // Style plus pro pour les titres de cartes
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
      {/* Section HT */}
      <Box display='flex' justifyContent='space-between' alignItems='center' mb={4}>
        <Typography
          variant='body2'
          sx={{
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.8)', // Légère transparence pour le label
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
        >
          Total HT
        </Typography>
        <Typography
          variant='h6'
          sx={{
            fontWeight: 800,
            textShadow: '0px 2px 4px rgba(0,0,0,0.1)' // Ombre légère pour détacher le chiffre
          }}
        >
          {(data?.totalHT || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
        </Typography>
      </Box>

      {/* Section TTC */}
      <Box
        display='flex'
        justifyContent='space-between'
        alignItems='center'
        sx={{
          p: 3,
          borderRadius: '8px',
          bgcolor: 'rgba(255,255,255,0.1)' // Fond subtil pour mettre en avant la valeur finale
        }}
      >
        <Typography
          variant='body1'
          sx={{
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
        >
          Total TTC
        </Typography>
        <Typography
          variant='h5'
          sx={{
            fontWeight: 900,
            fontSize: '1.6rem',
            letterSpacing: '-0.5px'
          }}
        >
          {(data?.totalTTC || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
        </Typography>
      </Box>
    </CardContent>
  </Card>
)

export default StockValueCard
