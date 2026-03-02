'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

// Hook Imports
import { useTranslations } from '@/hooks/useTranslations'

// Component Imports
import DepotList from '@/components/depot/DepotList'
import DepotForm from '@/components/depot/DepotForm'
import DepotCard from '@/components/depot/DepotCard'
import CaissierManagement from '@/components/depot/CaissierManagement'
import TictaacDialog from '@/components/depot/TictaacDialog'

// Types
export type CaissierType = {
  id: string
  nom: string
  prenom: string
  poste: string
  telephone?: string
  email?: string
  dateEmbauche: string
  salaire?: number
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export type DepotType = {
  id: string
  typeDepot: 'comptoir' | 'vehicule'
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
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export type TictaacCredentials = {
  login: string
  password: string
}

// Dummy Data
export const caissiersData: CaissierType[] = [
  {
    id: '1',
    nom: 'Dupont',
    prenom: 'Jean',
    poste: 'Caissier Principal',
    telephone: '+33 6 12 34 56 78',
    email: 'jean.dupont@example.com',
    dateEmbauche: '2023-01-15',
    salaire: 2500,
    status: 'active',
    createdAt: '2023-01-15',
    updatedAt: '2024-06-24'
  },
  {
    id: '2',
    nom: 'Martin',
    prenom: 'Marie',
    poste: 'Caissier',
    telephone: '+33 6 98 76 54 32',
    email: 'marie.martin@example.com',
    dateEmbauche: '2023-03-10',
    salaire: 2200,
    status: 'active',
    createdAt: '2023-03-10',
    updatedAt: '2024-06-24'
  },
  {
    id: '3',
    nom: 'Dubois',
    prenom: 'Paul',
    poste: 'Caissier Adjoint',
    telephone: '+33 6 11 22 33 44',
    email: 'paul.dubois@example.com',
    dateEmbauche: '2023-06-01',
    salaire: 2000,
    status: 'inactive',
    createdAt: '2023-06-01',
    updatedAt: '2024-06-24'
  }
]

export const depotsData: DepotType[] = [
  {
    id: '1',
    typeDepot: 'comptoir',
    libelle: 'Dépôt Central Paris',
    dossier: 'DOSS-001',
    depotSource: 'SOURCE-001',
    clientEcart: 0,
    prixBSBR: true,
    prixVente: 150.0,
    tarif: 'STANDARD',
    adresse: '123 Rue de la Paix, 75001 Paris',
    caissiers: [caissiersData[0], caissiersData[1]],
    status: 'active',
    createdAt: '2024-01-01',
    updatedAt: '2024-06-24'
  },
  {
    id: '2',
    typeDepot: 'vehicule',
    libelle: 'Camion Livraison Nord',
    dossier: 'DOSS-002',
    depotSource: 'SOURCE-002',
    clientEcart: 0,
    prixBSBR: false,
    prixVente: 200.0,
    tarif: 'PREMIUM',
    idVeh: 'VEH-001',
    vehicule: 'Renault Master - AB-123-CD',
    typeDepotVehicule: 'Livraison',
    caissiers: [caissiersData[2]],
    status: 'active',
    createdAt: '2024-02-15',
    updatedAt: '2024-06-24'
  }
]

type ViewMode = 'list' | 'form' | 'card' | 'caissiers'

const DepotManagementPage = () => {
  // Translation hook - uses your existing structure with fallback to French
  const { t } = useTranslations()

  // States
  const [depots, setDepots] = useState<DepotType[]>(depotsData)
  const [caissiers, setCaissiers] = useState<CaissierType[]>(caissiersData)
  const [currentView, setCurrentView] = useState<ViewMode>('list')
  const [selectedDepot, setSelectedDepot] = useState<DepotType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [showTictaacDialog, setShowTictaacDialog] = useState(false)

  // Handlers
  const handleCreateDepot = () => {
    setSelectedDepot(null)
    setIsEditing(false)
    setCurrentView('form')
  }

  const handleEditDepot = (depot: DepotType) => {
    setSelectedDepot(depot)
    setIsEditing(true)
    setCurrentView('form')
  }

  const handleViewDepot = (depot: DepotType) => {
    setSelectedDepot(depot)
    setIsEditing(false)
    setCurrentView('card')
  }

  const handleSaveDepot = (depotData: Partial<DepotType>) => {
    if (isEditing && selectedDepot) {
      // Update existing depot
      setDepots(prev =>
        prev.map(depot =>
          depot.id === selectedDepot.id
            ? {
                ...depot,
                ...depotData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : depot
        )
      )
    } else {
      // Create new depot
      const newDepot: DepotType = {
        id: Date.now().toString(),
        typeDepot: 'comptoir',
        libelle: '',
        dossier: '',
        depotSource: '',
        clientEcart: 0,
        prixBSBR: false,
        prixVente: 0,
        tarif: 'STANDARD',
        caissiers: [],
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        ...depotData
      }

      setDepots(prev => [...prev, newDepot])
    }

    setCurrentView('list')
    setSelectedDepot(null)
  }

  const handleDeleteDepot = (depotId: string) => {
    if (window.confirm(t('message.confirmDelete'))) {
      setDepots(prev => prev.filter(depot => depot.id !== depotId))
    }
  }

  const handleToggleDepotStatus = (depotId: string) => {
    setDepots(prev =>
      prev.map(depot =>
        depot.id === depotId
          ? {
              ...depot,
              status: depot.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : depot
      )
    )
  }

  const handleManageCaissiers = () => {
    setCurrentView('caissiers')
  }

  const handleSaveCaissier = (caissierData: Partial<CaissierType>) => {
    if (caissierData.id) {
      // Update existing caissier
      setCaissiers(prev =>
        prev.map(caissier =>
          caissier.id === caissierData.id
            ? {
                ...caissier,
                ...caissierData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : caissier
        )
      )
    } else {
      // Create new caissier
      const newCaissier: CaissierType = {
        id: Date.now().toString(),
        nom: '',
        prenom: '',
        poste: '',
        dateEmbauche: new Date().toISOString().split('T')[0],
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        ...caissierData
      }

      setCaissiers(prev => [...prev, newCaissier])
    }
  }

  const handleDeleteCaissier = (caissierId: string) => {
    if (window.confirm(t('message.confirmDelete'))) {
      setCaissiers(prev => prev.filter(caissier => caissier.id !== caissierId))
    }
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedDepot(null)
    setIsEditing(false)
  }

  const handleSendToTictaac = (credentials: TictaacCredentials) => {
    // Simulate API call
    setTimeout(() => {
      alert(t('tictaac.success'))
      setShowTictaacDialog(false)
    }, 1000)
  }

  return (
    <>
      {/* Header Card - Only show for list view */}
      {currentView === 'list' && (
        <Card>
          <CardHeader
            title={<Typography variant='h4'>{t('depot.title')}</Typography>}
            subheader={<Typography variant='body2'>{t('depot.subtitle')}</Typography>}
            action={
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button variant='outlined' startIcon={<i className='tabler-users' />} onClick={handleManageCaissiers}>
                  {t('common.actions.manageCaissiers')}
                </Button>
                <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateDepot}>
                  {t('depot.newDepot')}
                </Button>
              </Box>
            }
          />
        </Card>
      )}

      {/* Content */}
      <Box sx={{ mt: currentView === 'list' ? 3 : 0 }}>
        {/* Depot List View */}
        {currentView === 'list' && (
          <DepotList
            depots={depots}
            onEdit={handleEditDepot}
            onView={handleViewDepot}
            onDelete={handleDeleteDepot}
            onToggleStatus={handleToggleDepotStatus}
            onSendToTictaac={() => setShowTictaacDialog(true)}
            t={t}
          />
        )}

        {/* Depot Form View */}
        {currentView === 'form' && (
          <DepotForm
            depot={selectedDepot}
            isEditing={isEditing}
            caissiers={caissiers}
            onSave={handleSaveDepot}
            onCancel={handleBackToList}
            t={t}
          />
        )}

        {/* Depot Card View */}
        {currentView === 'card' && selectedDepot && (
          <DepotCard
            depot={selectedDepot}
            onEdit={() => handleEditDepot(selectedDepot)}
            onBack={handleBackToList}
            onSendToTictaac={() => setShowTictaacDialog(true)}
            t={t}
          />
        )}

        {/* Caissiers Management View */}
        {currentView === 'caissiers' && (
          <CaissierManagement
            caissiers={caissiers}
            onSave={handleSaveCaissier}
            onDelete={handleDeleteCaissier}
            onBack={handleBackToList}
            t={t}
          />
        )}
      </Box>

      {/* TICTAAC PRO Dialog */}
      <TictaacDialog
        open={showTictaacDialog}
        onClose={() => setShowTictaacDialog(false)}
        onSend={handleSendToTictaac}
        t={t}
      />
    </>
  )
}

export default DepotManagementPage
