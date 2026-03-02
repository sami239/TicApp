import { Card, CardHeader, CardContent, Typography, Box, Stack, Divider } from '@mui/material'

const IndirectsCard = ({ data }) => {
  const formatM = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })

  const items = [
    { label: "Pertes d'exploitation", value: data?.pertes || 0 },
    { label: 'Écart de caisse (+/-)', value: data?.ecartCaisse || 0 },
    { label: 'Autres retraits', value: data?.retrait || 0 },
    { label: 'Frais bancaires', value: data?.fraisBancaire || 0 },
    { label: "Écart d'inventaire (+/-)", value: data?.ecartInv || 0 },
    { label: 'Timbre fiscal Ventes', value: data?.timbreVte || 0 }
  ]

  return (
    <Card
      sx={{
        bgcolor: '#2f3349',
        color: 'white',
        height: '100%',
        boxShadow: '0 4px 20px 0 rgba(15, 20, 34, 0.4)',
        borderLeft: '4px solid #7367f0' // Touche vibrante Vuexy
      }}
    >
      <CardHeader
        title='CHARGES / REVENUS INDIRECTS'
        titleTypographyProps={{
          variant: 'overline',
          sx: {
            fontWeight: 900,
            color: 'rgba(255, 255, 255, 0.9)',
            letterSpacing: '1px',
            fontSize: '0.8rem'
          }
        }}
        sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}
      />

      <CardContent sx={{ pt: 4 }}>
        <Stack spacing={3}>
          {items.map((item, idx) => (
            <Box key={idx} display='flex' justifyContent='space-between' alignItems='center'>
              <Typography
                variant='caption'
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: 600,
                  fontSize: '0.75rem'
                }}
              >
                {item.label.toUpperCase()}
              </Typography>
              <Typography
                variant='body2'
                sx={{
                  fontWeight: 700,
                  fontFamily: 'monospace', // Plus lisible pour les listes de chiffres
                  color: item.value < 0 ? '#ea5455' : 'white' // Rouge si négatif
                }}
              >
                {formatM(item.value)}
              </Typography>
            </Box>
          ))}
        </Stack>

        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', my: 4 }} />

        <Box
          display='flex'
          justifyContent='space-between'
          alignItems='center'
          sx={{
            p: 2,
            borderRadius: '8px',
            bgcolor: 'rgba(115, 103, 240, 0.15)', // Fond violet subtil pour le total
            border: '1px solid rgba(115, 103, 240, 0.3)'
          }}
        >
          <Typography variant='subtitle2' sx={{ fontWeight: 900, color: 'primary.main' }}>
            TOTAL
          </Typography>
          <Typography variant='h5' sx={{ fontWeight: 900, color: 'primary.main' }}>
            {formatM(data?.totalIndirect || 0)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default IndirectsCard
