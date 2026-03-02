'use client'
import React, { useState } from 'react'

import { useRouter } from 'next/navigation'

import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Tooltip,
  Autocomplete,
  MenuItem,
  Checkbox,
  Alert,
  Chip
} from '@mui/material'

// Types
interface SessionType {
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

interface TransactionDetailType {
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

// Dummy Session Data
const dummySession: SessionType = {
  id: 'DEMO-001',
  libelle: 'Session Démonstration',
  etat: 'Non clôturé',
  dateOuverture: '27/06/2025',
  heure: '08:30',
  cloture: '',
  totalBS: 7140.0,
  totalBR: 226.1,
  totalVente: 15000.0,
  totalInventaire: 45000.0,
  observation: 'Session de démonstration',
  caissier: 'Utilisateur Demo',
  kilometrage: 1212,
  depotId: 'DEP001',
  depotNom: 'Dépôt Principal'
}

// Dummy Transaction Details
const initialTransactionDetails: TransactionDetailType[] = [
  {
    id: 'ART001',
    ref: 'ART00001',
    designation: 'Kjkk',
    prixU: 0.0,
    sortie: 1.0,
    retour: 0,
    vente: 0,
    inventaire: 0,
    ecart: 0,
    total: 0.0
  },
  {
    id: 'ART002',
    ref: 'ART00002',
    designation: 'Ordinateur portable Dell Latitude 5520',
    prixU: 1200.0,
    sortie: 2.0,
    retour: 0,
    vente: 1.0,
    inventaire: 1.0,
    ecart: 0,
    total: 1200.0
  },
  {
    id: 'ART003',
    ref: 'ART00003',
    designation: 'Souris optique Logitech MX Master 3',
    prixU: 95.0,
    sortie: 5.0,
    retour: 1.0,
    vente: 3.0,
    inventaire: 1.0,
    ecart: 0,
    total: 285.0
  },
  {
    id: 'ART004',
    ref: 'ART00004',
    designation: 'Clavier mécanique Corsair K95 RGB',
    prixU: 180.0,
    sortie: 3.0,
    retour: 0,
    vente: 2.0,
    inventaire: 1.0,
    ecart: 0,
    total: 360.0
  },
  {
    id: 'ART005',
    ref: 'ART00005',
    designation: 'Écran LCD 24 pouces Samsung',
    prixU: 250.0,
    sortie: 2.0,
    retour: 0,
    vente: 1.0,
    inventaire: 1.0,
    ecart: 0,
    total: 250.0
  },
  {
    id: 'ART006',
    ref: 'ART00006',
    designation: 'Imprimante laser HP LaserJet Pro',
    prixU: 450.0,
    sortie: 1.0,
    retour: 0,
    vente: 0,
    inventaire: 1.0,
    ecart: 0,
    total: 450.0
  },
  {
    id: 'ART007',
    ref: 'ART00007',
    designation: 'Webcam Logitech C920 HD Pro',
    prixU: 120.0,
    sortie: 4.0,
    retour: 1.0,
    vente: 2.0,
    inventaire: 1.0,
    ecart: 0,
    total: 240.0
  },
  {
    id: 'ART008',
    ref: 'ART00008',
    designation: 'Casque audio Sony WH-1000XM4',
    prixU: 350.0,
    sortie: 2.0,
    retour: 0,
    vente: 1.0,
    inventaire: 1.0,
    ecart: 0,
    total: 350.0
  }
]

const StandaloneTransactionDetails = () => {
  const router = useRouter()
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [listDialogOpen, setListDialogOpen] = useState(false)
  const [documentType, setDocumentType] = useState<'bon_sortie' | 'bon_retour' | 'inventaire' | 'vente'>('bon_sortie')
  const [transactionDetails] = useState<TransactionDetailType[]>(initialTransactionDetails)
  const [hideZeroQuantities, setHideZeroQuantities] = useState(false)
  const [isValidated, setIsValidated] = useState(false)

  // Form state for document creation
  const [documentFormData, setDocumentFormData] = useState({
    numero: '',
    date: '',
    clientId: '',
    clientNom: '',
    clientEmail: '',
    clientAdresse: '',
    clientTelephone: '',
    adresseLivraison: '',
    transporteur: '',
    numeroCommande: '',
    status: 'preparation',
    priorite: 'normale',
    typelivraison: 'standard',
    observations: '',
    fraisTransport: 0
  })

  // Mock clients data
  const mockClients = [
    {
      id: 'CLI001',
      nom: 'SARL TechSolutions',
      email: 'contact@techsolutions.com',
      adresse: '123 Avenue Habib Bourguiba, Tunis',
      telephone: '+216 71 123 456'
    },
    {
      id: 'CLI002',
      nom: 'Entreprise Moderne',
      email: 'admin@moderne.tn',
      adresse: '456 Rue de la République, Sfax',
      telephone: '+216 74 987 654'
    },
    {
      id: 'CLI003',
      nom: 'Global Services',
      email: 'billing@globalservices.com',
      adresse: '789 Boulevard du 14 Janvier, Sousse',
      telephone: '+216 73 456 789'
    }
  ]

  // Mock articles data
  const mockArticles = [
    {
      id: 'ART001',
      designation: 'Ordinateur portable Dell Latitude 5520',
      reference: 'DELL-LAT-5520',
      stock: 15,
      uniteMesure: 'pièce',
      emplacement: 'A1-B2-C3',
      poids: 2.5,
      prix: 1200.0
    },
    {
      id: 'ART002',
      designation: 'Souris optique Logitech MX Master 3',
      reference: 'LOG-MX-M3',
      stock: 45,
      uniteMesure: 'pièce',
      emplacement: 'B2-C1-A3',
      poids: 0.15,
      prix: 85.5
    },
    {
      id: 'ART003',
      designation: 'Clavier mécanique Corsair K95 RGB',
      reference: 'COR-K95-RGB',
      stock: 8,
      uniteMesure: 'pièce',
      emplacement: 'C3-A1-B2',
      poids: 1.2,
      prix: 150.75
    }
  ]

  // Mock transporteurs
  const mockTransporteurs = [
    'Transport Express',
    'Logistique Rapide',
    'Livraison Plus',
    'Auto-livraison',
    'Coursier Rapide'
  ]

  const [selectedDocumentClient, setSelectedDocumentClient] = useState(null)
  const [documentArticles, setDocumentArticles] = useState([])
  const [articleModalOpen, setArticleModalOpen] = useState(false)
  const [editingArticleIndex, setEditingArticleIndex] = useState(null)

  const [articleForm, setArticleForm] = useState({
    articleId: '',
    designation: '',
    reference: '',
    quantiteDemandee: 1,
    quantiteLivree: 0,
    quantiteStock: 0,
    uniteMesure: 'pièce',
    emplacement: '',
    numeroLot: '',
    observations: ''
  })

  // Use dummy data directly
  const selectedSession = dummySession

  // Dummy documents data for each type
  const dummyDocuments = {
    bon_sortie: [
      { id: 'BS001', numero: 'BS-2025-001', date: '27/06/2025', total: 2140.5, items: 3, status: 'Validé' },
      { id: 'BS002', numero: 'BS-2025-002', date: '26/06/2025', total: 3500.75, items: 5, status: 'En cours' },
      { id: 'BS003', numero: 'BS-2025-003', date: '25/06/2025', total: 1499.25, items: 2, status: 'Validé' }
    ],
    bon_retour: [
      { id: 'BR001', numero: 'BR-2025-001', date: '27/06/2025', total: 226.1, items: 1, status: 'Validé' },
      { id: 'BR002', numero: 'BR-2025-002', date: '26/06/2025', total: 850.0, items: 2, status: 'En cours' }
    ],
    vente: [
      { id: 'V001', numero: 'VTE-2025-001', date: '27/06/2025', total: 5000.0, items: 4, status: 'Payé' },
      { id: 'V002', numero: 'VTE-2025-002', date: '27/06/2025', total: 7500.0, items: 6, status: 'En attente' },
      { id: 'V003', numero: 'VTE-2025-003', date: '26/06/2025', total: 2500.0, items: 2, status: 'Payé' }
    ],
    inventaire: [
      { id: 'INV001', numero: 'INV-2025-001', date: '27/06/2025', total: 45000.0, items: 25, status: 'Terminé' },
      { id: 'INV002', numero: 'INV-2025-002', date: '20/06/2025', total: 42000.0, items: 23, status: 'Terminé' }
    ]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return num.toFixed(2)
  }

  const calculateTotals = (details: TransactionDetailType[]) => {
    return details.reduce(
      (acc, item) => ({
        sortie: acc.sortie + item.sortie,
        retour: acc.retour + item.retour,
        vente: acc.vente + item.vente,
        inventaire: acc.inventaire + item.inventaire,
        ecart: acc.ecart + item.ecart,
        total: acc.total + item.total
      }),
      { sortie: 0, retour: 0, vente: 0, inventaire: 0, ecart: 0, total: 0 }
    )
  }

  const handleOpenDocumentList = (type: 'bon_sortie' | 'bon_retour' | 'inventaire' | 'vente') => {
    setDocumentType(type)
    setListDialogOpen(true)
  }

  const handleCreateDocument = (documentData: any) => {
    console.log('Creating document:', documentData)
    alert(`Document ${getDocumentConfig(documentType).title} créé avec succès!`)
    setCreateDialogOpen(false)
    setListDialogOpen(false)
  }

  const getDocumentConfig = (type: string) => {
    const configs = {
      bon_sortie: {
        title: 'Bon de Sortie',
        icon: 'tabler-truck-delivery',
        color: 'success',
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
        statusOptions: [
          { value: 'en_cours', label: 'En cours' },
          { value: 'termine', label: 'Terminé' },
          { value: 'valide', label: 'Validé' },
          { value: 'annule', label: 'Annulé' }
        ]
      }
    }

    return configs[type] || configs.bon_sortie
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valide':
      case 'paye':
      case 'termine':
      case 'livre':
        return 'success.main'
      case 'en_cours':
      case 'en_attente':
      case 'preparation':
      case 'reception':
        return 'warning.main'
      case 'annule':
      case 'refuse':
        return 'error.main'
      default:
        return 'text.secondary'
    }
  }

