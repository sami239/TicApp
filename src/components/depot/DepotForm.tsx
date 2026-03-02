// components/depot/DepotForm.tsx - Fixed Main Component
'use client'

import { useState, useEffect } from 'react'

import { Card, CardHeader, CardContent, Typography, Button, Box, Grid, IconButton, Divider } from '@mui/material'

// Import all the separated components
import DepotTypeSelector from './DepotTypeSelector'
import BasicInfoForm from './BasicInfoForm'
import PricingConfigForm from './PricingConfigForm'
import LocationInfoForm from './LocationInfoForm'
import VehicleConfigForm from './VehicleConfigForm'
import EntrepotConfigForm from './EntrepotConfigForm'
import CashierSelector from './CashierSelector'

import type { ReclamationType } from './ReclamationModal'

// CaissierType interface
export interface CaissierType {
  id: string
  prenom: string
  nom: string
  poste: string
  status: string
}

// Main DepotType interface
interface DepotType {
  id?: string
  typeDepot: 'comptoir' | 'vehicule' | 'entrepot'
  libelle: string
  dossier: string
  depotSource: string
  clientEcart: number
  prixBSBR: boolean
  prixVente: number
  tarif: string
  adresse?: string
  idVeh?: string
  vehicule?: string
  typeDepotVehicule?: string
  caissiers: CaissierType[]
  reclamations?: ReclamationType[]

  // Vehicle specific fields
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

  // Entrepot specific fields
  capaciteStockage?: number
  typeEntrepot?: string
  gestionTemperature?: boolean
  gestionHumidite?: boolean
}

interface DepotFormProps {
  depot: DepotType | null
  isEditing: boolean
  caissiers: CaissierType[]
  onSave: (depot: Partial<DepotType>) => void
  onCancel: () => void
  t: (key: string, fallbackOrParams?: string | Record<string, any>, interpolationParams?: Record<string, any>) => string
}

