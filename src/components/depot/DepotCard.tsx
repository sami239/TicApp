// components/depot/DepotCard.tsx
'use client'

import { Card, CardHeader, CardContent, Typography, Button, Box, Grid, Chip, Divider, IconButton } from '@mui/material'

import type { DepotType } from '../../app/[lang]/(dashboard)/(private)/dashboards/depot/page'

interface DepotCardProps {
  depot: DepotType
  onEdit: () => void
  onBack: () => void
  onSendToTictaac: () => void
  t: (key: string) => string
}

const DepotCard = ({ depot, onEdit, onBack, t }: DepotCardProps) => {
  return (
    <Card>
      <CardHeader
        title={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton onClick={onBack}>
              <i className='tabler-arrow-left' />
            </IconButton>
            <Typography variant='h5'>{depot.libelle}</Typography>
            <Chip
              label={depot.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
              color={depot.status === 'active' ? 'success' : 'default'}
            />
          </Box>
        }
        action={
          <Button variant='contained' startIcon={<i className='tabler-edit' />} onClick={onEdit}>
            {t('common.actions.edit')}
          </Button>
        }
      />
      <CardContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant='subtitle2' color='text.secondary'>
              {t('depot.typeDepot')}
            </Typography>
            <Typography variant='body1' sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {depot.typeDepot === 'comptoir' ? (
                  <i className='tabler-building-store' style={{ color: '#1976d2' }} />
                ) : (
                  <i className='tabler-truck' style={{ color: '#9c27b0' }} />
                )}
                {depot.typeDepot === 'comptoir' ? t('depot.comptoir') : t('depot.vehicule')}
              </Box>
            </Typography>

            <Typography variant='subtitle2' color='text.secondary'>
              {t('depot.dossier')}
            </Typography>
            <Typography variant='body1' sx={{ mb: 2 }}>
              {depot.dossier}
            </Typography>

            <Typography variant='subtitle2' color='text.secondary'>
              {t('depot.prixVente')}
            </Typography>
            <Typography variant='body1' sx={{ mb: 2 }}>
              {depot.prixVente.toFixed(2)} €
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant='subtitle2' color='text.secondary'>
              {t('depot.tarif')}
            </Typography>
            <Typography variant='body1' sx={{ mb: 2 }}>
              {depot.tarif}
            </Typography>

            <Typography variant='subtitle2' color='text.secondary'>
              {t('depot.depotSource')}
            </Typography>
            <Typography variant='body1' sx={{ mb: 2 }}>
              {depot.depotSource}
            </Typography>

            <Typography variant='subtitle2' color='text.secondary'>
              {t('depot.prixBSBR')}
            </Typography>
            <Typography variant='body1' sx={{ mb: 2 }}>
              {depot.prixBSBR ? 'Oui' : 'Non'}
            </Typography>
          </Grid>

          {depot.typeDepot === 'vehicule' && (
            <>
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant='h6' sx={{ mb: 2 }}>
                  Informations Véhicule
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant='subtitle2' color='text.secondary'>
                  {t('depot.idVeh')}
                </Typography>
                <Typography variant='body1' sx={{ mb: 2 }}>
                  {depot.idVeh}
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant='subtitle2' color='text.secondary'>
                  {t('depot.vehicule')}
                </Typography>
                <Typography variant='body1' sx={{ mb: 2 }}>
                  {depot.vehicule}
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant='subtitle2' color='text.secondary'>
                  {t('depot.typeDepotVehicule')}
                </Typography>
                <Typography variant='body1' sx={{ mb: 2 }}>
                  {depot.typeDepotVehicule}
                </Typography>
              </Grid>
            </>
          )}

          {depot.typeDepot === 'comptoir' && depot.adresse && (
            <Grid item xs={12}>
              <Typography variant='subtitle2' color='text.secondary'>
                {t('depot.adresse')}
              </Typography>
              <Typography variant='body1' sx={{ mb: 2 }}>
                {depot.adresse}
              </Typography>
            </Grid>
          )}

          {/* Caissiers assignés */}
          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
            <Typography variant='h6' sx={{ mb: 2 }}>
              Caissiers Assignés ({depot.caissiers.length})
            </Typography>
            {depot.caissiers.length > 0 ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {depot.caissiers.map(caissier => (
                  <Chip
                    key={caissier.id}
                    label={`${caissier.prenom} ${caissier.nom} - ${caissier.poste}`}
                    variant='outlined'
                    color='primary'
                    icon={<i className='tabler-user' />}
                  />
                ))}
              </Box>
            ) : (
              <Typography variant='body2' color='text.secondary'>
                Aucun caissier assigné
              </Typography>
            )}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default DepotCard
