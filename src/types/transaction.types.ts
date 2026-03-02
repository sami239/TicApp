// types/transaction.types.ts
export interface SessionType {
  id: string
  libelle: string
  etat: 'Non clôturé' | 'Clôturé'
  dateOuverture: string
  heure: string
  cloture: string
  totalBS: number
  totalBR: number
  totalVente: number
  totalInventaire: number
  observation: string
  caissier: string
  kilometrage: number
  depotId: string
  depotNom: string
}

export interface TransactionDetailType {
  id: string
  ref: string
  designation: string
  prixU: number
  sortie: number
  retour: number
  vente: number
  inventaire: number
  ecart: number
  total: number
}

export interface ClientType {
  id: string
  nom: string
  email: string
  adresse: string
  telephone: string
}

export interface ArticleType {
  id: string
  designation: string
  reference: string
  stock: number
  uniteMesure: string
  emplacement: string
  poids: number
  prix: number
}

export interface DocumentFormData {
  numero: string
  date: string
  clientId: string
  clientNom: string
  clientEmail: string
  clientAdresse: string
  clientTelephone: string
  adresseLivraison: string
  transporteur: string
  numeroCommande: string
  status: string
  priorite: string
  typelivraison: string
  observations: string
  fraisTransport: number
}

export interface DocumentArticle {
  id: string
  articleId: string
  designation: string
  reference: string
  quantiteDemandee: number
  quantiteLivree: number
  quantiteStock: number
  uniteMesure: string
  emplacement: string
  numeroLot: string
  observations: string
}

export type DocumentType = 'bon_sortie' | 'bon_retour' | 'inventaire' | 'vente'
