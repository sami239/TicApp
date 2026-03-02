// components/depot/VehicleConfigForm.tsx
'use client'

import { useState } from 'react'

import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Tabs,
  Tab,
  Box,
  Typography,
  FormControlLabel,
  Checkbox
} from '@mui/material'

import ReclamationSelector from './ReclamationSelector'
import type { ReclamationType } from './ReclamationModal'

interface VehicleConfigFormProps {
  formData: {
    idVeh?: string
    vehicule?: string
    typeDepotVehicule?: string
    venteSelonStock?: boolean
    consulterPrixAchat?: boolean
    neModifiePrixVente?: boolean
    bloquerModificationVente?: boolean
    bloquerSuppressionVente?: boolean
    bloquerAjoutClient?: boolean
    bloquerModificationClient?: boolean
    bloquerSuppressionClient?: boolean
    geolocalisationAutoClient?: boolean
    geolocalisationParAdresse?: boolean
    geolocalisationAutoVente?: boolean
    modeDynamique?: boolean
    reglementEspaceSeulement?: boolean
    miseAJourListeClients?: boolean
    prixPublic?: boolean
    prixRevendeur?: boolean
    afficherBoutonRemise?: boolean
    avecHeureOuverture?: boolean
    heureOuverture?: string
    heureFermeture?: string
    possibiliteChoisirBLFacture?: boolean
    typeDocumentVente?: string
    timbreFiscale?: string
  }
  selectedReclamations: ReclamationType[]
  onDataChange: (data: Partial<VehicleConfigFormProps['formData']>) => void
  onReclamationChange: (reclamations: ReclamationType[]) => void
  t: (key: string) => string
}

const vehicleCategories = [
  { value: 'utilitaire', label: 'Utilitaire' },
  { value: 'camion', label: 'Camion' },
  { value: 'fourgon', label: 'Fourgon' },
  { value: 'berline', label: 'Berline' }
]

const vehicleTypes = {
  utilitaire: ['Pickup', 'Van', 'Kangoo'],
  camion: ['Poids Lourd', 'Semi-remorque', '20T', '38T'],
  fourgon: ['Fourgon Frigorifique', 'Fourgon Standard', 'Fourgon Bâché'],
  berline: ['Berline Standard', 'Break', 'SUV']
}

