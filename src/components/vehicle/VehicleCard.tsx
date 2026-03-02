'use client'

// React Imports
import { useMemo } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Avatar from '@mui/material/Avatar'

// Types
import type { VehicleType } from '../../app/[lang]/(dashboard)/(private)/dashboards/liste-vehicule-av/page'

interface VehicleCardProps {
  vehicle: VehicleType
  onEdit: () => void
  onBack: () => void
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onEdit, onBack }) => {
  // Status color mapping using Vuexy colors
  const getStatusColor = (status: string) => {
    return status === 'active' ? 'success' : 'error'
  }

  // Energy type color mapping
  const getEnergieColor = (energie: string) => {
    switch (energie) {
      case 'Essence':
        return 'error'
      case 'Diesel':
        return 'warning'
      case 'Hybride':
        return 'success'
      case 'Électrique':
        return 'info'
      default:
        return 'default'
    }
  }

  // Mileage status
  const mileageStatus = useMemo(() => {
    const totalKm = vehicle.kilometrageCompteur - vehicle.kilometrageInitial

    if (totalKm > 100000) return { color: 'error' as const, label: 'Kilométrage élevé' }
    if (totalKm > 50000) return { color: 'warning' as const, label: 'Kilométrage moyen' }

    return { color: 'success' as const, label: 'Faible kilométrage' }
  }, [vehicle])

  // Vehicle age
  const vehicleAge = new Date().getFullYear() - parseInt(vehicle.annee)

  return (
    <Box>
      {/* Header with Actions - Vuexy styled */}
      <Card className='mbe-6 shadow-lg'>
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: 'primary.main', color: 'common.white', width: 56, height: 56 }}>
              <i className='tabler-car text-2xl' />
            </Avatar>
          }
          title={
            <Box>
              <Typography variant='h4' sx={{ color: 'text.primary', fontWeight: 600, mb: 0.5 }}>
                {vehicle.marque} {vehicle.modele}
              </Typography>
              <Typography variant='body1' sx={{ color: 'text.secondary' }}>
                {vehicle.annee} • {vehicle.immatriculation}
              </Typography>
            </Box>
          }
          action={
            <Box className='flex gap-3'>
              <Button
                variant='contained'
                color='primary'
                size='large'
                startIcon={<i className='tabler-edit' />}
                onClick={onEdit}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 3
                }}
              >
                Modifier
              </Button>
              <Button
                variant='outlined'
                color='secondary'
                size='large'
                startIcon={<i className='tabler-arrow-left' />}
                onClick={onBack}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 3
                }}
              >
                Retour
              </Button>
            </Box>
          }
          sx={{ pb: 3 }}
        />
      </Card>

      <Grid container spacing={6}>
        {/* Basic Information */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Informations Générales
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Genre
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.genre}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Statut
                    </Typography>
                    <Chip
                      size='medium'
                      label={vehicle.status === 'active' ? 'Actif' : 'Inactif'}
                      color={getStatusColor(vehicle.status)}
                      variant='tonal'
                      sx={{ fontWeight: 500, borderRadius: 2 }}
                    />
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Immatriculation
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 500 }}
                    >
                      {vehicle.immatriculation}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Carte Grise
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 500 }}
                    >
                      {vehicle.carteGrise || 'Non renseigné'}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Marque
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.marque}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Modèle
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.modele}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Année
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.annee}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Énergie
                    </Typography>
                    <Chip
                      size='medium'
                      label={vehicle.energie}
                      color={getEnergieColor(vehicle.energie)}
                      variant='tonal'
                      sx={{ fontWeight: 500, borderRadius: 2 }}
                    />
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Date première mise en circulation
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.datePremiereMiseCirculation
                        ? new Date(vehicle.datePremiereMiseCirculation).toLocaleDateString('fr-FR')
                        : 'Non renseigné'}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Date d'achat
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.dateAchat ? new Date(vehicle.dateAchat).toLocaleDateString('fr-FR') : 'Non renseigné'}
                    </Typography>
                  </Box>
                </Grid>

                {vehicle.observation && (
                  <Grid size={{ xs: 12 }}>
                    <Divider sx={{ my: 2, borderColor: 'divider' }} />
                    <Box>
                      <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                        Observations
                      </Typography>
                      <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 400, fontStyle: 'italic' }}>
                        {vehicle.observation}
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Résumé
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Box className='flex flex-col gap-4'>
                {/* Current Value */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'primary.lighter',
                    border: 1,
                    borderColor: 'primary.light'
                  }}
                >
                  <Typography variant='h3' sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
                    {vehicle.valeurComptableActuelle.toLocaleString()}€
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500, mb: 1 }}>
                    Valeur Actuelle
                  </Typography>
                  <Chip
                    size='small'
                    label='Valeur comptable'
                    color='primary'
                    sx={{ fontWeight: 500, borderRadius: 2 }}
                  />
                </Box>

                {/* Mileage */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: `${mileageStatus.color}.lighter`,
                    border: 1,
                    borderColor: `${mileageStatus.color}.light`
                  }}
                >
                  <Typography variant='h5' sx={{ fontWeight: 600, color: `${mileageStatus.color}.main`, mb: 1 }}>
                    {vehicle.kilometrageCompteur.toLocaleString()} km
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500, mb: 0.5 }}>
                    Kilométrage Actuel
                  </Typography>
                  <Chip
                    size='small'
                    label={mileageStatus.label}
                    color={mileageStatus.color}
                    sx={{ fontWeight: 500, borderRadius: 2 }}
                  />
                </Box>

                {/* Vehicle Age */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'info.lighter',
                    border: 1,
                    borderColor: 'info.light'
                  }}
                >
                  <Typography variant='h5' sx={{ fontWeight: 600, color: 'info.main', mb: 1 }}>
                    {vehicleAge} ans
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    Âge du véhicule
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Technical Specifications */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Caractéristiques Techniques
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'info.lighter',
                      border: 1,
                      borderColor: 'info.light'
                    }}
                  >
                    <Typography variant='h6' sx={{ fontWeight: 600, color: 'info.main' }}>
                      {vehicle.kilometrageInitial.toLocaleString()}
                    </Typography>
                    <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      Kilométrage Initial (km)
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'success.lighter',
                      border: 1,
                      borderColor: 'success.light'
                    }}
                  >
                    <Typography variant='h6' sx={{ fontWeight: 600, color: 'success.main' }}>
                      {vehicle.kilometrageCompteur.toLocaleString()}
                    </Typography>
                    <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      Kilométrage Compteur (km)
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Puissance Fiscale
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.puissanceFiscale} CV
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Chevaux Mécaniques
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.chevauxMecaniques} CH
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Divider sx={{ my: 2, borderColor: 'divider' }} />
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Distance Parcourue
                    </Typography>
                    <Typography variant='h6' sx={{ color: 'primary.main', fontWeight: 600 }}>
                      {(vehicle.kilometrageCompteur - vehicle.kilometrageInitial).toLocaleString()} km
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Financial Information */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Informations Financières
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Coût Initial
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'success.main', fontWeight: 600 }}>
                      {vehicle.coutInitial.toLocaleString()}€
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Valeur Résiduelle
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.valeurResiduelle.toLocaleString()}€
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Durée de Vie Utile
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {vehicle.dureeVieUtile} années
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Pourcentage d'Amortissement
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'warning.main', fontWeight: 600 }}>
                      {vehicle.pourcentage.toFixed(2)}%
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Divider sx={{ my: 2, borderColor: 'divider' }} />
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box>
                        <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                          Amortissement Annuel
                        </Typography>
                        <Typography variant='body1' sx={{ color: 'error.main', fontWeight: 600 }}>
                          {vehicle.amortissementAnnuel.toLocaleString()}€
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box>
                        <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                          Amortissement Cumulé
                        </Typography>
                        <Typography variant='body1' sx={{ color: 'error.main', fontWeight: 600 }}>
                          {vehicle.amortissementCumule.toLocaleString()}€
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Calculations */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Calculs Rapides
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 3,
                      borderRadius: 3,
                      bgcolor: 'warning.lighter',
                      border: 1,
                      borderColor: 'warning.light'
                    }}
                  >
                    <Typography variant='h5' sx={{ fontWeight: 600, color: 'warning.main', mb: 1 }}>
                      {(
                        (vehicle.coutInitial - vehicle.valeurComptableActuelle) /
                        Math.max(1, vehicle.kilometrageCompteur - vehicle.kilometrageInitial)
                      ).toFixed(2)}
                      €/km
                    </Typography>
                    <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      Coût par kilomètre
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Dépréciation Totale
                    </Typography>
                    <Typography variant='h6' sx={{ color: 'error.main', fontWeight: 600 }}>
                      -{(vehicle.coutInitial - vehicle.valeurComptableActuelle).toLocaleString()}€
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Ratio Valeur/Coût Initial
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'info.main', fontWeight: 600 }}>
                      {((vehicle.valeurComptableActuelle / vehicle.coutInitial) * 100).toFixed(1)}%
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Metadata */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Metadata
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Date de création
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(vehicle.createdAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Dernière modification
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(vehicle.updatedAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      ID Véhicule
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 500, fontSize: '0.9rem' }}
                    >
                      {vehicle.id}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default VehicleCard
