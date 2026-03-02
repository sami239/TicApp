'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'

// Hook Imports
//import { useT } from '@/hooks/useTranslations'

// Import Components
import InvoicesList from './listeFacture'
import InvoiceForm from './FormFacture'
import InvoiceView from './FicheFacture'
import InvoiceStats from './statutFacture'
import InvoiceSearch from './rechercheFacture'

// Types
export type InvoiceType = {
  reduction: number
  escompte: number
  id: string
  numeroFacture: string
  dateFacture: string
  dateEcheance: string

  // Client information - Enhanced with fiscal details
  clientId: string
  clientNom: string
  clientEmail: string
  clientAdresse: string
  clientTelephone: string
  clientMatFiscal?: string
  clientRegistreCommerce?: string
  clientCodeCategorie?: string
  clientRegimeTVA?: string

  // Depot information
  depotId?: string
  depotNom?: string

  // Vendeur information
  vendeurId?: string
  vendeurNom?: string

  // Financial information
  montantHT: number
  montantTVA: number
  montantTTC: number
  tauxTVA: number
  remise: number

  // Status and payment
  status: 'brouillon' | 'envoyee' | 'payee' | 'en_retard' | 'annulee'
  modePaiement: 'especes' | 'carte' | 'virement' | 'cheque'

  // Print and technical settings
  typeImpression?: 'A4' | '80mm'

  // Additional information
  reference?: string
  observations: string
  articles: InvoiceArticleType[]

  // Timestamps
  createdAt: string
  updatedAt: string
}

export type InvoiceArticleType = {
  id: string
  articleId: string
  designation: string
  reference?: string
  quantite: number
  prixUnitaire: number
  montantHT: number
  tauxTVA: number
  montantTVA: number
  montantTTC: number
}

// Additional types for related entities
export type ClientType = {
  id: string
  nom: string
  email: string
  adresse: string
  telephone: string
  codePostal?: string
  ville: string

  // Fiscal information
  matFiscal?: string
  registreCommerce?: string
  codeCategorie?: 'A' | 'B' | 'C'
  regimeTVA?: 'Assujetti' | 'Exonéré'
  exonere: boolean
  tauxRemise: number
  plafondCredit: number
  typeClient: 'Entreprise' | 'Particulier' | 'Administration'
}

export type DepotType = {
  id: string
  nom: string
  adresse: string
  ville: string
  responsable: string
  telephone: string
}

export type VendeurType = {
  id: string
  nom: string
  email: string
  telephone: string
  commission: number
  region: string
  statut: 'Actif' | 'Inactif' | 'Suspendu'
}

export type ArticleType = {
  id: string
  designation: string
  reference: string
  prixUnitaire: number
  tauxTVA: number
  categorie: string
  stockDisponible?: number
  description?: string
}

// Breadcrumb item type
type BreadcrumbItem = {
  label: string
  active?: boolean
  action?: () => void
}

