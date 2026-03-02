'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

// Component Imports
import VehicleList from '@/components/vehicle/VehicleList'
import VehicleForm from '@/components/vehicle/VehicleForm'
import VehicleCard from '@/components/vehicle/VehicleCard'

// Types
export type VehicleType = {
  id: string
  genre: string
  marque: string
  modele: string
  annee: string
  immatriculation: string
  carteGrise: string
  datePremiereMiseCirculation: string
  energie: 'Essence' | 'Diesel' | 'Hybride' | 'Électrique'
  kilometrageInitial: number
  kilometrageCompteur: number
  observation: string
  puissanceFiscale: number
  chevauxMecaniques: number
  dateAchat: string
  coutInitial: number
  valeurResiduelle: number
  pourcentage: number
  dureeVieUtile: number
  amortissementAnnuel: number
  amortissementCumule: number
  valeurComptableActuelle: number
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

// Dummy Data
export const vehiculesData: VehicleType[] = [
  {
    id: '1',
    genre: 'VEHICULE PARTICULIER',
    marque: 'Toyota',
    modele: 'Camry',
    annee: '2023',
    immatriculation: 'TUN-123-456',
    carteGrise: 'CG789456123',
    datePremiereMiseCirculation: '2023-01-15',
    energie: 'Essence',
    kilometrageInitial: 0,
    kilometrageCompteur: 15000,
    observation: 'Véhicule en excellent état, révisions à jour',
    puissanceFiscale: 8.0,
    chevauxMecaniques: 180.0,
    dateAchat: '2023-01-15',
    coutInitial: 45000.0,
    valeurResiduelle: 35000.0,
    pourcentage: 22.22,
    dureeVieUtile: 10,
    amortissementAnnuel: 4500.0,
    amortissementCumule: 9000.0,
    valeurComptableActuelle: 36000.0,
    status: 'active',
    createdAt: '2023-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: '2',
    genre: 'VEHICULE PARTICULIER',
    marque: 'BMW',
    modele: 'X5',
    annee: '2022',
    immatriculation: 'TUN-567-890',
    carteGrise: 'CG123789456',
    datePremiereMiseCirculation: '2022-03-20',
    energie: 'Diesel',
    kilometrageInitial: 0,
    kilometrageCompteur: 28500,
    observation: 'Véhicule de direction, usage mixte ville/autoroute',
    puissanceFiscale: 12.5,
    chevauxMecaniques: 265.0,
    dateAchat: '2022-03-20',
    coutInitial: 75000.0,
    valeurResiduelle: 55000.0,
    pourcentage: 26.67,
    dureeVieUtile: 12,
    amortissementAnnuel: 6250.0,
    amortissementCumule: 18750.0,
    valeurComptableActuelle: 56250.0,
    status: 'active',
    createdAt: '2022-03-20',
    updatedAt: '2024-02-10'
  },
  {
    id: '3',
    genre: 'VEHICULE PARTICULIER',
    marque: 'Mercedes',
    modele: 'C-Class',
    annee: '2023',
    immatriculation: 'TUN-234-567',
    carteGrise: 'CG456123789',
    datePremiereMiseCirculation: '2023-05-10',
    energie: 'Hybride',
    kilometrageInitial: 0,
    kilometrageCompteur: 12000,
    observation: 'Véhicule hybride, économique et écologique',
    puissanceFiscale: 10.0,
    chevauxMecaniques: 220.0,
    dateAchat: '2023-05-10',
    coutInitial: 65000.0,
    valeurResiduelle: 52000.0,
    pourcentage: 20.0,
    dureeVieUtile: 12,
    amortissementAnnuel: 5416.67,
    amortissementCumule: 8125.0,
    valeurComptableActuelle: 56875.0,
    status: 'active',
    createdAt: '2023-05-10',
    updatedAt: '2024-02-15'
  },
  {
    id: '4',
    genre: 'VEHICULE PARTICULIER',
    marque: 'Peugeot',
    modele: '308',
    annee: '2021',
    immatriculation: 'TUN-789-123',
    carteGrise: 'CG789456321',
    datePremiereMiseCirculation: '2021-08-15',
    energie: 'Essence',
    kilometrageInitial: 0,
    kilometrageCompteur: 45000,
    observation: 'Véhicule en fin de vie utile, à remplacer prochainement',
    puissanceFiscale: 7.0,
    chevauxMecaniques: 130.0,
    dateAchat: '2021-08-15',
    coutInitial: 28000.0,
    valeurResiduelle: 15000.0,
    pourcentage: 46.43,
    dureeVieUtile: 8,
    amortissementAnnuel: 3500.0,
    amortissementCumule: 10500.0,
    valeurComptableActuelle: 17500.0,
    status: 'inactive',
    createdAt: '2021-08-15',
    updatedAt: '2024-02-25'
  },
  {
    id: '5',
    genre: 'VEHICULE PARTICULIER',
    marque: 'Audi',
    modele: 'A4',
    annee: '2024',
    immatriculation: 'TUN-345-678',
    carteGrise: 'CG654321987',
    datePremiereMiseCirculation: '2024-01-10',
    energie: 'Électrique',
    kilometrageInitial: 0,
    kilometrageCompteur: 5200,
    observation: 'Véhicule électrique récent, autonomie 400km',
    puissanceFiscale: 11.0,
    chevauxMecaniques: 204.0,
    dateAchat: '2024-01-10',
    coutInitial: 55000.0,
    valeurResiduelle: 48000.0,
    pourcentage: 12.73,
    dureeVieUtile: 10,
    amortissementAnnuel: 5500.0,
    amortissementCumule: 2750.0,
    valeurComptableActuelle: 52250.0,
    status: 'active',
    createdAt: '2024-01-10',
    updatedAt: '2024-06-20'
  },
  {
    id: '6',
    genre: 'VEHICULE PARTICULIER',
    marque: 'Volkswagen',
    modele: 'Passat',
    annee: '2020',
    immatriculation: 'TUN-901-234',
    carteGrise: 'CG321987654',
    datePremiereMiseCirculation: '2020-09-25',
    energie: 'Diesel',
    kilometrageInitial: 0,
    kilometrageCompteur: 87500,
    observation: 'Véhicule commercial, kilométrage élevé',
    puissanceFiscale: 9.5,
    chevauxMecaniques: 150.0,
    dateAchat: '2020-09-25',
    coutInitial: 35000.0,
    valeurResiduelle: 18000.0,
    pourcentage: 48.57,
    dureeVieUtile: 10,
    amortissementAnnuel: 3500.0,
    amortissementCumule: 14000.0,
    valeurComptableActuelle: 21000.0,
    status: 'active',
    createdAt: '2020-09-25',
    updatedAt: '2024-03-12'
  }
]

type ViewMode = 'list' | 'form' | 'card'

const VehicleManagementPage = () => {
  // States
  const [vehicles, setVehicles] = useState<VehicleType[]>(vehiculesData)
  const [currentView, setCurrentView] = useState<ViewMode>('list')
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  // Handlers
  const handleCreateVehicle = () => {
    setSelectedVehicle(null)
    setIsEditing(false)
    setCurrentView('form')
  }

  const handleEditVehicle = (vehicle: VehicleType) => {
    setSelectedVehicle(vehicle)
    setIsEditing(true)
    setCurrentView('form')
  }

  const handleViewVehicle = (vehicle: VehicleType) => {
    setSelectedVehicle(vehicle)
    setIsEditing(false)
    setCurrentView('card')
  }

  const handleSaveVehicle = (vehicleData: Partial<VehicleType>) => {
    if (isEditing && selectedVehicle) {
      // Update existing vehicle
      setVehicles(prev =>
        prev.map(vehicle =>
          vehicle.id === selectedVehicle.id
            ? {
                ...vehicle,
                ...vehicleData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : vehicle
        )
      )
    } else {
      // Create new vehicle
      const newVehicle: VehicleType = {
        id: Date.now().toString(),
        genre: 'VEHICULE PARTICULIER',
        marque: '',
        modele: '',
        annee: '',
        immatriculation: '',
        carteGrise: '',
        datePremiereMiseCirculation: '',
        energie: 'Essence',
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
        amortissementAnnuel: 0,
        amortissementCumule: 0,
        valeurComptableActuelle: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        ...vehicleData
      }

      setVehicles(prev => [...prev, newVehicle])
    }

    setCurrentView('list')
    setSelectedVehicle(null)
  }

  const handleDeleteVehicle = (vehicleId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce véhicule ?')) {
      setVehicles(prev => prev.filter(vehicle => vehicle.id !== vehicleId))
    }
  }

  const handleToggleStatus = (vehicleId: string) => {
    setVehicles(prev =>
      prev.map(vehicle =>
        vehicle.id === vehicleId
          ? {
              ...vehicle,
              status: vehicle.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : vehicle
      )
    )
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedVehicle(null)
    setIsEditing(false)
  }

  return (
    <>
      {/* Header Card - Only show for list view */}
      {currentView === 'list' && (
        <Card>
          <CardHeader
            className='flex-wrap gap-x-4 gap-y-2'
            title={<Typography variant='h5'>Gestion des Véhicules</Typography>}
            subheader={<Typography variant='body2'>Gérez votre flotte de véhicules efficacement</Typography>}
            action={
              <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateVehicle}>
                Nouveau Véhicule
              </Button>
            }
          />
        </Card>
      )}

      {/* Content */}
      <Box className={currentView === 'list' ? 'mts-6' : ''}>
        {currentView === 'list' && (
          <VehicleList
            vehicles={vehicles}
            onEdit={handleEditVehicle}
            onView={handleViewVehicle}
            onDelete={handleDeleteVehicle}
            onToggleStatus={handleToggleStatus}
            onCreate={handleCreateVehicle}
          />
        )}

        {currentView === 'form' && (
          <VehicleForm
            vehicle={selectedVehicle}
            isEditing={isEditing}
            onSave={handleSaveVehicle}
            onCancel={handleBackToList}
          />
        )}

        {currentView === 'card' && selectedVehicle && (
          <VehicleCard
            vehicle={selectedVehicle}
            onEdit={() => handleEditVehicle(selectedVehicle)}
            onBack={handleBackToList}
          />
        )}
      </Box>
    </>
  )
}

export default VehicleManagementPage