  // Document form handlers
  const handleDocumentInputChange = (field: string, value: any) => {
    setDocumentFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleDocumentClientSelect = (client: any) => {
    setSelectedDocumentClient(client)

    if (client) {
      setDocumentFormData(prev => ({
        ...prev,
        clientId: client.id,
        clientNom: client.nom,
        clientEmail: client.email,
        clientAdresse: client.adresse,
        clientTelephone: client.telephone,
        adresseLivraison: prev.adresseLivraison || client.adresse
      }))
    } else {
      setDocumentFormData(prev => ({
        ...prev,
        clientId: '',
        clientNom: '',
        clientEmail: '',
        clientAdresse: '',
        clientTelephone: '',
        adresseLivraison: ''
      }))
    }
  }

  // Article modal handlers for document creation
  const handleOpenDocumentArticleModal = (index?: number) => {
    if (typeof index === 'number') {
      // More explicit type check
      setEditingArticleIndex(index)
      const article = documentArticles[index]

      setArticleForm({
        articleId: article.articleId,
        designation: article.designation,
        reference: article.reference,
        quantiteDemandee: article.quantiteDemandee,
        quantiteLivree: article.quantiteLivree,
        quantiteStock: article.quantiteStock,
        uniteMesure: article.uniteMesure,
        emplacement: article.emplacement,
        numeroLot: article.numeroLot,
        observations: article.observations || ''
      })
    } else {
      setEditingArticleIndex(null)
      setArticleForm({
        articleId: '',
        designation: '',
        reference: '',
        quantiteDemandee: 1,
        quantiteLivree: 0,
        quantiteStock: 0,
        uniteMesure: 'pièce',
        emplacement: '',
        numeroLot: '',
        observations: ''
      })
    }

    setArticleModalOpen(true)
  }

  const handleCloseDocumentArticleModal = () => {
    setArticleModalOpen(false)
    setEditingArticleIndex(null)
  }

  const handleDocumentArticleFormChange = (field: string, value: any) => {
    setArticleForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleDocumentArticleSelect = (selectedArticle: any) => {
    if (selectedArticle) {
      setArticleForm(prev => ({
        ...prev,
        articleId: selectedArticle.id,
        designation: selectedArticle.designation,
        reference: selectedArticle.reference,
        quantiteStock: selectedArticle.stock,
        uniteMesure: selectedArticle.uniteMesure,
        emplacement: selectedArticle.emplacement
      }))
    }
  }

  const handleSaveDocumentArticle = () => {
    // Ensure editingArticleIndex is a valid number and within bounds
    const isEditing =
      typeof editingArticleIndex === 'number' &&
      editingArticleIndex >= 0 &&
      editingArticleIndex < documentArticles.length

    const newArticle = {
      id: isEditing ? documentArticles[editingArticleIndex].id : `temp-${Date.now()}`,
      ...articleForm
    }

    if (isEditing) {
      setDocumentArticles(prev => {
        const updated = [...prev]

        updated[editingArticleIndex] = newArticle

        return updated
      })
    } else {
      setDocumentArticles(prev => [...prev, newArticle])
    }

    handleCloseDocumentArticleModal()
  }

  const handleRemoveDocumentArticle = (index: number) => {
    setDocumentArticles(prev => prev.filter((_, i) => i !== index))
  }

  const handleValidateTransaction = () => {
    if (transactionDetails.length === 0) {
      alert('Aucun article à valider!')

      return
    }

    if (window.confirm('Êtes-vous sûr de vouloir valider cette transaction? Cette action est irréversible.')) {
      setIsValidated(true)
      alert('Transaction validée avec succès!')
      console.log('Transaction validée:', {
        session: selectedSession,
        details: transactionDetails,
        totals: calculateTotals(transactionDetails),
        timestamp: new Date().toISOString()
      })
    }
  }

  const handlePrintTransaction = () => {
    const printWindow = window.open('', '_blank')

    if (!printWindow) return

    const totals = calculateTotals(transactionDetails)

    const printContent = `
    <!DOCTYPE html>
    <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <title>Détails des Transactions - ${selectedSession.libelle}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            font-size: 12px;
            color: #333;
          }

          .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
          }

          .header h1 {
            margin: 0;
            font-size: 24px;
            color: #333;
          }

          .session-info {
            background: #f8f9fa;
            padding: 15px;
            margin-bottom: 20px;
            border-radius: 5px;
          }

          .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
          }

          .info-label {
            font-weight: bold;
            width: 120px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }

          th {
            background: #e9ecef;
            padding: 10px 5px;
            border: 1px solid #ccc;
            font-weight: bold;
            text-align: center;
            font-size: 11px;
          }

          td {
            padding: 8px 5px;
            border: 1px solid #ccc;
            text-align: center;
            font-size: 11px;
          }

          .text-left { text-align: left; }
          .text-right { text-align: right; }

          .ref-col {
            font-family: monospace;
            font-weight: bold;
            width: 80px;
          }

          .designation-col {
            text-align: left;
            max-width: 200px;
          }

          .number-col {
            font-family: monospace;
            text-align: right;
            width: 70px;
          }

          .totals-row {
            background: #e3f2fd;
            font-weight: bold;
          }

          .totals-row td {
            border-top: 2px solid #333;
          }

          .footer {
            margin-top: 30px;
            text-align: right;
            font-size: 10px;
            color: #666;
            border-top: 1px solid #ccc;
            padding-top: 10px;
          }

          @media print {
            body { margin: 15px; }
            .no-print { display: none; }
          }
        </style>
      </head>

      <body>
        <!-- Header -->
        <div class="header">
          <h1>DÉTAILS DES TRANSACTIONS</h1>
        </div>

        <!-- Session Info -->
        <div class="session-info">
          <div class="info-row">
            <span class="info-label">Session:</span>
            <span>${selectedSession.libelle}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Date:</span>
            <span>${selectedSession.dateOuverture} à ${selectedSession.heure}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Caissier:</span>
            <span>${selectedSession.caissier}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Dépôt:</span>
            <span>${selectedSession.depotNom}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Statut:</span>
            <span>${selectedSession.etat}</span>
          </div>
        </div>

        <!-- Transaction Table -->
        <table>
          <thead>
            <tr>
              <th>REF</th>
              <th>DÉSIGNATION</th>
              <th>PRIX U.</th>
              <th>SORTIE</th>
              <th>RETOUR</th>
              <th>VENTE</th>
              <th>INVENTAIRE</th>
              <th>ÉCART</th>
              <th>TOTAL</th>
            </tr>
          </thead>
          <tbody>
            ${getFilteredTransactionDetails()
              .map(
                detail => `
                <tr>
                  <td class="ref-col">${detail.ref}</td>
                  <td class="designation-col">${detail.designation}</td>
                  <td class="number-col">${detail.prixU.toFixed(3)}</td>
                  <td class="number-col">${formatNumber(detail.sortie)}</td>
                  <td class="number-col">${formatNumber(detail.retour)}</td>
                  <td class="number-col">${formatNumber(detail.vente)}</td>
                  <td class="number-col">${formatNumber(detail.inventaire)}</td>
                  <td class="number-col">${formatNumber(detail.ecart)}</td>
                  <td class="number-col">${detail.total.toFixed(3)}</td>
                </tr>
              `
              )
              .join('')}

            <tr class="totals-row">
              <td colspan="3"><strong>TOTAL</strong></td>
              <td class="number-col"><strong>${formatNumber(totals.sortie)}</strong></td>
              <td class="number-col"><strong>${formatNumber(totals.retour)}</strong></td>
              <td class="number-col"><strong>${formatNumber(totals.vente)}</strong></td>
              <td class="number-col"><strong>${formatNumber(totals.inventaire)}</strong></td>
              <td class="number-col"><strong>${formatNumber(totals.ecart)}</strong></td>
              <td class="number-col"><strong>${totals.total.toFixed(3)} TND</strong></td>
            </tr>
          </tbody>
        </table>

        <!-- Footer -->
        <div class="footer">
          <p>Imprimé le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}</p>
          <p>Document généré automatiquement - ${getFilteredTransactionDetails().length} article(s)</p>
        </div>

        <script>
          window.onload = function() {
            window.print();
            setTimeout(() => window.close(), 1000);
          };
        </script>
      </body>
    </html>
  `

    printWindow.document.write(printContent)
    printWindow.document.close()
  }

  // Filter function for hiding zero quantities
  const getFilteredTransactionDetails = () => {
    if (!hideZeroQuantities) return transactionDetails

    return transactionDetails.filter(
      detail => detail.sortie > 0 || detail.retour > 0 || detail.vente > 0 || detail.inventaire > 0
    )
  }

  const totals = calculateTotals(transactionDetails)

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={() => router.back()}>
            Retour
          </Button>
          <Typography variant='h4' sx={{ fontWeight: 'bold' }}>
            Détails des Transactions
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            variant='outlined'
            color='info'
            startIcon={<i className='tabler-adjustments' />}
            onClick={() => alert('Ajustement de stock')}
          >
            Ajustement de stock
          </Button>
        </Box>
      </Box>

      {/* Session Info with Controls */}
      <Card sx={{ mb: 3 }}>
        <CardHeader
          title={`Session: ${selectedSession.libelle}`}
          subheader={`${selectedSession.etat} - ${selectedSession.dateOuverture} à ${selectedSession.heure} - Caissier: ${selectedSession.caissier} - Dépôt: ${selectedSession.depotNom}`}
        />
      </Card>

      {/* Document Type Cards */}
      <Card sx={{ mb: 3 }}>
        <CardHeader
          title='Documents et Actions'
          action={
            <Typography variant='body2' color='text.secondary'>
              Cliquez sur une carte pour créer un document
            </Typography>
          }
        />
        <CardContent>
          <Grid container spacing={3}>
            {/* Bon de Sortie Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  cursor: 'pointer',
                  borderLeft: '4px solid',
                  borderLeftColor: 'success.main',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    boxShadow: 3,
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
                onClick={() => handleOpenDocumentList('bon_sortie')}
              >
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        mr: 2,
                        borderRadius: '50%',
                        bgcolor: 'success.50',
                        color: 'success.600'
                      }}
                    >
                      <i className='tabler-truck-delivery text-xl' />
                    </Box>
                    <Typography variant='h6'>Bon de Sortie</Typography>
                  </Box>
                  <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                    Total: {formatCurrency(selectedSession.totalBS)}
                  </Typography>
                  <Typography variant='caption' color='success.main' sx={{ mb: 2 }}>
                    Quantité: {formatNumber(totals.sortie)}
                  </Typography>
                  <Button
                    variant='contained'
                    color='success'
                    size='small'
                    fullWidth
                    startIcon={<i className='tabler-eye' />}
                    onClick={e => {
                      e.stopPropagation()
                      handleOpenDocumentList('bon_sortie')
                    }}
                  >
                    Voir BS
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Bon de Retour Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  cursor: 'pointer',
                  borderLeft: '4px solid',
                  borderLeftColor: 'warning.main',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    boxShadow: 3,
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
                onClick={() => handleOpenDocumentList('bon_retour')}
              >
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        mr: 2,
                        borderRadius: '50%',
                        bgcolor: 'warning.50',
                        color: 'warning.600'
                      }}
                    >
                      <i className='tabler-truck-return text-xl' />
                    </Box>
                    <Typography variant='h6'>Bon de Retour</Typography>
                  </Box>
                  <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                    Total: {formatCurrency(selectedSession.totalBR)}
                  </Typography>
                  <Typography variant='caption' color='warning.main' sx={{ mb: 2 }}>
                    Quantité: {formatNumber(totals.retour)}
                  </Typography>
                  <Button
                    variant='contained'
                    color='warning'
                    size='small'
                    fullWidth
                    startIcon={<i className='tabler-eye' />}
                    onClick={e => {
                      e.stopPropagation()
                      handleOpenDocumentList('bon_retour')
                    }}
                  >
                    Voir BR
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Vente Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  cursor: 'pointer',
                  borderLeft: '4px solid',
                  borderLeftColor: 'primary.main',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    boxShadow: 3,
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
                onClick={() => handleOpenDocumentList('vente')}
              >
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        mr: 2,
                        borderRadius: '50%',
                        bgcolor: 'primary.50',
                        color: 'primary.600'
                      }}
                    >
                      <i className='tabler-shopping-cart text-xl' />
                    </Box>
                    <Typography variant='h6'>Vente</Typography>
                  </Box>
                  <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                    Total: {formatCurrency(selectedSession.totalVente)}
                  </Typography>
                  <Typography variant='caption' color='primary.main' sx={{ mb: 2 }}>
                    Quantité: {formatNumber(totals.vente)}
                  </Typography>
                  <Button
                    variant='contained'
                    color='primary'
                    size='small'
                    fullWidth
                    startIcon={<i className='tabler-eye' />}
                    onClick={e => {
                      e.stopPropagation()
                      handleOpenDocumentList('vente')
                    }}
                  >
                    Voir Vente
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Inventaire Card */}
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  cursor: 'pointer',
                  borderLeft: '4px solid',
                  borderLeftColor: 'info.main',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    boxShadow: 3,
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
                onClick={() => handleOpenDocumentList('inventaire')}
              >
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Box
                      sx={{
                        p: 1.5,
                        mr: 2,
                        borderRadius: '50%',
                        bgcolor: 'info.50',
                        color: 'info.600'
                      }}
                    >
                      <i className='tabler-clipboard-list text-xl' />
                    </Box>
                    <Typography variant='h6'>Inventaire</Typography>
                  </Box>
                  <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                    Total: {formatCurrency(selectedSession.totalInventaire)}
                  </Typography>
                  <Typography variant='caption' color='info.main' sx={{ mb: 2 }}>
                    Quantité: {formatNumber(totals.inventaire)}
                  </Typography>
                  <Button
                    variant='contained'
                    color='info'
                    size='small'
                    fullWidth
                    startIcon={<i className='tabler-eye' />}
                    onClick={e => {
                      e.stopPropagation()
                      handleOpenDocumentList('inventaire')
                    }}
                  >
                    Voir Inventaire
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Transaction Details Table */}
      <Card>
        <CardHeader
          title='Détails des Transactions'
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Checkbox
                  size='small'
                  checked={hideZeroQuantities}
                  onChange={e => setHideZeroQuantities(e.target.checked)}
                />
                <Typography variant='body2'>Masquer quantité zéro</Typography>
              </Box>

              <Typography variant='body2' color='text.secondary'>
                {getFilteredTransactionDetails().length} article(s) {hideZeroQuantities ? 'affiché(s)' : 'total'}
              </Typography>
            </Box>
          }
        />
        <CardContent sx={{ p: 0 }}>
          <TableContainer component={Paper} variant='outlined'>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>REF </TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>DESIGNATION </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    PRIX U
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'success.main' }}>
                    Sortie
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                    Retour
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    Vente
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'info.main' }}>
                    Inventaire
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'error.main' }}>
                    Écart
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    TOTAL
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {getFilteredTransactionDetails().map(detail => (
                  <TableRow
                    key={detail.id}
                    hover
                    sx={{
                      '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                      opacity: isValidated ? 0.7 : 1
                    }}
                  >
                    <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{detail.ref}</TableCell>
                    <TableCell sx={{ fontWeight: 'medium' }}>{detail.designation}</TableCell>
                    <TableCell align='right' sx={{ fontFamily: 'monospace' }}>
                      {detail.prixU.toFixed(3)}
                    </TableCell>
                    <TableCell align='center' sx={{ color: 'success.main', fontFamily: 'monospace' }}>
                      {formatNumber(detail.sortie)}
                    </TableCell>
                    <TableCell align='center' sx={{ color: 'warning.main', fontFamily: 'monospace' }}>
                      {formatNumber(detail.retour)}
                    </TableCell>
                    <TableCell align='center' sx={{ color: 'primary.main', fontFamily: 'monospace' }}>
                      {formatNumber(detail.vente)}
                    </TableCell>
                    <TableCell align='center' sx={{ color: 'info.main', fontFamily: 'monospace' }}>
                      {formatNumber(detail.inventaire)}
                    </TableCell>
                    <TableCell align='center' sx={{ color: 'error.main', fontFamily: 'monospace' }}>
                      {formatNumber(detail.ecart)}
                    </TableCell>
                    <TableCell align='right' sx={{ fontFamily: 'monospace' }}>
                      {detail.total.toFixed(3)}
                    </TableCell>
                  </TableRow>
                ))}

                {/* Totals Row */}
                <TableRow sx={{ backgroundColor: 'primary.50', fontWeight: 'bold' }}>
                  <TableCell sx={{ fontWeight: 'bold' }} colSpan={3}>
                    TOTAL
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'success.main', fontFamily: 'monospace' }}>
                    {formatNumber(totals.sortie)}
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'warning.main', fontFamily: 'monospace' }}>
                    {formatNumber(totals.retour)}
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'primary.main', fontFamily: 'monospace' }}>
                    {formatNumber(totals.vente)}
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'info.main', fontFamily: 'monospace' }}>
                    {formatNumber(totals.inventaire)}
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold', color: 'error.main', fontFamily: 'monospace' }}>
                    {formatNumber(totals.ecart)}
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
                    {totals.total.toFixed(3)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* Action Buttons Area */}
          <Box sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {isValidated && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <i className='tabler-check-circle' style={{ color: 'success' }} />
                    <Typography variant='body2' color='success.main' sx={{ fontWeight: 'bold' }}>
                      Transaction validée
                    </Typography>
                  </Box>
                )}
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                {/* Validate Button */}
                <Button
                  variant='contained'
                  color='error'
                  startIcon={<i className='tabler-check' />}
                  onClick={handleValidateTransaction}
                  disabled={isValidated}
                  sx={{ minWidth: 120 }}
                >
                  {isValidated ? 'Session Clôturé' : 'Clôture session'}
                </Button>

                {/* Print Button */}
                <Button
                  variant='contained'
                  color='primary'
                  startIcon={<i className='tabler-printer' />}
                  onClick={handlePrintTransaction}
                  sx={{ minWidth: 120 }}
                >
                  Imprimer
                </Button>
              </Box>
            </Box>

            {/* Validation Status Info */}
            {isValidated && (
              <Box sx={{ mt: 2, p: 2, backgroundColor: 'success.50', borderRadius: 1 }}>
                <Typography variant='body2' color='success.main' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <i className='tabler-checkbox' />
                  <span>
                    Cette transaction a été validée et ne peut plus être modifiée. Vous pouvez toujours l&apos;imprimer
                    ou consulter les détails
                  </span>
                </Typography>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Document List Dialog */}
      <Dialog open={listDialogOpen} onClose={() => setListDialogOpen(false)} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <i className={getDocumentConfig(documentType).icon} />
              Liste des {getDocumentConfig(documentType).title}s
            </Box>
            <Button
              variant='contained'
              color={getDocumentConfig(documentType).color}
              startIcon={<i className='tabler-plus' />}
              onClick={() => {
                setListDialogOpen(false)
                setCreateDialogOpen(true)
              }}
            >
              Créer Nouveau
            </Button>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <TableContainer component={Paper} variant='outlined'>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Numéro</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                    Total
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    Articles
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    Statut
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dummyDocuments[documentType]?.map(doc => (
                  <TableRow key={doc.id} hover>
                    <TableCell sx={{ fontFamily: 'monospace', fontWeight: 'medium' }}>{doc.numero}</TableCell>
                    <TableCell>{doc.date}</TableCell>
                    <TableCell align='right' sx={{ fontFamily: 'monospace' }}>
                      {formatCurrency(doc.total)}
                    </TableCell>
                    <TableCell align='center'>{doc.items}</TableCell>
                    <TableCell align='center'>
                      <Typography
                        variant='caption'
                        sx={{
                          px: 1.5,
                          py: 0.5,
                          borderRadius: 1,
                          backgroundColor: getStatusColor(doc.status) + '20',
                          color: getStatusColor(doc.status),
                          fontWeight: 'medium'
                        }}
                      >
                        {doc.status}
                      </Typography>
                    </TableCell>
                    <TableCell align='center'>
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                        <Tooltip title='Voir détails'>
                          <IconButton size='small' color='info'>
                            <i className='tabler-eye' />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title='Modifier'>
                          <IconButton size='small' color='primary'>
                            <i className='tabler-edit' />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title='Imprimer'>
                          <IconButton size='small' color='secondary'>
                            <i className='tabler-printer' />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
                {(!dummyDocuments[documentType] || dummyDocuments[documentType].length === 0) && (
                  <TableRow>
                    <TableCell colSpan={6} align='center' sx={{ py: 4 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <i
                          className={getDocumentConfig(documentType).icon}
                          style={{ fontSize: '48px', opacity: 0.3 }}
                        />
                        <Typography color='text.secondary' sx={{ mt: 1 }}>
                          Aucun {getDocumentConfig(documentType).title.toLowerCase()} trouvé
                        </Typography>
                        <Button
                          variant='outlined'
                          color={getDocumentConfig(documentType).color}
                          startIcon={<i className='tabler-plus' />}
                          sx={{ mt: 2 }}
                          onClick={() => {
                            setListDialogOpen(false)
                            setCreateDialogOpen(true)
                          }}
                        >
                          Créer le premier {getDocumentConfig(documentType).title.toLowerCase()}
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
        <DialogActions>
          <Typography variant='body2' color='text.secondary' sx={{ mr: 'auto' }}>
            {dummyDocuments[documentType]?.length || 0} document(s) trouvé(s)
          </Typography>
          <Button onClick={() => setListDialogOpen(false)}>Fermer</Button>
        </DialogActions>
      </Dialog>

      {/* Create Document Dialog */}
      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth='xl' fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <i className={getDocumentConfig(documentType).icon} />
            Nouveau {getDocumentConfig(documentType).title}
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={6}>
            {/* Main Form */}
            <Grid item xs={12} md={8}>
              {/* Document Details */}
              <Card sx={{ mb: 3 }}>
                <CardHeader title={`Détails du ${getDocumentConfig(documentType).title.toLowerCase()}`} />
                <CardContent>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label={`Numéro de ${getDocumentConfig(documentType).title.toLowerCase()}`}
                        value={documentFormData.numero}
                        onChange={e => handleDocumentInputChange('numero', e.target.value)}
                        required
                      />
                    </Grid>
                    {documentType !== 'inventaire' && (
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label='Numéro de commande'
                          value={documentFormData.numeroCommande}
                          onChange={e => handleDocumentInputChange('numeroCommande', e.target.value)}
                          required={documentType === 'vente'}
                        />
                      </Grid>
                    )}
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        type='date'
                        label={`Date ${documentType === 'bon_retour' ? 'de retour' : documentType === 'vente' ? 'de vente' : documentType === 'inventaire' ? "d'inventaire" : 'de sortie'}`}
                        value={documentFormData.date}
                        onChange={e => handleDocumentInputChange('date', e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label='Statut'
                        value={documentFormData.status}
                        onChange={e => handleDocumentInputChange('status', e.target.value)}
                      >
                        {getDocumentConfig(documentType).statusOptions.map(option => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    {documentType !== 'inventaire' && (
                      <Grid item xs={12} sm={6}>
                        <TextField
                          select
                          fullWidth
                          label='Priorité'
                          value={documentFormData.priorite}
                          onChange={e => handleDocumentInputChange('priorite', e.target.value)}
                        >
                          <MenuItem value='normale'>Normale</MenuItem>
                          <MenuItem value='urgente'>Urgente</MenuItem>
                          <MenuItem value='tres_urgente'>Très urgente</MenuItem>
                        </TextField>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>

              {/* Client Information - Not for Inventaire */}
              {documentType !== 'inventaire' && (
                <Card sx={{ mb: 3 }}>
                  <CardHeader title='Informations client' />
                  <CardContent>
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <Autocomplete
                          options={mockClients}
                          getOptionLabel={option => option.nom}
                          value={selectedDocumentClient}
                          onChange={(_, newValue) => handleDocumentClientSelect(newValue)}
                          renderInput={params => (
                            <TextField
                              {...params}
                              label='Sélectionner un client'
                              placeholder='Rechercher un client...'
                              required
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label='Nom du client'
                          value={documentFormData.clientNom}
                          onChange={e => handleDocumentInputChange('clientNom', e.target.value)}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label='Email du client'
                          type='email'
                          value={documentFormData.clientEmail}
                          onChange={e => handleDocumentInputChange('clientEmail', e.target.value)}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label='Adresse du client'
                          value={documentFormData.clientAdresse}
                          onChange={e => handleDocumentInputChange('clientAdresse', e.target.value)}
                          multiline
                          rows={2}
                          required
                        />
                      </Grid>
                      {(documentType === 'bon_sortie' || documentType === 'vente') && (
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label='Adresse de livraison'
                            value={documentFormData.adresseLivraison}
                            onChange={e => handleDocumentInputChange('adresseLivraison', e.target.value)}
                            multiline
                            rows={2}
                            helperText="Laissez vide pour utiliser l'adresse du client"
                          />
                        </Grid>
                      )}
                    </Grid>
                  </CardContent>
                </Card>
              )}

              {/* Transport Information - Only for Bon de Sortie and Vente */}
              {(documentType === 'bon_sortie' || documentType === 'vente') && (
                <Card sx={{ mb: 3 }}>
                  <CardHeader title='Informations de transport' />
                  <CardContent>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          options={mockTransporteurs}
                          value={documentFormData.transporteur}
                          onChange={(_, newValue) => handleDocumentInputChange('transporteur', newValue || '')}
                          renderInput={params => (
                            <TextField
                              {...params}
                              label='Transporteur'
                              placeholder='Sélectionner ou saisir un transporteur...'
                            />
                          )}
                          freeSolo
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          type='number'
                          label='Frais de transport'
                          value={documentFormData.fraisTransport}
                          onChange={e => handleDocumentInputChange('fraisTransport', parseFloat(e.target.value) || 0)}
                          inputProps={{ min: 0, step: 0.001 }}
                          InputProps={{ endAdornment: 'TND' }}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              )}

              {/* Articles */}
              <Card sx={{ mb: 3 }}>
                <CardHeader
                  title={`Articles ${documentType === 'bon_retour' ? 'à retourner' : documentType === 'vente' ? 'à vendre' : documentType === 'inventaire' ? 'à inventorier' : 'à sortir'}`}
                  action={
                    <Button
                      variant='contained'
                      color={getDocumentConfig(documentType).color}
                      startIcon={<i className='tabler-plus' />}
                      onClick={() => handleOpenDocumentArticleModal()}
                    >
                      Ajouter Article
                    </Button>
                  }
                />
                <CardContent sx={{ p: 0 }}>
                  <TableContainer component={Paper} variant='outlined'>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Article</TableCell>
                          <TableCell>Référence</TableCell>
                          <TableCell>Emplacement</TableCell>
                          <TableCell align='center'>
                            {documentType === 'bon_retour'
                              ? 'Qté retournée'
                              : documentType === 'vente'
                                ? 'Qté vendue'
                                : documentType === 'inventaire'
                                  ? 'Qté comptée'
                                  : 'Qté demandée'}
                          </TableCell>
                          <TableCell align='center'>Stock</TableCell>
                          <TableCell align='center'>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {documentArticles.map((article, index) => (
                          <TableRow key={article.id}>
                            <TableCell>
                              <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
                                {article.designation}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant='body2' sx={{ fontFamily: 'monospace' }}>
                                {article.reference}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip size='small' label={article.emplacement || 'N/A'} variant='outlined' />
                            </TableCell>
                            <TableCell align='center'>
                              <Typography variant='body2'>{article.quantiteDemandee}</Typography>
                            </TableCell>
                            <TableCell align='center'>
                              <Typography variant='body2'>{article.quantiteStock}</Typography>
                            </TableCell>
                            <TableCell align='center'>
                              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                                <IconButton size='small' onClick={() => handleOpenDocumentArticleModal(index)}>
                                  <i className='tabler-edit' />
                                </IconButton>
                                <IconButton
                                  size='small'
                                  color='error'
                                  onClick={() => handleRemoveDocumentArticle(index)}
                                >
                                  <i className='tabler-trash' />
                                </IconButton>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                        {documentArticles.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={6} align='center'>
                              <Box sx={{ py: 4 }}>
                                <Typography variant='body2' color='text.secondary'>
                                  Aucun article ajouté
                                </Typography>
                                <Button
                                  variant='outlined'
                                  size='small'
                                  startIcon={<i className='tabler-plus' />}
                                  sx={{ mt: 2 }}
                                  onClick={() => handleOpenDocumentArticleModal()}
                                >
                                  Ajouter un article
                                </Button>
                              </Box>
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>

              {/* Observations */}
              <Card>
                <CardHeader title='Observations' />
                <CardContent>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder='Ajouter des observations...'
                    value={documentFormData.observations}
                    onChange={e => handleDocumentInputChange('observations', e.target.value)}
                  />
                </CardContent>
              </Card>
            </Grid>

            {/* Sidebar - Summary */}
            <Grid item xs={12} md={4}>
              <Card>
                <CardHeader title='Récapitulatif' />
                <CardContent>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant='body1'>Articles</Typography>
                      <Typography variant='body1' sx={{ fontWeight: 'medium' }}>
                        {documentArticles.length}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant='body1'>Quantité totale</Typography>
                      <Typography variant='body1' sx={{ fontWeight: 'medium' }}>
                        {documentArticles.reduce((sum, article) => sum + article.quantiteDemandee, 0)}
                      </Typography>
                    </Box>
                    {documentFormData.fraisTransport > 0 && (
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant='body1'>Frais de transport</Typography>
                        <Typography variant='body1' sx={{ fontWeight: 'bold' }}>
                          {documentFormData.fraisTransport.toFixed(3)} TND
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>

              {/* Session Info */}
              <Card sx={{ mt: 3 }}>
                <CardHeader title='Session' />
                <CardContent>
                  <Typography variant='body2' color='text.secondary'>
                    {selectedSession.libelle}
                  </Typography>
                  <Typography variant='caption' color='text.secondary'>
                    {selectedSession.dateOuverture} - {selectedSession.caissier}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>Annuler</Button>
          <Button
            variant='contained'
            color={getDocumentConfig(documentType).color}
            onClick={() => handleCreateDocument({})}
          >
            Créer {getDocumentConfig(documentType).title}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Article Modal for Document Creation */}
      <Dialog open={articleModalOpen} onClose={handleCloseDocumentArticleModal} maxWidth='md' fullWidth>
        <DialogTitle>{editingArticleIndex !== null ? "Modifier l'article" : 'Ajouter un article'}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Autocomplete
                  options={mockArticles}
                  getOptionLabel={option => option.designation}
                  value={mockArticles.find(a => a.id === articleForm.articleId) || null}
                  onChange={(_, newValue) => handleDocumentArticleSelect(newValue)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      label='Sélectionner un article'
                      placeholder='Rechercher un article...'
                      required
                    />
                  )}
                  renderOption={(props, option) => (
                    <Box component='li' {...props}>
                      <Box>
                        <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
                          {option.designation}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          Ref: {option.reference} | Stock: {option.stock} | {option.emplacement}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Désignation'
                  value={articleForm.designation}
                  onChange={e => handleDocumentArticleFormChange('designation', e.target.value)}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Référence'
                  value={articleForm.reference}
                  onChange={e => handleDocumentArticleFormChange('reference', e.target.value)}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type='number'
                  label={
                    documentType === 'bon_retour'
                      ? 'Quantité retournée'
                      : documentType === 'vente'
                        ? 'Quantité vendue'
                        : documentType === 'inventaire'
                          ? 'Quantité comptée'
                          : 'Quantité demandée'
                  }
                  value={articleForm.quantiteDemandee}
                  onChange={e => handleDocumentArticleFormChange('quantiteDemandee', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 1 }}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type='number'
                  label='Stock disponible'
                  value={articleForm.quantiteStock}
                  onChange={e => handleDocumentArticleFormChange('quantiteStock', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 1 }}
                  disabled
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Emplacement'
                  value={articleForm.emplacement}
                  onChange={e => handleDocumentArticleFormChange('emplacement', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Numéro de lot'
                  value={articleForm.numeroLot}
                  onChange={e => handleDocumentArticleFormChange('numeroLot', e.target.value)}
                  placeholder='Optionnel'
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label='Observations'
                  value={articleForm.observations}
                  onChange={e => handleDocumentArticleFormChange('observations', e.target.value)}
                  placeholder='Observations spéciales pour cet article...'
                />
              </Grid>

              {/* Stock warning */}
              {(documentType === 'bon_sortie' || documentType === 'vente') &&
                articleForm.quantiteDemandee > articleForm.quantiteStock && (
                  <Grid item xs={12}>
                    <Alert severity='warning'>
                      La quantité demandée ({articleForm.quantiteDemandee}) dépasse le stock disponible (
                      {articleForm.quantiteStock}).
                    </Alert>
                  </Grid>
                )}
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDocumentArticleModal}>Annuler</Button>
          <Button
            onClick={handleSaveDocumentArticle}
            variant='contained'
            disabled={!articleForm.designation || !articleForm.reference}
          >
            {editingArticleIndex !== null ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default StandaloneTransactionDetails