const DepotForm = ({ depot, isEditing, caissiers, onSave, onCancel, t }: DepotFormProps) => {
  const [formData, setFormData] = useState<Partial<DepotType>>({
    typeDepot: 'comptoir',
    libelle: '',
    dossier: '',
    depotSource: '',
    clientEcart: 0,
    prixBSBR: false,
    prixVente: 0,
    tarif: 'STANDARD',
    adresse: '',
    idVeh: '',
    vehicule: '',
    typeDepotVehicule: '',
    caissiers: []
  })

  const [selectedCaissiers, setSelectedCaissiers] = useState<CaissierType[]>([])
  const [selectedReclamations, setSelectedReclamations] = useState<ReclamationType[]>([])

  useEffect(() => {
    if (depot && isEditing) {
      setFormData(depot)
      setSelectedCaissiers(depot.caissiers || [])
      setSelectedReclamations(depot.reclamations || [])
    } else if (!isEditing) {
      // Reset form for new depot creation
      setFormData({
        typeDepot: 'comptoir',
        libelle: '',
        dossier: '',
        depotSource: '',
        clientEcart: 0,
        prixBSBR: false,
        prixVente: 0,
        tarif: 'STANDARD',
        adresse: '',
        idVeh: '',
        vehicule: '',
        typeDepotVehicule: '',
        caissiers: []
      })
      setSelectedCaissiers([])
      setSelectedReclamations([])
    }
  }, [depot, isEditing])

  // FIXED: Add missing handleFormDataChange function
  const handleFormDataChange = (newData: Partial<DepotType>) => {
    setFormData(prev => ({ ...prev, ...newData }))
  }

  // FIXED: Add missing handleCaissierSelection function
  const handleCaissierSelection = (event: any, newValue: CaissierType[]) => {
    setSelectedCaissiers(newValue)
  }

  // FIXED: Add missing handleRemoveCaissier function
  const handleRemoveCaissier = (caissierId: string) => {
    setSelectedCaissiers(prev => prev.filter(c => c.id !== caissierId))
  }

  // FIXED: Add missing isFormValid function
  const isFormValid = () => {
    return formData.libelle && formData.dossier && formData.tarif
  }

  const handleSave = () => {
    const depotToSave = {
      ...formData,
      caissiers: selectedCaissiers,
      reclamations: selectedReclamations
    }

    onSave(depotToSave)
  }

  return (
    <>
      {/* Header Card */}
      <Card>
        <CardHeader
          title={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton onClick={onCancel}>
                <i className='tabler-arrow-left' />
              </IconButton>
              <Typography variant='h4'>{isEditing ? t('depot.editDepot') : t('depot.newDepot')}</Typography>
            </Box>
          }
        />
      </Card>

      {/* Form Card */}
      <Card sx={{ mt: 3 }}>
        <CardHeader
          title={<Typography variant='h5'>Informations du Dépôt</Typography>}
          subheader={<Typography variant='body2'>Configurez les détails de votre dépôt</Typography>}
        />
        <CardContent>
          <form
            onSubmit={e => {
              e.preventDefault()
              handleSave()
            }}
          >
            <Grid container spacing={3}>
              {/* Configuration de Base */}
              <Grid item xs={12}>
                <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
                  Configuration de Base
                </Typography>
              </Grid>

              {/* Depot Type Selector */}
              <DepotTypeSelector
                selectedType={formData.typeDepot as 'comptoir' | 'vehicule' | 'entrepot'}
                onTypeChange={type => handleFormDataChange({ typeDepot: type })}
                t={t}
              />

              {/* Divider */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
              </Grid>

              {/* Basic Information */}
              <BasicInfoForm
                formData={{
                  libelle: formData.libelle,
                  dossier: formData.dossier,
                  depotSource: formData.depotSource,
                  clientEcart: formData.clientEcart
                }}
                onDataChange={handleFormDataChange}
                t={t}
              />

              {/* Divider */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
              </Grid>

              {/* Pricing Configuration */}
              <PricingConfigForm
                formData={{
                  prixBSBR: formData.prixBSBR,
                  prixVente: formData.prixVente,
                  tarif: formData.tarif
                }}
                onDataChange={handleFormDataChange}
                t={t}
              />

              {/* Location Information for Comptoir and Entrepot */}
              {(formData.typeDepot === 'comptoir' || formData.typeDepot === 'entrepot') && (
                <>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                  </Grid>
                  <LocationInfoForm
                    formData={{ adresse: formData.adresse }}
                    onDataChange={handleFormDataChange}
                    t={t}
                  />
                </>
              )}

              {/* Vehicle Configuration */}
              {formData.typeDepot === 'vehicule' && (
                <>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                  </Grid>
                  <VehicleConfigForm
                    formData={formData}
                    selectedReclamations={selectedReclamations}
                    onDataChange={handleFormDataChange}
                    onReclamationChange={setSelectedReclamations}
                    t={t}
                  />
                </>
              )}

              {/* Entrepot Configuration */}
              {formData.typeDepot === 'entrepot' && (
                <>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                  </Grid>
                  <EntrepotConfigForm
                    formData={{
                      capaciteStockage: formData.capaciteStockage,
                      typeEntrepot: formData.typeEntrepot,
                      gestionTemperature: formData.gestionTemperature,
                      gestionHumidite: formData.gestionHumidite
                    }}
                    selectedReclamations={selectedReclamations}
                    onDataChange={handleFormDataChange}
                    onReclamationChange={setSelectedReclamations}
                    t={t}
                  />
                </>
              )}

              {/* Divider */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
              </Grid>

              {/* Cashier Management */}
              <CashierSelector
                selectedCaissiers={selectedCaissiers}
                availableCaissiers={caissiers}
                onSelectionChange={handleCaissierSelection}
                onRemoveCaissier={handleRemoveCaissier}
                t={t}
              />

              {/* Form Actions */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button variant='outlined' onClick={onCancel}>
                    {t('common.actions.cancel')}
                  </Button>
                  <Button type='submit' variant='contained' disabled={!isFormValid()}>
                    {isEditing ? t('common.actions.update') : t('common.actions.create')}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </>
  )
}

export default DepotForm
