// types/index.ts
export type SessionType = {
  id: string
  date: string
  depotId: string
  depotNom: string
  caissier: string
  status: 'ouverte' | 'fermee' | 'en_attente'
  kimDebut: number
  kimFin: number
  totalKm: number
  totalBS: number
  totalBR: number
  totalVente: number
  inventaire: number
  observations: string
  dateOuverture: string
  dateFermeture?: string
}

export type BonSortieType = {
  id: string
  numero: string
  date: string
  sessionId: string
  depotSource: string
  depotDestination: string
  vehicule: string
  transporteur: string
  tarif: 'Public' | 'Revendeur' | 'Detaillant' | 'Proche' | 'Consommation familiale'
  articles: BonArticleType[]
  totalLignes: number
  observations: string
  status: 'brouillon' | 'confirme' | 'livre'
}

export type BonRetourType = {
  id: string
  numero: string
  date: string
  sessionId: string
  depotSource: string
  depotDestination: string
  articles: BonArticleType[]
  observations: string
  status: 'brouillon' | 'confirme'
}

export type BonArticleType = {
  id: string
  code: string
  designation: string
  quantite: number
  prixUnitaire: number
  remise: number
  total: number
}

// data/mockData.ts
export const mockDepots = [
  { id: 'DEP001', nom: 'Dépôt Principal' },
  { id: 'DEP002', nom: 'Dépôt Sfax' },
  { id: 'DEP003', nom: 'Dépôt Sousse' }
]

export const mockVehicules = [
  { id: 'VEH001', nom: '192TN203' },
  { id: 'VEH002', nom: '188TN156' },
  { id: 'VEH003', nom: '201TN089' }
]

export const mockTransporteurs = [
  { id: 'TRANS001', nom: 'Transport Express' },
  { id: 'TRANS002', nom: 'Livraison Rapide' },
  { id: 'TRANS003', nom: 'Distribution Plus' }
]

export const mockArticles = [
  {
    id: 'ART001',
    code: 'ART00001',
    designation: 'Kijkk',
    stockSrc: 100,
    stockDest: 50,
    prix: {
      Public: 1.2,
      Revendeur: 1.0,
      Detaillant: 0.95,
      Proche: 0.8,
      'Consommation familiale': 0.75
    }
  },
  {
    id: 'ART002',
    code: 'ART00002',
    designation: 'Produit Test',
    stockSrc: 75,
    stockDest: 25,
    prix: {
      Public: 2.5,
      Revendeur: 2.2,
      Detaillant: 2.1,
      Proche: 1.9,
      'Consommation familiale': 1.8
    }
  }
]

// utils/formatters.ts
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    minimumFractionDigits: 3
  }).format(amount)
}
