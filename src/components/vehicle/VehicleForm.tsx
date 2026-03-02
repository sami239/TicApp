'use client'

// React Imports
import React, { useState, useEffect } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'

import MenuItem from '@mui/material/MenuItem'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import InputAdornment from '@mui/material/InputAdornment'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Types
import type { VehicleType } from '../../app/[lang]/(dashboard)/(private)/dashboards/liste-vehicule-av/page'

interface VehicleFormProps {
  vehicle?: VehicleType | null
  isEditing: boolean
  onSave: (vehicleData: Partial<VehicleType>) => void
  onCancel: () => void
}

const VehicleForm: React.FC<VehicleFormProps> = ({ vehicle, isEditing, onSave, onCancel }) => {
  // Translation function with default FR fallbacks
  const t = (key: string, params?: Record<string, any>) => {
    const translations: Record<string, string> = {
      // Vehicle form translations
      'vehicle.form.edit.title': `Modifier ${params?.marque || ''} ${params?.modele || ''}`,
      'vehicle.form.create.title': 'Nouveau Véhicule',
      'vehicle.form.edit.subtitle': 'Modifiez les informations du véhicule',
      'vehicle.form.create.subtitle': 'Créez un nouveau véhicule dans votre flotte',
      'vehicle.form.tabs.general': 'Informations Générales',
      'vehicle.form.tabs.technical': 'Caractéristiques Techniques',
      'vehicle.form.tabs.depreciation': 'Amortissement',

      // Vehicle fields
      'vehicle.fields.genre': 'Genre',
      'vehicle.fields.status': 'Statut',
      'vehicle.fields.marque': 'Marque',
      'vehicle.fields.modele': 'Modèle',
      'vehicle.fields.annee': 'Année',
      'vehicle.fields.immatriculation': 'Immatriculation',
      'vehicle.fields.carteGrise': 'Carte Grise',
      'vehicle.fields.datePremiereMiseCirculation': 'Date première mise en circulation',
      'vehicle.fields.energie': 'Énergie',
      'vehicle.fields.observation': 'Observation',
      'vehicle.fields.kilometrageInitial': 'Kilométrage Initial',
      'vehicle.fields.kilometrageCompteur': 'Kilométrage de Compteur',
      'vehicle.fields.puissanceFiscale': 'Puissance Fiscale',
      'vehicle.fields.chevauxMecaniques': 'Chevaux Mécaniques',
      'vehicle.fields.dateAchat': "Date d'achat",
      'vehicle.fields.dureeVieUtile': 'Durée de Vie Utile',
      'vehicle.fields.coutInitial': 'Coût Initial',
      'vehicle.fields.valeurResiduelle': 'Valeur Résiduelle',

      // Vehicle placeholders
      'vehicle.placeholders.marque': 'Ex: Toyota, BMW, Mercedes',
      'vehicle.placeholders.modele': 'Ex: Camry, X5, C-Class',
      'vehicle.placeholders.annee': 'Ex: 2023',
      'vehicle.placeholders.immatriculation': 'Ex: TUN-123-456',
      'vehicle.placeholders.carteGrise': 'Ex: CG789456123',
      'vehicle.placeholders.observation': 'Notes et observations sur le véhicule...',

      // Energy types
      'vehicle.energy.essence': 'Essence',
      'vehicle.energy.diesel': 'Diesel',
      'vehicle.energy.hybride': 'Hybride',
      'vehicle.energy.electrique': 'Électrique',

      // Vehicle genre
      'vehicle.genre.particulier': 'VEHICULE PARTICULIER',
      'vehicle.genre.utilitaire': 'VEHICULE UTILITAIRE',
      'vehicle.genre.transport': 'VEHICULE DE TRANSPORT',

      // Units
      'vehicle.units.km': 'km',
      'vehicle.units.cv': 'CV',
      'vehicle.units.ch': 'CH',
      'vehicle.units.currency': 'TND',
      'vehicle.units.years': 'années',

      // Calculations
      'vehicle.calculations.title': 'Calculs Automatiques',
      'vehicle.calculations.amortissementAnnuel': 'Amortissement Annuel',
      'vehicle.calculations.pourcentageAmortissement': "Pourcentage d'Amortissement",
      'vehicle.calculations.amortissementTotal': 'Amortissement Total',

      // Actions
      'vehicle.actions.addEnergy': "Ajouter un nouveau type d'énergie",

      // Dialog
      'vehicle.dialog.addEnergy.title': "Ajouter un nouveau type d'énergie",
      'vehicle.dialog.addEnergy.label': "Nom du type d'énergie",
      'vehicle.dialog.addEnergy.placeholder': 'Ex: GPL, Hydrogène, Bioéthanol...',
      'vehicle.dialog.addEnergy.error.duplicate': "Ce type d'énergie existe déjà",

      // Common translations
      'common.status.active': 'Actif',
      'common.status.inactive': 'Inactif',
      'common.actions.back': 'Retour',
      'common.actions.cancel': 'Annuler',
      'common.actions.create': 'Créer',
      'common.actions.update': 'Mettre à jour',
      'common.actions.add': 'Ajouter'
    }

    // Replace parameters in translation string
    let translation = translations[key] || key

    if (params) {
      Object.keys(params).forEach(param => {
        translation = translation.replace(`{${param}}`, params[param])
      })
    }

    return translation
  }

  const [activeTab, setActiveTab] = useState(0)

  const [energyTypes, setEnergyTypes] = useState([
    t('vehicle.energy.essence'),
    t('vehicle.energy.diesel'),
    t('vehicle.energy.hybride'),
    t('vehicle.energy.electrique')
  ])

  const [newEnergyDialog, setNewEnergyDialog] = useState(false)
  const [newEnergyName, setNewEnergyName] = useState('')

  const [formData, setFormData] = useState<Partial<VehicleType>>({
    genre: 'VEHICULE PARTICULIER',
    marque: '',
    modele: '',
    annee: '',
    immatriculation: '',
    carteGrise: '',
    datePremiereMiseCirculation: '',

    // energie: t('vehicle.energy.essence'),
    kilometrageInitial: 0,
    kilometrageCompteur: 0,
    observation: '',
    puissanceFiscale: 0,
    chevauxMecaniques: 0,
    dateAchat: '',
    coutInitial: 0,
    valeurResiduelle: 0,
    pourcentage: 0,
    dureeVieUtile: 0,
    status: 'active'
  })

  // Initialize form data
  useEffect(() => {
    if (vehicle && isEditing) {
      setFormData(vehicle)
    }
  }, [vehicle, isEditing])

  // Calculate amortissement values
  useEffect(() => {
    if (formData.coutInitial && formData.dureeVieUtile && formData.valeurResiduelle !== undefined) {
      const amortissementAnnuel = (formData.coutInitial - formData.valeurResiduelle) / formData.dureeVieUtile
      const pourcentage = ((formData.coutInitial - formData.valeurResiduelle) / formData.coutInitial) * 100

      setFormData(prev => ({
        ...prev,
        amortissementAnnuel,
        pourcentage
      }))
    }
  }, [formData.coutInitial, formData.valeurResiduelle, formData.dureeVieUtile])

  const handleInputChange = (field: keyof VehicleType, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue)
  }

  const handleAddNewEnergy = () => {
    setNewEnergyDialog(true)
  }

  const handleSaveNewEnergy = () => {
    if (newEnergyName.trim() && !energyTypes.includes(newEnergyName.trim())) {
      const updatedEnergyTypes = [...energyTypes, newEnergyName.trim()]

      setEnergyTypes(updatedEnergyTypes)

      //  setFormData(prev => ({ ...prev, energie: newEnergyName.trim() }))
      setNewEnergyName('')
      setNewEnergyDialog(false)
    }
  }

  const handleCancelNewEnergy = () => {
    setNewEnergyName('')
    setNewEnergyDialog(false)
  }

  return (
    <>
      {/* Form Header */}
      <Card>
        <CardHeader
          title={
            <Typography variant='h5'>
              {isEditing
                ? t('vehicle.form.edit.title', { marque: vehicle?.marque, modele: vehicle?.modele })
                : t('vehicle.form.create.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2'>
              {isEditing ? t('vehicle.form.edit.subtitle') : t('vehicle.form.create.subtitle')}
            </Typography>
          }
          action={
            <div className='flex gap-4'>
              <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={onCancel}>
                {t('common.actions.back')}
              </Button>
            </div>
          }
        />
      </Card>

      {/* Form Content */}
      <Card className='mts-6'>
        <form onSubmit={handleSubmit}>
          {/* Tabs Navigation */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={activeTab} onChange={handleTabChange} variant='fullWidth'>
              <Tab
                label={
                  <div className='flex items-center gap-2'>
                    <i className='tabler-info-circle' />
                    {t('vehicle.form.tabs.general')}
                  </div>
                }
              />
              <Tab
                label={
                  <div className='flex items-center gap-2'>
                    <i className='tabler-settings' />
                    {t('vehicle.form.tabs.technical')}
                  </div>
                }
              />
              <Tab
                label={
                  <div className='flex items-center gap-2'>
                    <i className='tabler-calendar' />
                    {t('vehicle.form.tabs.depreciation')}
                  </div>
                }
              />
            </Tabs>
          </Box>

          <CardContent>
            {/* General Information Tab */}
            {activeTab === 0 && (
              <Grid container spacing={6}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    select
                    label={t('vehicle.fields.genre')}
                    value={formData.genre || ''}
                    onChange={e => handleInputChange('genre', e.target.value)}
                    required
                  >
                    <MenuItem value='VEHICULE PARTICULIER'>{t('vehicle.genre.particulier')}</MenuItem>
                    <MenuItem value='VEHICULE UTILITAIRE'>{t('vehicle.genre.utilitaire')}</MenuItem>
                    <MenuItem value='VEHICULE DE TRANSPORT'>{t('vehicle.genre.transport')}</MenuItem>
                  </CustomTextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    select
                    label={t('vehicle.fields.status')}
                    value={formData.status || ''}
                    onChange={e => handleInputChange('status', e.target.value)}
                  >
                    <MenuItem value='active'>{t('common.status.active')}</MenuItem>
                    <MenuItem value='inactive'>{t('common.status.inactive')}</MenuItem>
                  </CustomTextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    label={t('vehicle.fields.marque')}
                    value={formData.marque || ''}
                    onChange={e => handleInputChange('marque', e.target.value)}
                    required
                    placeholder={t('vehicle.placeholders.marque')}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    label={t('vehicle.fields.modele')}
                    value={formData.modele || ''}
                    onChange={e => handleInputChange('modele', e.target.value)}
                    required
                    placeholder={t('vehicle.placeholders.modele')}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    label={t('vehicle.fields.annee')}
                    value={formData.annee || ''}
                    onChange={e => handleInputChange('annee', e.target.value)}
                    required
                    placeholder={t('vehicle.placeholders.annee')}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    label={t('vehicle.fields.immatriculation')}
                    value={formData.immatriculation || ''}
                    onChange={e => handleInputChange('immatriculation', e.target.value)}
                    required
                    placeholder={t('vehicle.placeholders.immatriculation')}
                    InputProps={{
                      style: { fontFamily: 'monospace' }
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    label={t('vehicle.fields.carteGrise')}
                    value={formData.carteGrise || ''}
                    onChange={e => handleInputChange('carteGrise', e.target.value)}
                    placeholder={t('vehicle.placeholders.carteGrise')}
                    InputProps={{
                      style: { fontFamily: 'monospace' }
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='date'
                    label={t('vehicle.fields.datePremiereMiseCirculation')}
                    value={formData.datePremiereMiseCirculation || ''}
                    onChange={e => handleInputChange('datePremiereMiseCirculation', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'stretch' }}>
                    <CustomTextField
                      fullWidth
                      select
                      label={t('vehicle.fields.energie')}
                      value={formData.energie || ''}
                      onChange={e => handleInputChange('energie', e.target.value)}
                    >
                      {energyTypes.map(energy => (
                        <MenuItem key={energy} value={energy}>
                          {energy}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                    <Button
                      variant='outlined'
                      size='small'
                      onClick={handleAddNewEnergy}
                      sx={{ minWidth: 'auto', px: 3, height: 'auto', mt: 4.8 }}
                      title={t('vehicle.actions.addEnergy')}
                    >
                      <i className='tabler-plus text-sm' />
                    </Button>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <CustomTextField
                    fullWidth
                    multiline
                    rows={3}
                    label={t('vehicle.fields.observation')}
                    value={formData.observation || ''}
                    onChange={e => handleInputChange('observation', e.target.value)}
                    placeholder={t('vehicle.placeholders.observation')}
                  />
                </Grid>
              </Grid>
            )}

            {/* Technical Characteristics Tab */}
            {activeTab === 1 && (
              <Grid container spacing={6}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.kilometrageInitial')}
                    value={formData.kilometrageInitial || 0}
                    onChange={e => handleInputChange('kilometrageInitial', parseInt(e.target.value) || 0)}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.km')}</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.kilometrageCompteur')}
                    value={formData.kilometrageCompteur || 0}
                    onChange={e => handleInputChange('kilometrageCompteur', parseInt(e.target.value) || 0)}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.km')}</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.puissanceFiscale')}
                    value={formData.puissanceFiscale || 0}
                    onChange={e => handleInputChange('puissanceFiscale', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.cv')}</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.chevauxMecaniques')}
                    value={formData.chevauxMecaniques || 0}
                    onChange={e => handleInputChange('chevauxMecaniques', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.ch')}</InputAdornment>
                    }}
                  />
                </Grid>
              </Grid>
            )}

            {/* Amortissement Tab */}
            {activeTab === 2 && (
              <Grid container spacing={6}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='date'
                    label={t('vehicle.fields.dateAchat')}
                    value={formData.dateAchat || ''}
                    onChange={e => handleInputChange('dateAchat', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.dureeVieUtile')}
                    value={formData.dureeVieUtile || 0}
                    onChange={e => handleInputChange('dureeVieUtile', parseInt(e.target.value) || 0)}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.years')}</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.coutInitial')}
                    value={formData.coutInitial || 0}
                    onChange={e => handleInputChange('coutInitial', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.currency')}</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={t('vehicle.fields.valeurResiduelle')}
                    value={formData.valeurResiduelle || 0}
                    onChange={e => handleInputChange('valeurResiduelle', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>{t('vehicle.units.currency')}</InputAdornment>
                    }}
                  />
                </Grid>

                {/* Calculated Values */}
                {formData.coutInitial && formData.dureeVieUtile && (
                  <Grid size={{ xs: 12 }}>
                    <Card variant='outlined' className='mts-6'>
                      <CardHeader
                        title={
                          <Typography variant='h6' className='flex items-center gap-2'>
                            <i className='tabler-calculator' />
                            {t('vehicle.calculations.title')}
                          </Typography>
                        }
                      />
                      <CardContent>
                        <Grid container spacing={4}>
                          <Grid size={{ xs: 12, md: 4 }}>
                            <div className='text-center p-4 border rounded'>
                              <Typography variant='h6' color='primary'>
                                {formData.amortissementAnnuel?.toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2
                                })}
                                {t('vehicle.units.currency')}
                              </Typography>
                              <Typography variant='body2' color='text.secondary'>
                                {t('vehicle.calculations.amortissementAnnuel')}
                              </Typography>
                            </div>
                          </Grid>

                          <Grid size={{ xs: 12, md: 4 }}>
                            <div className='text-center p-4 border rounded'>
                              <Typography variant='h6' color='warning.main'>
                                {formData.pourcentage?.toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2
                                })}
                                %
                              </Typography>
                              <Typography variant='body2' color='text.secondary'>
                                {t('vehicle.calculations.pourcentageAmortissement')}
                              </Typography>
                            </div>
                          </Grid>

                          <Grid size={{ xs: 12, md: 4 }}>
                            <div className='text-center p-4 border rounded'>
                              <Typography variant='h6' color='success.main'>
                                {((formData.coutInitial || 0) - (formData.valeurResiduelle || 0)).toLocaleString(
                                  undefined,
                                  {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                  }
                                )}
                                {t('vehicle.units.currency')}
                              </Typography>
                              <Typography variant='body2' color='text.secondary'>
                                {t('vehicle.calculations.amortissementTotal')}
                              </Typography>
                            </div>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
              </Grid>
            )}
          </CardContent>

          {/* Form Actions */}
          <CardContent className='flex items-center justify-end gap-4 border-bs'>
            <Button variant='outlined' startIcon={<i className='tabler-x' />} onClick={onCancel}>
              {t('common.actions.cancel')}
            </Button>
            <Button
              type='submit'
              variant='contained'
              startIcon={<i className='tabler-device-floppy' />}
              disabled={!formData.marque || !formData.modele || !formData.immatriculation}
            >
              {isEditing ? t('common.actions.update') : t('common.actions.create')}
            </Button>
          </CardContent>
        </form>
      </Card>

      {/* New Energy Dialog */}
      <Dialog open={newEnergyDialog} onClose={handleCancelNewEnergy} maxWidth='sm' fullWidth>
        <DialogTitle>
          <Typography variant='h6' className='flex items-center gap-2'>
            <i className='tabler-gas-station' />
            {t('vehicle.dialog.addEnergy.title')}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <CustomTextField
            fullWidth
            label={t('vehicle.dialog.addEnergy.label')}
            value={newEnergyName}
            onChange={e => setNewEnergyName(e.target.value)}
            placeholder={t('vehicle.dialog.addEnergy.placeholder')}
            autoFocus
            margin='normal'
            onKeyPress={e => {
              if (e.key === 'Enter') {
                handleSaveNewEnergy()
              }
            }}
          />
          {newEnergyName.trim() && energyTypes.includes(newEnergyName.trim()) && (
            <Typography variant='body2' color='error' sx={{ mt: 1 }}>
              {t('vehicle.dialog.addEnergy.error.duplicate')}
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={handleCancelNewEnergy} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>
          <Button
            onClick={handleSaveNewEnergy}
            variant='contained'
            startIcon={<i className='tabler-check' />}
            disabled={!newEnergyName.trim() || energyTypes.includes(newEnergyName.trim())}
          >
            {t('common.actions.add')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default VehicleForm