// Dummy data storage
let dummyInvoices: InvoiceType[] = [
  {
    id: 'INV-001',
    numeroFacture: 'FC-20250626-001',
    dateFacture: '2025-06-26',
    dateEcheance: '2025-07-26',
    clientId: 'CLI001',
    clientNom: 'SARL TechSolutions',
    clientEmail: 'contact@techsolutions.com',
    clientAdresse: '123 Avenue Habib Bourguiba, Tunis',
    clientTelephone: '+216 71 123 456',
    clientMatFiscal: '1234567A',
    clientRegistreCommerce: 'RC123456',
    clientCodeCategorie: 'B',
    clientRegimeTVA: 'Assujetti',
    depotId: 'DEP001',
    depotNom: 'Dépôt Principal',
    vendeurId: 'VEN001',
    vendeurNom: 'Amira Hajji',
    montantHT: 2770.0,
    montantTVA: 526.3,
    montantTTC: 3296.3,
    tauxTVA: 19,
    remise: 0,
    status: 'envoyee',
    modePaiement: 'virement',
    typeImpression: 'A4',
    observations: 'Livraison prévue sous 48h',
    articles: [
      {
        id: '1',
        articleId: 'ART001',
        designation: 'Ordinateur portable Dell Latitude 5520',
        reference: 'DELL-LAT-5520',
        quantite: 2,
        prixUnitaire: 1200.0,
        montantHT: 2400.0,
        tauxTVA: 19,
        montantTVA: 456.0,
        montantTTC: 2856.0
      },
      {
        id: '2',
        articleId: 'ART002',
        designation: 'Souris optique Logitech MX Master 3',
        reference: 'LOG-MX-M3',
        quantite: 2,
        prixUnitaire: 95.0,
        montantHT: 190.0,
        tauxTVA: 19,
        montantTVA: 36.1,
        montantTTC: 226.1
      },
      {
        id: '3',
        articleId: 'ART003',
        designation: 'Clavier mécanique Corsair K95 RGB',
        reference: 'COR-K95-RGB',
        quantite: 1,
        prixUnitaire: 180.0,
        montantHT: 180.0,
        tauxTVA: 19,
        montantTVA: 34.2,
        montantTTC: 214.2
      }
    ],
    createdAt: '2025-06-26T08:00:00Z',
    updatedAt: '2025-06-26T10:30:00Z'
  },
  {
    id: 'INV-002',
    numeroFacture: 'FC-20250626-002',
    dateFacture: '2025-06-26',
    dateEcheance: '2025-07-26',
    clientId: 'CLI002',
    clientNom: 'Entreprise Moderne',
    clientEmail: 'admin@moderne.tn',
    clientAdresse: '456 Rue de la République, Sfax',
    clientTelephone: '+216 74 987 654',
    clientMatFiscal: '2345678B',
    clientRegistreCommerce: 'RC234567',
    clientCodeCategorie: 'A',
    clientRegimeTVA: 'Assujetti',
    depotId: 'DEP002',
    depotNom: 'Dépôt Sfax',
    vendeurId: 'VEN002',
    vendeurNom: 'Karim Sassi',
    montantHT: 500.0,
    montantTVA: 95.0,
    montantTTC: 595.0,
    tauxTVA: 19,
    remise: 50,
    status: 'payee',
    modePaiement: 'carte',
    typeImpression: '80mm',
    observations: 'Client fidèle - remise accordée',
    articles: [
      {
        id: '4',
        articleId: 'ART004',
        designation: 'Service de maintenance informatique',
        reference: 'SERV-MAINT-001',
        quantite: 5,
        prixUnitaire: 100.0,
        montantHT: 500.0,
        tauxTVA: 19,
        montantTVA: 95.0,
        montantTTC: 595.0
      }
    ],
    createdAt: '2025-06-25T14:00:00Z',
    updatedAt: '2025-06-26T09:15:00Z'
  },
  {
    id: 'INV-003',
    numeroFacture: 'FC-20250625-003',
    dateFacture: '2025-06-25',
    dateEcheance: '2025-07-25',
    clientId: 'CLI003',
    clientNom: 'Global Services',
    clientEmail: 'billing@globalservices.com',
    clientAdresse: '789 Boulevard du 14 Janvier, Sousse',
    clientTelephone: '+216 73 456 789',
    clientMatFiscal: '3456789C',
    clientRegistreCommerce: 'RC345678',
    clientCodeCategorie: 'C',
    clientRegimeTVA: 'Exonéré',
    depotId: 'DEP003',
    depotNom: 'Dépôt Sousse',
    vendeurId: 'VEN003',
    vendeurNom: 'Leila Gharbi',
    montantHT: 1500.0,
    montantTVA: 0,
    montantTTC: 1500.0,
    tauxTVA: 0,
    remise: 0,
    status: 'brouillon',
    modePaiement: 'virement',
    typeImpression: 'A4',
    observations: 'Administration publique - exonérée de TVA',
    articles: [
      {
        id: '5',
        articleId: 'ART005',
        designation: 'Formation en informatique',
        reference: 'FORM-INFO-001',
        quantite: 3,
        prixUnitaire: 500.0,
        montantHT: 1500.0,
        tauxTVA: 0,
        montantTVA: 0,
        montantTTC: 1500.0
      }
    ],
    createdAt: '2025-06-25T10:00:00Z',
    updatedAt: '2025-06-25T11:30:00Z'
  }
]

