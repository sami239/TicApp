// components/depot/DepotTypeSelector.tsx
'use client'

import { Grid, Typography, Paper, Box } from '@mui/material'

interface DepotTypeSelectorProps {
  selectedType: 'comptoir' | 'vehicule' | 'entrepot'
  onTypeChange: (type: 'comptoir' | 'vehicule' | 'entrepot') => void
  t: (key: string) => string
}

const depotTypesList = [
  { value: 'comptoir', label: 'Comptoir', icon: 'tabler-building-store' },
  { value: 'vehicule', label: 'Véhicule', icon: 'tabler-truck' },
  { value: 'entrepot', label: 'Entrepôt', icon: 'tabler-building-warehouse' }
]

const DepotTypeSelector = ({ selectedType, onTypeChange, t }: DepotTypeSelectorProps) => {
  const getDescription = (type: string) => {
    switch (type) {
      case 'comptoir':
        return 'Point de vente fixe avec caissiers dédiés'
      case 'vehicule':
        return 'Dépôt mobile avec véhicule de livraison'
      case 'entrepot':
        return 'Entrepôt de stockage et distribution'
      default:
        return ''
    }
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          {t('depot.typeDepot')} *
        </Typography>
        <Grid container spacing={2}>
          {depotTypesList.map(type => (
            <Grid item xs={12} md={4} key={type.value}>
              <Paper
                onClick={() => onTypeChange(type.value as 'comptoir' | 'vehicule' | 'entrepot')}
                sx={{
                  p: 3,
                  cursor: 'pointer',
                  border: selectedType === type.value ? '2px solid' : '1px solid',
                  borderColor: selectedType === type.value ? 'primary.main' : 'divider',
                  backgroundColor: selectedType === type.value ? 'action.selected' : 'background.paper',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'action.hover'
                  }
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: 2
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: selectedType === type.value ? 'primary.main' : 'grey.300',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: selectedType === type.value ? 'white' : 'grey.600'
                    }}
                  >
                    <i className={type.icon} style={{ fontSize: '32px' }} />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: selectedType === type.value ? 'primary.main' : 'text.primary',
                      fontWeight: selectedType === type.value ? 'bold' : 'medium'
                    }}
                  >
                    {t(`depot.${type.value}`)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" align="center">
                    {getDescription(type.value)}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </>
  )
}

export default DepotTypeSelector
