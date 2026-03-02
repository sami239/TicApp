// pages/TransactionDetailsPage.tsx
'use client'
import React, { useState } from 'react'

import { useRouter } from 'next/navigation'

import { Box, Button, Typography } from '@mui/material'

// Components
import { SessionInfo } from '../../../../../../components/doc/SessionInfo'
import { DocumentTypeCards } from '../../../../../../components/doc/DocumentTypeCards'
import { TransactionTable } from '../../../../../../components/doc/TransactionTable'
import { DocumentListModal } from '../../../../../../components/doc/DocumentListModal'
import { UnifiedDocumentForm } from '../../../../../../components/doc/forms/UnifiedDocumentForm'

// Types
import type {
  SessionType,
  TransactionDetailType,
  DocumentType,
  DocumentFormData,
  DocumentArticle
} from '../../../../../../types/transaction.types'

// Updated Dummy Data - Compatible with existing TransactionDetailType

// Basic mock data for database references
const mockDepot = {
  id: 'DEP001',
  name: 'Dépôt Principal',
  address: '123 Rue de la République, Tunis'
}

const mockCaissier = {
  id: 'CAISS001',
  nom: 'Ben Ahmed',
  prenom: 'Mohamed'
}

// Mock DOCUMENTS session data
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
  observation: 'Session de démonstration - Contrôle inventaire quotidien',
  caissier: `${mockCaissier.prenom} ${mockCaissier.nom}`,
  kilometrage: 1212,
  depotId: mockDepot.id,
  depotNom: mockDepot.name
}

// Mock ARTICLES and LIGNES_DOCUMENTS data
const initialTransactionDetails: TransactionDetailType[] = [
  {
    id: 'ART001',
    ref: 'ART00001',
    designation: 'Produit Test Kjkk',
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

const formatNumber = (num: number) => num.toFixed(2)

const TransactionDetailsPage: React.FC = () => {
  const router = useRouter()

  // State
  const [transactionDetails] = useState<TransactionDetailType[]>(initialTransactionDetails)
  const [hideZeroQuantities, setHideZeroQuantities] = useState(false)
  const [isValidated, setIsValidated] = useState(false)

  // Modal states
  const [listDialogOpen, setListDialogOpen] = useState(false)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [currentDocumentType, setCurrentDocumentType] = useState<DocumentType>('bon_sortie')

  // Computed values
  const totals = calculateTotals(transactionDetails)

  // Handlers
  const handleOpenDocumentList = (type: DocumentType) => {
    setCurrentDocumentType(type)
    setListDialogOpen(true)
  }

  const handleCreateNewDocument = () => {
    setListDialogOpen(false)
    setCreateDialogOpen(true)
  }

  const handleDocumentSubmit = (formData: DocumentFormData, articles: DocumentArticle[]) => {
    console.log('Creating document:', {
      formData,
      articles,
      session: dummySession,
      depot: mockDepot,
      caissier: mockCaissier
    })
    alert(`Document ${getCurrentDocumentConfig().title} créé avec succès!`)
    setCreateDialogOpen(false)
  }

  const getCurrentDocumentConfig = () => {
    const configs = {
      bon_sortie: { title: 'Bon de Sortie' },
      bon_retour: { title: 'Bon de Retour' },
      vente: { title: 'Vente' },
      inventaire: { title: 'Inventaire' }
    }

    return configs[currentDocumentType]
  }

  const handleValidateTransaction = () => {
    if (transactionDetails.length === 0) {
      alert('Aucun article à valider!')

      return
    }

    if (window.confirm('Êtes-vous sûr de vouloir valider cette transaction? Cette action est irréversible.')) {
      setIsValidated(true)
      alert('Transaction validée avec succès!')

      // Create transaction record for logging
      const transactionRecord = {
        id: `TXN-${Date.now()}`,
        sessionId: dummySession.id,
        type: 'validation_session',
        amount: totals.total,
        timestamp: new Date().toISOString(),
        status: 'validated',
        caissier: dummySession.caissier,
        depot: dummySession.depotNom
      }

      console.log('Transaction validée:', {
        session: dummySession,
        details: transactionDetails,
        totals,
        transactionRecord,
        timestamp: new Date().toISOString()
      })
    }
  }

  const handlePrintTransaction = () => {
    const printWindow = window.open('', '_blank')

    if (!printWindow) return

    const getFilteredTransactionDetails = () => {
      if (!hideZeroQuantities) return transactionDetails

      return transactionDetails.filter(
        detail => detail.sortie > 0 || detail.retour > 0 || detail.vente > 0 || detail.inventaire > 0
      )
    }

    const filteredDetails = getFilteredTransactionDetails()

    const printContent = `
    <!DOCTYPE html>
    <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <title>Détails des Transactions - ${dummySession.libelle}</title>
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
        <div class="header">
          <h1>DÉTAILS DES TRANSACTIONS</h1>
        </div>
        <div class="session-info">
          <div class="info-row">
            <span class="info-label">Session:</span>
            <span>${dummySession.libelle}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Date:</span>
            <span>${dummySession.dateOuverture} à ${dummySession.heure}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Caissier:</span>
            <span>${dummySession.caissier}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Dépôt:</span>
            <span>${dummySession.depotNom}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Statut:</span>
            <span>${dummySession.etat}</span>
          </div>
        </div>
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
            ${filteredDetails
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
        <div class="footer">
          <p>Imprimé le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}</p>
          <p>Document généré automatiquement - ${filteredDetails.length} article(s)</p>
          <p>Dépôt: ${mockDepot.name}</p>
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

      {/* Session Info */}
      <SessionInfo session={dummySession} />

      {/* Document Type Cards */}
      <DocumentTypeCards session={dummySession} totals={totals} onOpenDocumentList={handleOpenDocumentList} />

      {/* Transaction Table */}
      <TransactionTable
        transactionDetails={transactionDetails}
        hideZeroQuantities={hideZeroQuantities}
        isValidated={isValidated}
        onToggleHideZero={setHideZeroQuantities}
        onValidateTransaction={handleValidateTransaction}
        onPrintTransaction={handlePrintTransaction}
      />

      {/* Document List Modal */}
      <DocumentListModal
        open={listDialogOpen}
        documentType={currentDocumentType}
        onClose={() => setListDialogOpen(false)}
        onCreateNew={handleCreateNewDocument}
      />

      {/* Unified Document Creation Form */}
      <UnifiedDocumentForm
        open={createDialogOpen}
        documentType={currentDocumentType}
        session={dummySession}
        onClose={() => setCreateDialogOpen(false)}
        onSubmit={handleDocumentSubmit}
      />
    </Box>
  )
}

export default TransactionDetailsPage