// Main Page Component
const InvoicesMainPage = () => {
  // const t = useT()

  // State for current view
  const [currentView, setCurrentView] = useState<
    'list' | 'create' | 'edit' | 'view' | 'stats' | 'import' | 'export' | 'search'
  >('list')

  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceType | null>(null)
  const [invoices, setInvoices] = useState<InvoiceType[]>(dummyInvoices)

  const [snackbar, setSnackbar] = useState<{
    open: boolean
    message: string
    severity: 'success' | 'error' | 'warning' | 'info'
  }>({
    open: false,
    message: '',
    severity: 'success'
  })

  // Load invoices on component mount
  useEffect(() => {
    setInvoices(dummyInvoices)
  }, [])

  // Show notification
  const showNotification = (message: string, severity: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity
    })
  }

  // Navigation handlers
  const handleViewInvoice = (invoice: InvoiceType) => {
    setSelectedInvoice(invoice)
    setCurrentView('view')
  }

  const handleEditInvoice = (invoice: InvoiceType) => {
    setSelectedInvoice(invoice)
    setCurrentView('edit')
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedInvoice(null)
  }

  // Invoice CRUD operations
  const handleSaveInvoice = (invoiceData: Partial<InvoiceType>) => {
    try {
      if (!invoiceData) {
        showNotification('Aucune donnée de facture fournie', 'error')

        return
      }

      if (selectedInvoice) {
        // Update existing invoice
        const updatedInvoice: InvoiceType = {
          ...selectedInvoice,
          ...invoiceData,
          id: selectedInvoice.id, // Ensure ID is preserved
          updatedAt: new Date().toISOString()
        }

        const updatedInvoices = invoices.map(inv => (inv.id === selectedInvoice.id ? updatedInvoice : inv))

        setInvoices(updatedInvoices)
        dummyInvoices = updatedInvoices // Update dummy data

        showNotification(`Facture ${updatedInvoice.numeroFacture} mise à jour avec succès!`)
      } else {
        // Create new invoice
        const newInvoice: InvoiceType = {
          id: `INV-${Date.now()}`,
          numeroFacture:
            invoiceData.numeroFacture ||
            `FC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${String(invoices.length + 1).padStart(3, '0')}`,
          dateFacture: invoiceData.dateFacture || new Date().toISOString().split('T')[0],
          dateEcheance:
            invoiceData.dateEcheance || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          clientId: invoiceData.clientId || '',
          clientNom: invoiceData.clientNom || '',
          clientEmail: invoiceData.clientEmail || '',
          clientAdresse: invoiceData.clientAdresse || '',
          clientTelephone: invoiceData.clientTelephone || '',
          clientMatFiscal: invoiceData.clientMatFiscal || '',
          clientRegistreCommerce: invoiceData.clientRegistreCommerce || '',
          clientCodeCategorie: invoiceData.clientCodeCategorie || '',
          clientRegimeTVA: invoiceData.clientRegimeTVA || '',
          depotId: invoiceData.depotId || '',
          depotNom: invoiceData.depotNom || '',
          vendeurId: invoiceData.vendeurId || '',
          vendeurNom: invoiceData.vendeurNom || '',
          montantHT: invoiceData.montantHT || 0,
          montantTVA: invoiceData.montantTVA || 0,
          montantTTC: invoiceData.montantTTC || 0,
          tauxTVA: invoiceData.tauxTVA || 19,
          remise: invoiceData.remise || 0,
          status: invoiceData.status || 'brouillon',
          modePaiement: invoiceData.modePaiement || 'virement',
          typeImpression: invoiceData.typeImpression || 'A4',
          reference: invoiceData.reference || '',
          observations: invoiceData.observations || '',
          articles: invoiceData.articles || [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }

        const updatedInvoices = [...invoices, newInvoice]

        setInvoices(updatedInvoices)
        dummyInvoices = updatedInvoices // Update dummy data

        showNotification(`Facture ${newInvoice.numeroFacture} créée avec succès!`)
      }

      handleBackToList()
    } catch (error) {
      console.error('Error saving invoice:', error)
      showNotification('Erreur lors de la sauvegarde de la facture', 'error')
    }
  }

  const handleDeleteInvoice = (invoiceId: string) => {
    try {
      const updatedInvoices = invoices.filter(inv => inv.id !== invoiceId)

      setInvoices(updatedInvoices)
      dummyInvoices = updatedInvoices // Update dummy data

      showNotification('Facture supprimée avec succès!', 'warning')
    } catch (error) {
      console.error('Error deleting invoice:', error)
      showNotification('Erreur lors de la suppression de la facture', 'error')
    }
  }

  const renderBreadcrumb = () => {
    const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
      list: [{ label: 'Factures', active: true }],
      create: [
        { label: 'Factures', action: () => setCurrentView('list') },
        { label: 'Nouvelle facture', active: true }
      ],
      edit: [
        { label: 'Factures', action: () => setCurrentView('list') },
        { label: 'Modifier facture', active: true }
      ],
      view: [
        { label: 'Factures', action: () => setCurrentView('list') },
        { label: selectedInvoice?.numeroFacture || 'Voir facture', active: true }
      ],
      stats: [
        { label: 'Factures', action: () => setCurrentView('list') },
        { label: 'Statistiques', active: true }
      ],

      search: [
        { label: 'Factures', action: () => setCurrentView('list') },
        { label: 'Rechercher', active: true }
      ]
    }

    const items = breadcrumbMap[currentView] || []

    return (
      <Box className='flex items-center gap-2 mbe-6'>
        {items.map((item, index) => (
          <Box key={index} className='flex items-center gap-2'>
            {index > 0 && <i className='tabler-chevron-right text-sm text-gray-400' />}
            {item.active ? (
              <Typography variant='body2' color='primary' className='font-medium'>
                {item.label}
              </Typography>
            ) : (
              <Button
                variant='text'
                size='small'
                className='p-0 min-w-auto text-sm text-gray-600 hover:text-primary'
                onClick={item.action}
              >
                {item.label}
              </Button>
            )}
          </Box>
        ))}
      </Box>
    )
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'create':
        return <InvoiceForm onSave={handleSaveInvoice} onCancel={handleBackToList} />

      case 'edit':
        return <InvoiceForm invoice={selectedInvoice} onSave={handleSaveInvoice} onCancel={handleBackToList} />

      case 'view':
        return selectedInvoice ? (
          <InvoiceView invoice={selectedInvoice} onBack={handleBackToList} onEdit={handleEditInvoice} />
        ) : null

      case 'stats':
        return <InvoiceStats onBack={handleBackToList} />

      case 'search':
        return (
          <InvoiceSearch
            onBack={handleBackToList}
            onEditInvoice={handleEditInvoice}
            onViewInvoice={handleViewInvoice}
          />
        )

      default:
        return (
          <>
            {/* Dashboard Overview */}
            <Grid container spacing={6} className='mbe-6'>
              <Grid size={{ xs: 12 }}>
                <Card>
                  <CardHeader
                    title='Tableau de bord des factures'
                    subheader='Gérez vos factures et suivez vos ventes'
                    action={
                      <div>
                        <Button
                          variant='outlined'
                          startIcon={<i className='tabler-plus' />}
                          style={{ marginRight: 8 }}
                          onClick={() => setCurrentView('create')}
                        >
                          Nouvelle facture
                        </Button>
                        <Button
                          variant='outlined'
                          startIcon={<i className='tabler-chart-bar' />}
                          onClick={() => setCurrentView('stats')}
                          style={{ marginRight: 8 }}
                        >
                          Voir les statistiques
                        </Button>

                        <Button
                          variant='outlined'
                          startIcon={<i className='tabler-search' />}
                          onClick={() => setCurrentView('search')}
                        >
                          Rechercher
                        </Button>
                      </div>
                    }
                  />
                </Card>
              </Grid>
            </Grid>

            {/* Invoices List */}
            <InvoicesList
              invoices={invoices}
              onEditInvoice={handleEditInvoice}
              onViewInvoice={handleViewInvoice}
              onDeleteInvoice={handleDeleteInvoice}
            />
          </>
        )
    }
  }

  return (
    <Box className='p-6'>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        {currentView !== 'list' && (
          <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={handleBackToList}>
            Retour
          </Button>
        )}
        {currentView === 'list' && (
          <Typography variant='h4' className='font-bold'>
            Gestion des Factures
          </Typography>
        )}
      </Box>

      {/* Breadcrumb */}
      {renderBreadcrumb()}

      {/* Current View */}
      {renderCurrentView()}

      {/* Notification Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant='filled'
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default InvoicesMainPage
