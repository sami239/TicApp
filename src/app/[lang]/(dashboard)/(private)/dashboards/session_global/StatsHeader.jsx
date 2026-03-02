'use client'

import { Grid, Card, CardContent, Typography, Avatar, Box } from '@mui/material'

const StatsHeader = ({ stats, formatMoney }) => {
  // Calculs pour les nouvelles cartes
  const stockTotalGlobal = (stats?.totalStockCars || 0) + (stats?.totalStockDepot || 0)
  const panierMoyen = stats?.nbTickets > 0 ? stats?.totalCA / stats?.nbTickets : 0

  const cards = [
    {
      title: 'TOTAL VENTES',
      value: formatMoney(stats?.totalCA || 0),
      icon: 'tabler-currency-dollar',
      color: 'primary' // Couleur Violette
    },
    {
      title: 'BONS ÉMIS',
      value: `${stats?.nbTickets || 0} Ventes`,
      icon: 'tabler-ticket',
      color: 'success' // Couleur Verte
    },
    {
      title: 'PANIER MOYEN',
      value: formatMoney(panierMoyen),
      icon: 'tabler-shopping-bag',
      color: 'info' // Couleur Bleue
    },
    {
      title: 'STOCK DISPONIBLE',
      value: stockTotalGlobal.toLocaleString(),
      icon: 'tabler-building-broadcast-tower',
      color: 'warning' // Couleur Orange
    },
    {
      title: 'TOTAL CRÉDITS',
      value: formatMoney(stats?.totalCredit || 0),
      icon: 'tabler-credit-card-off',
      color: 'error' // Couleur Rouge
    }
  ]

  return (
    <Grid container spacing={6}>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={2.4} key={index}>
          <Card
            sx={{
              border: '1px solid',
              borderColor: theme => `${theme.palette[card.color].main}90`, // Bordure colorée semi-transparente
              bgcolor: 'transparent',
              borderRadius: '8px',
              boxShadow: 'none'
            }}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', p: '16px !important' }}>
              {/* Icône à gauche avec fond plein */}
              <Avatar
                variant='rounded'
                sx={{
                  bgcolor: `${card.color}.main`, // Fond de couleur vive
                  color: '#fff', // Icône blanche
                  width: 50,
                  height: 50,
                  mr: 3,
                  borderRadius: '6px'
                }}
              >
                <i className={card.icon} style={{ fontSize: '1.8rem' }} />
              </Avatar>

              {/* Texte à droite */}
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography
                  variant='caption'
                  sx={{
                    fontWeight: 900,
                    color: 'text.secondary',
                    textTransform: 'uppercase',
                    fontSize: '0.7rem',
                    letterSpacing: '0.5px',
                    lineHeight: 1.2
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  variant='h6'
                  sx={{
                    fontWeight: 900,
                    color: 'text.primary',
                    mt: 0.5,
                    fontSize: '1rem'
                  }}
                >
                  {card.value}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default StatsHeader