const TabPanel = ({ children, value, index, ...other }: any) => {
  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`vehicle-tabpanel-${index}`}
      aria-labelledby={`vehicle-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  )
}

const VehicleConfigForm = ({
  formData,
  selectedReclamations,
  onDataChange,
  onReclamationChange,
  t
}: VehicleConfigFormProps) => {
  const [vehicleTabValue, setVehicleTabValue] = useState(0)
  const [selectedVehicleCategory, setSelectedVehicleCategory] = useState('')

  const handleChange = (field: string, value: string | number | boolean) => {
    onDataChange({ [field]: value })
  }

  const handleVehicleCategoryChange = (category: string) => {
    setSelectedVehicleCategory(category)
    onDataChange({
      typeDepotVehicule: '', // Reset vehicle type when category changes
      vehicule: category
    })
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
          {t('vehicle.info')}
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <Paper sx={{ width: '100%' }}>
          <Tabs
            value={vehicleTabValue}
            onChange={(event, newValue) => setVehicleTabValue(newValue)}
            indicatorColor='primary'
            textColor='primary'
            variant='fullWidth'
          >
            <Tab label='Général' />
            <Tab label='Utilisation' />
            <Tab label='Impression' />
            <Tab label='Réclamations' />
          </Tabs>

          <Box sx={{ p: 3 }}>
            <TabPanel value={vehicleTabValue} index={0}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={t('depot.idVeh')}
                    value={formData.idVeh || ''}
                    onChange={e => handleChange('idVeh', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Catégorie Véhicule</InputLabel>
                    <Select
                      value={selectedVehicleCategory}
                      label='Catégorie Véhicule'
                      onChange={e => handleVehicleCategoryChange(e.target.value)}
                    >
                      {vehicleCategories.map(category => (
                        <MenuItem key={category.value} value={category.value}>
                          {category.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                {selectedVehicleCategory && (
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Type Véhicule</InputLabel>
                      <Select
                        value={formData.typeDepotVehicule || ''}
                        label='Type Véhicule'
                        onChange={e => handleChange('typeDepotVehicule', e.target.value)}
                      >
                        {vehicleTypes[selectedVehicleCategory as keyof typeof vehicleTypes]?.map(type => (
                          <MenuItem key={type} value={type}>
                            {type}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                )}
              </Grid>
            </TabPanel>

            <TabPanel value={vehicleTabValue} index={1}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.venteSelonStock || false}
                        onChange={e => handleChange('venteSelonStock', e.target.checked)}
                      />
                    }
                    label='Vente selon stock disponible'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.consulterPrixAchat || false}
                        onChange={e => handleChange('consulterPrixAchat', e.target.checked)}
                      />
                    }
                    label="Consulter prix d'achat"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.neModifiePrixVente || false}
                        onChange={e => handleChange('neModifiePrixVente', e.target.checked)}
                      />
                    }
                    label='Ne modifiez pas le prix de vente'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.bloquerModificationVente || false}
                        onChange={e => handleChange('bloquerModificationVente', e.target.checked)}
                      />
                    }
                    label='Bloquer modification Vente'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.bloquerSuppressionVente || false}
                        onChange={e => handleChange('bloquerSuppressionVente', e.target.checked)}
                      />
                    }
                    label='Bloquer suppression vente'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.bloquerAjoutClient || false}
                        onChange={e => handleChange('bloquerAjoutClient', e.target.checked)}
                      />
                    }
                    label='Bloquer Ajout client'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.bloquerModificationClient || false}
                        onChange={e => handleChange('bloquerModificationClient', e.target.checked)}
                      />
                    }
                    label='Bloquer modification client'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.bloquerSuppressionClient || false}
                        onChange={e => handleChange('bloquerSuppressionClient', e.target.checked)}
                      />
                    }
                    label='Bloquer suppression client'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.geolocalisationAutoClient || false}
                        onChange={e => handleChange('geolocalisationAutoClient', e.target.checked)}
                      />
                    }
                    label='Géolocalisation automatique (Client)'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.geolocalisationParAdresse || false}
                        onChange={e => handleChange('geolocalisationParAdresse', e.target.checked)}
                      />
                    }
                    label='Géolocalisation par adresse (Client)'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.geolocalisationAutoVente || false}
                        onChange={e => handleChange('geolocalisationAutoVente', e.target.checked)}
                      />
                    }
                    label='Géolocalisation automatique (Vente)'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.modeDynamique || false}
                        onChange={e => handleChange('modeDynamique', e.target.checked)}
                      />
                    }
                    label='Mode dynamique'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.reglementEspaceSeulement || false}
                        onChange={e => handleChange('reglementEspaceSeulement', e.target.checked)}
                      />
                    }
                    label='Règlement espèce seulement'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.miseAJourListeClients || false}
                        onChange={e => handleChange('miseAJourListeClients', e.target.checked)}
                      />
                    }
                    label='Mise à jour de la liste des clients à chaque connexion (SP)'
                  />
                </Grid>

                {/* Prix de vente par défaut section */}
                <Grid item xs={12}>
                  <Typography variant='subtitle2' sx={{ mt: 2, mb: 1 }}>
                    Prix de vente par défaut
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.prixPublic || false}
                        onChange={e => handleChange('prixPublic', e.target.checked)}
                      />
                    }
                    label='Prix Public'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.prixRevendeur || false}
                        onChange={e => handleChange('prixRevendeur', e.target.checked)}
                      />
                    }
                    label='Prix Revendeur'
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.afficherBoutonRemise || false}
                        onChange={e => handleChange('afficherBoutonRemise', e.target.checked)}
                      />
                    }
                    label='Afficher bouton remise'
                  />
                </Grid>

                {/* Time fields */}
                <Grid item xs={12} md={4}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.avecHeureOuverture || false}
                        onChange={e => handleChange('avecHeureOuverture', e.target.checked)}
                      />
                    }
                    label="Avec heure d'ouverture"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label='Ouverture'
                    type='time'
                    value={formData.heureOuverture || '16:25'}
                    onChange={e => handleChange('heureOuverture', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label='Fermeture'
                    type='time'
                    value={formData.heureFermeture || '16:25'}
                    onChange={e => handleChange('heureFermeture', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.possibiliteChoisirBLFacture || false}
                        onChange={e => handleChange('possibiliteChoisirBLFacture', e.target.checked)}
                      />
                    }
                    label='Possibilité de choisir entre BL ou Facture'
                  />
                </Grid>

                {/* Document type fields */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Type Document de vente'
                    value={formData.typeDocumentVente || ''}
                    onChange={e => handleChange('typeDocumentVente', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Timbre fiscale'
                    value={formData.timbreFiscale || ''}
                    onChange={e => handleChange('timbreFiscale', e.target.value)}
                  />
                </Grid>
              </Grid>
            </TabPanel>

            <TabPanel value={vehicleTabValue} index={2}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant='subtitle2' gutterBottom>
                    Configuration d&apos;impression
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Format d&apos;impression</InputLabel>
                    <Select label="Format d'impression">
                      <MenuItem value='A4'>A4</MenuItem>
                      <MenuItem value='A5'>A5</MenuItem>
                      <MenuItem value='Ticket'>Ticket</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </TabPanel>

            <TabPanel value={vehicleTabValue} index={3}>
              <ReclamationSelector
                selectedReclamations={selectedReclamations}
                onSelectionChange={onReclamationChange}
                t={t}
              />
            </TabPanel>
          </Box>
        </Paper>
      </Grid>
    </>
  )
}

export default VehicleConfigForm
