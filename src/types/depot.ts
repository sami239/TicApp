// types/depot.ts
// Centralized type definitions for depot-related components

export interface CaissierType {
  id: string
  prenom: string
  nom: string
  poste: string
  status: string
}

export interface ReclamationType {
  id: string
  categorie: string
  observation: string
}

export interface DepotType {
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

export interface DepotFormProps {
  depot: DepotType | null
  isEditing: boolean
  caissiers: CaissierType[]
  onSave: (depot: Partial<DepotType>) => void
  onCancel: () => void
  t: (key: string, fallbackOrParams?: string | Record<string, any>, interpolationParams?: Record<string, any>) => string
}

// Common form component props
export interface BaseFormProps {
  t: (key: string, params?: any) => string
}

// Constants
export const DEPOT_TYPES = ['comptoir', 'vehicule', 'entrepot'] as const
export const DOSSIERS_LIST = ['DOSS-001', 'DOSS-002', 'DOSS-003', 'DOSS-004', 'DOSS-005'] as const
export const TARIFS_LIST = ['STANDARD', 'PREMIUM', 'VIP', 'DISCOUNT'] as const

export const VEHICLE_CATEGORIES = [
  { value: 'utilitaire', label: 'Utilitaire' },
  { value: 'camion', label: 'Camion' },
  { value: 'fourgon', label: 'Fourgon' },
  { value: 'berline', label: 'Berline' }
] as const

export const VEHICLE_TYPES = {
  utilitaire: ['Pickup', 'Van', 'Kangoo'],
  camion: ['Poids Lourd', 'Semi-remorque', '20T', '38T'],
  fourgon: ['Fourgon Frigorifique', 'Fourgon Standard', 'Fourgon Bâché'],
  berline: ['Berline Standard', 'Break', 'SUV']
} as const

export const ENTREPOT_TYPES = [
  { value: 'standard', label: 'Standard' },
  { value: 'frigorifique', label: 'Frigorifique' },
  { value: 'pharmaceutique', label: 'Pharmaceutique' },
  { value: 'dangereux', label: 'Matières dangereuses' }
] as const
