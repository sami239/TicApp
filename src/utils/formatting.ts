// utils/formatting.ts
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    minimumFractionDigits: 3
  }).format(amount)
}

export const formatNumber = (num: number): string => {
  return num.toFixed(2)
}

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('fr-FR')
}

export const formatDateTime = (date: string): string => {
  return new Date(date).toLocaleString('fr-FR')
}

// utils/document.config.ts
import type { DocumentType } from '../types/transaction.types'

export interface DocumentConfig {
  title: string
  icon: string
  color: 'success' | 'warning' | 'primary' | 'info'
  borderColor: string
  bgColor: string
  statusOptions: Array<{ value: string; label: string }>
  requiresClient: boolean
  requiresTransport: boolean
  quantityLabel: string
}

export const getDocumentConfig = (type: DocumentType): DocumentConfig => {
  const configs: Record<DocumentType, DocumentConfig> = {
    bon_sortie: {
      title: 'Bon de Sortie',
      icon: 'tabler-truck-delivery',
      color: 'success',
      borderColor: 'success.main',
      bgColor: 'success.50',
      requiresClient: true,
      requiresTransport: true,
      quantityLabel: 'Quantité à sortir',
      statusOptions: [
        { value: 'preparation', label: 'En préparation' },
        { value: 'pret', label: 'Prêt' },
        { value: 'expedie', label: 'Expédié' },
        { value: 'livre', label: 'Livré' },
        { value: 'annule', label: 'Annulé' }
      ]
    },
    bon_retour: {
      title: 'Bon de Retour',
      icon: 'tabler-truck-return',
      color: 'warning',
      borderColor: 'warning.main',
      bgColor: 'warning.50',
      requiresClient: true,
      requiresTransport: false,
      quantityLabel: 'Quantité retournée',
      statusOptions: [
        { value: 'reception', label: 'En réception' },
        { value: 'controle', label: 'En contrôle' },
        { value: 'valide', label: 'Validé' },
        { value: 'refuse', label: 'Refusé' },
        { value: 'annule', label: 'Annulé' }
      ]
    },
    vente: {
      title: 'Vente',
      icon: 'tabler-shopping-cart',
      color: 'primary',
      borderColor: 'primary.main',
      bgColor: 'primary.50',
      requiresClient: true,
      requiresTransport: true,
      quantityLabel: 'Quantité vendue',
      statusOptions: [
        { value: 'en_attente', label: 'En attente' },
        { value: 'confirme', label: 'Confirmé' },
        { value: 'paye', label: 'Payé' },
        { value: 'expedie', label: 'Expédié' },
        { value: 'livre', label: 'Livré' },
        { value: 'annule', label: 'Annulé' }
      ]
    },
    inventaire: {
      title: 'Inventaire',
      icon: 'tabler-clipboard-list',
      color: 'info',
      borderColor: 'info.main',
      bgColor: 'info.50',
      requiresClient: false,
      requiresTransport: false,
      quantityLabel: 'Quantité comptée',
      statusOptions: [
        { value: 'en_cours', label: 'En cours' },
        { value: 'termine', label: 'Terminé' },
        { value: 'valide', label: 'Validé' },
        { value: 'annule', label: 'Annulé' }
      ]
    }
  }

  return configs[type]
}

export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'validé':
    case 'payé':
    case 'terminé':
    case 'livré':
      return 'success.main'
    case 'en cours':
    case 'en attente':
    case 'préparation':
    case 'réception':
      return 'warning.main'
    case 'annulé':
    case 'refusé':
      return 'error.main'
    default:
      return 'text.secondary'
  }
}
