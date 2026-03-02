'use client'

// React Imports
import { useState, useEffect, useMemo } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Autocomplete from '@mui/material/Autocomplete'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import Chip from '@mui/material/Chip'
import Tooltip from '@mui/material/Tooltip'
import { FormControlLabel, Checkbox, Tabs, Tab } from '@mui/material'

//import { formatDate } from 'date-fns/format'

// Hook Imports (you'll need to implement this or replace with your translation solution)
// import { useT } from '@/hooks/useTranslations'

// Types
interface InvoiceArticleType {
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

interface InvoiceType {
  id?: string
  numeroFacture: string
  dateFacture: string
  dateEcheance: string
  clientId: string
  clientNom: string
  clientEmail: string
  clientAdresse: string
  clientTelephone: string
  clientMatFiscal?: string
  clientRegistreCommerce?: string
  clientCodeCategorie?: string
  clientRegimeTVA?: string
  depotId?: string
  depotNom?: string
  vendeurId?: string
  vendeurNom?: string
  modePaiement: 'especes' | 'carte' | 'virement' | 'cheque'
  status: 'brouillon' | 'envoyee' | 'payee' | 'en_retard' | 'annulee'
  observations: string
  remise: number
  escompte?: number
  reduction?: number
  tauxTVA: number
  typeImpression?: 'A4' | '80mm'
  articles: InvoiceArticleType[]
  montantHT: number
  montantTVA: number
  montantTTC: number
}

interface InvoiceFormProps {
  invoice?: InvoiceType | null
  onSave: (invoiceData: Partial<InvoiceType>) => void
  onCancel: () => void
}

// Mock depots data
const mockDepots = [
  {
    id: 'DEP001',
    nom: 'Dépôt Principal',
    adresse: '123 Zone Industrielle, Tunis',
    ville: 'Tunis',
    responsable: 'Ahmed Ben Salem',
    telephone: '+216 71 234 567'
  },
  {
    id: 'DEP002',
    nom: 'Dépôt Sfax',
    adresse: '456 Zone Industrielle, Sfax',
    ville: 'Sfax',
    responsable: 'Fatma Trabelsi',
    telephone: '+216 74 345 678'
  },
  {
    id: 'DEP003',
    nom: 'Dépôt Sousse',
    adresse: '789 Zone Commerciale, Sousse',
    ville: 'Sousse',
    responsable: 'Mohamed Karray',
    telephone: '+216 73 456 789'
  }
]

// Mock vendeurs data
const mockVendeurs = [
  {
    id: 'VEN001',
    nom: 'Amira Hajji',
    email: 'amira.hajji@company.com',
    telephone: '+216 98 123 456',
    commission: 5.0,
    region: 'Nord',
    statut: 'Actif'
  },
  {
    id: 'VEN002',
    nom: 'Karim Sassi',
    email: 'karim.sassi@company.com',
    telephone: '+216 99 234 567',
    commission: 4.5,
    region: 'Centre',
    statut: 'Actif'
  },
  {
    id: 'VEN003',
    nom: 'Leila Gharbi',
    email: 'leila.gharbi@company.com',
    telephone: '+216 97 345 678',
    commission: 6.0,
    region: 'Sud',
    statut: 'Actif'
  }
]

// Mock clients data - Enhanced with fiscal information
const mockClients = [
  {
    id: 'CLI001',
    nom: 'SARL TechSolutions',
    email: 'contact@techsolutions.com',
    adresse: '123 Avenue Habib Bourguiba, Tunis',
    telephone: '+216 71 123 456',
    codePostal: '1000',
    ville: 'Tunis',

    // Fiscal information
    matFiscal: '1234567A',
    registreCommerce: 'RC123456',
    codeCategorie: 'B',
    regimeTVA: 'Assujetti',
    exonere: false,
    tauxRemise: 0,
    plafondCredit: 50000,
    typeClient: 'Entreprise'
  },
  {
    id: 'CLI002',
    nom: 'Entreprise Moderne',
    email: 'admin@moderne.tn',
    adresse: '456 Rue de la République, Sfax',
    telephone: '+216 74 987 654',
    codePostal: '3000',
    ville: 'Sfax',
    matFiscal: '2345678B',
    registreCommerce: 'RC234567',
    codeCategorie: 'A',
    regimeTVA: 'Assujetti',
    exonere: false,
    tauxRemise: 2.5,
    plafondCredit: 75000,
    typeClient: 'Entreprise'
  },
  {
    id: 'CLI003',
    nom: 'Global Services',
    email: 'billing@globalservices.com',
    adresse: '789 Boulevard du 14 Janvier, Sousse',
    telephone: '+216 73 456 789',
    codePostal: '4000',
    ville: 'Sousse',
    matFiscal: '3456789C',
    registreCommerce: 'RC345678',
    codeCategorie: 'C',
    regimeTVA: 'Exonéré',
    exonere: true,
    tauxRemise: 5.0,
    plafondCredit: 25000,
    typeClient: 'Administration'
  }
]

// Mock articles data
const mockArticles = [
  {
    id: 'ART001',
    designation: 'Ordinateur portable Dell Latitude 5520',
    reference: 'DELL-LAT-5520',
    prixUnitaire: 1200.0,
    tauxTVA: 19,
    categorie: 'Informatique',
    stockDisponible: 15
  },
  {
    id: 'ART002',
    designation: 'Souris optique Logitech MX Master 3',
    reference: 'LOG-MX-M3',
    prixUnitaire: 95.0,
    tauxTVA: 19,
    categorie: 'Accessoires',
    stockDisponible: 50
  },
  {
    id: 'ART003',
    designation: 'Clavier mécanique Corsair K95 RGB',
    reference: 'COR-K95-RGB',
    prixUnitaire: 180.0,
    tauxTVA: 19,
    categorie: 'Accessoires',
    stockDisponible: 25
  }
]

// Categories for new articles
const mockCategories = ['Informatique', 'Bureau', 'Mobilier', 'Électronique', 'Accessoires', 'Services']

const InvoiceForm = ({ invoice, onSave, onCancel }: InvoiceFormProps) => {
  // Remove useT() if not available
  // const t = useT()
  const isEdit = Boolean(invoice)

  // Form state - Enhanced with depot and vendeur
  const [formData, setFormData] = useState({
    numeroFacture: '',
    dateFacture: '',
    dateEcheance: '',
    clientId: '',
    clientNom: '',
    clientEmail: '',
    clientAdresse: '',
    clientTelephone: '',
    clientMatFiscal: '',
    clientRegistreCommerce: '',
    clientCodeCategorie: '',
    clientRegimeTVA: '',
    depotId: '',
    depotNom: '',
    vendeurId: '',
    vendeurNom: '',
    modePaiement: 'virement' as InvoiceType['modePaiement'],
    status: 'brouillon' as InvoiceType['status'],
    observations: '',
    remise: 0,
    escompte: 0,
    reduction: 0,
    tauxTVA: 19,
    typeImpression: 'A4' as 'A4' | '80mm'
  })

  const [articles, setArticles] = useState<InvoiceArticleType[]>([])
  const [selectedClient, setSelectedClient] = useState<(typeof mockClients)[0] | null>(null)
  const [selectedDepot, setSelectedDepot] = useState<(typeof mockDepots)[0] | null>(null)
  const [selectedVendeur, setSelectedVendeur] = useState<(typeof mockVendeurs)[0] | null>(null)

  // Modal states
  const [articleModalOpen, setArticleModalOpen] = useState(false)
  const [newArticleModalOpen, setNewArticleModalOpen] = useState(false)
  const [clientModalOpen, setClientModalOpen] = useState(false)
  const [depotModalOpen, setDepotModalOpen] = useState(false)
  const [vendeurModalOpen, setVendeurModalOpen] = useState(false)
  const [editingArticleIndex, setEditingArticleIndex] = useState<number | null>(null)

  // Article filtering states
  const [articleSearchTerm, setArticleSearchTerm] = useState('')
  const [articleFamilleFilter, setArticleFamilleFilter] = useState('')
  const [articleMarqueFilter, setArticleMarqueFilter] = useState('')

  // Add missing state variables
  const [imprimerAvecObservations, setImprimerAvecObservations] = useState(false)
  const [observationsTab, setObservationsTab] = useState(0)

  // Article modal form state
  const [articleForm, setArticleForm] = useState({
    articleId: '',
    designation: '',
    reference: '',
    quantite: 1,
    prixUnitaire: 0,
    montantHT: 0,
    tauxTVA: 19,
    montantTVA: 0,
    montantTTC: 0
  })

  // New article form state
  const [newArticleForm, setNewArticleForm] = useState({
    designation: '',
    reference: '',
    categorie: '',
    prixUnitaire: 0,
    tauxTVA: 19,
    description: ''
  })

  // New client form state - Enhanced with fiscal info
  const [newClientForm, setNewClientForm] = useState({
    nom: '',
    email: '',
    adresse: '',
    telephone: '',
    codePostal: '',
    ville: '',
    matFiscal: '',
    registreCommerce: '',
    codeCategorie: 'B',
    regimeTVA: 'Assujetti',
    exonere: false,
    tauxRemise: 0,
    plafondCredit: 0,
    typeClient: 'Entreprise'
  })

  // New depot form state
  const [newDepotForm, setNewDepotForm] = useState({
    nom: '',
    adresse: '',
    ville: '',
    responsable: '',
    telephone: ''
  })

  // New vendeur form state
  const [newVendeurForm, setNewVendeurForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    commission: 0,
    region: '',
    statut: 'Actif'
  })

  // Initialize form data
  useEffect(() => {
    if (invoice) {
      setFormData({
        numeroFacture: invoice.numeroFacture,
        dateFacture: invoice.dateFacture,
        dateEcheance: invoice.dateEcheance,
        clientId: invoice.clientId,
        clientNom: invoice.clientNom,
        clientEmail: invoice.clientEmail,
        clientAdresse: invoice.clientAdresse,
        clientTelephone: invoice.clientTelephone,
        clientMatFiscal: invoice.clientMatFiscal || '',
        clientRegistreCommerce: invoice.clientRegistreCommerce || '',
        clientCodeCategorie: invoice.clientCodeCategorie || '',
        clientRegimeTVA: invoice.clientRegimeTVA || '',
        depotId: invoice.depotId || '',
        depotNom: invoice.depotNom || '',
        vendeurId: invoice.vendeurId || '',
        vendeurNom: invoice.vendeurNom || '',
        modePaiement: invoice.modePaiement,
        status: invoice.status,
        observations: invoice.observations,
        remise: invoice.remise,
        escompte: invoice.escompte || 0,
        reduction: invoice.reduction || 0,
        tauxTVA: invoice.tauxTVA,
        typeImpression: invoice.typeImpression || 'A4'
      })
      setArticles(invoice.articles || [])

      const client = mockClients.find(c => c.id === invoice.clientId)
      const depot = mockDepots.find(d => d.id === invoice.depotId)
      const vendeur = mockVendeurs.find(v => v.id === invoice.vendeurId)

      if (client) setSelectedClient(client)
      if (depot) setSelectedDepot(depot)
      if (vendeur) setSelectedVendeur(vendeur)
    } else {
      // Generate new invoice number
      const today = new Date()
      const year = today.getFullYear()
      const month = String(today.getMonth() + 1).padStart(2, '0')
      const day = String(today.getDate()).padStart(2, '0')

      const randomNum = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, '0')

      setFormData(prev => ({
        ...prev,
        numeroFacture: `FC-${year}${month}${day}-${randomNum}`,
        dateFacture: today.toISOString().split('T')[0],
        dateEcheance: new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }))
    }
  }, [invoice])

  // Calculate totals with proper formulas
  const calculateTotals = () => {
    const montantHTBrut = articles.reduce((sum, article) => sum + article.montantHT, 0)
    const montantTVABrut = articles.reduce((sum, article) => sum + article.montantTVA, 0)

    // Remise: prix hors taxe brute - remise = prix hors taxe
    const montantHT = montantHTBrut - formData.remise

    // Escompte: prix hors taxe - escompte = prix hors taxe net
    const montantHTNet = montantHT - formData.escompte

    // Calculate TVA on net HT amount
    const montantTVA = (montantHTNet * formData.tauxTVA) / 100

    // Total TTC before reduction
    const montantTTCBrut = montantHTNet + montantTVA

    // Reduction: TTC - reduction = net TTC
    const montantTTC = montantTTCBrut - formData.reduction

    return {
      montantHTBrut,
      montantHT,
      montantHTNet,
      montantTVA,
      montantTTCBrut,
      montantTTC
    }
  }

  const { montantHTBrut, montantHT, montantHTNet, montantTVA, montantTTCBrut, montantTTC } = calculateTotals()

  // Filter articles based on search and filters
  const filteredArticles = useMemo(() => {
    let filtered = mockArticles

    // Filter by search term (reference)
    if (articleSearchTerm) {
      filtered = filtered.filter(
        article =>
          article.reference.toLowerCase().includes(articleSearchTerm.toLowerCase()) ||
          article.designation.toLowerCase().includes(articleSearchTerm.toLowerCase())
      )
    }

    // Filter by famille (category)
    if (articleFamilleFilter) {
      filtered = filtered.filter(article => article.categorie === articleFamilleFilter)
    }

    // Filter by marque (brand) - extract from designation
    if (articleMarqueFilter) {
      filtered = filtered.filter(article =>
        article.designation.toLowerCase().includes(articleMarqueFilter.toLowerCase())
      )
    }

    return filtered
  }, [articleSearchTerm, articleFamilleFilter, articleMarqueFilter])

  // Add the missing handleRemoveArticle function
  const handleRemoveArticle = (index: number) => {
    setArticles(prev => prev.filter((_, i) => i !== index))
  }

  // Handlers
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleClientSelect = (client: (typeof mockClients)[0] | null) => {
    setSelectedClient(client)

    if (client) {
      setFormData(prev => ({
        ...prev,
        clientId: client.id,
        clientNom: client.nom,
        clientEmail: client.email,
        clientAdresse: client.adresse,
        clientTelephone: client.telephone,
        clientMatFiscal: client.matFiscal,
        clientRegistreCommerce: client.registreCommerce,
        clientCodeCategorie: client.codeCategorie,
        clientRegimeTVA: client.regimeTVA
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        clientId: '',
        clientNom: '',
        clientEmail: '',
        clientAdresse: '',
        clientTelephone: '',
        clientMatFiscal: '',
        clientRegistreCommerce: '',
        clientCodeCategorie: '',
        clientRegimeTVA: ''
      }))
    }
  }

  const handleDepotSelect = (depot: (typeof mockDepots)[0] | null) => {
    setSelectedDepot(depot)

    if (depot) {
      setFormData(prev => ({
        ...prev,
        depotId: depot.id,
        depotNom: depot.nom
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        depotId: '',
        depotNom: ''
      }))
    }
  }

  const handleVendeurSelect = (vendeur: (typeof mockVendeurs)[0] | null) => {
    setSelectedVendeur(vendeur)

    if (vendeur) {
      setFormData(prev => ({
        ...prev,
        vendeurId: vendeur.id,
        vendeurNom: vendeur.nom
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        vendeurId: '',
        vendeurNom: ''
      }))
    }
  }

  // Article modal handlers
  const handleOpenArticleModal = (index?: number) => {
    // Reset filters
    setArticleSearchTerm('')
    setArticleFamilleFilter('')
    setArticleMarqueFilter('')

    if (index !== undefined) {
      setEditingArticleIndex(index)
      const article = articles[index]

      setArticleForm({
        articleId: article.articleId,
        designation: article.designation,
        reference: article.reference || '',
        quantite: article.quantite,
        prixUnitaire: article.prixUnitaire,
        montantHT: article.montantHT,
        tauxTVA: article.tauxTVA,
        montantTVA: article.montantTVA,
        montantTTC: article.montantTTC
      })
    } else {
      setEditingArticleIndex(null)
      setArticleForm({
        articleId: '',
        designation: '',
        reference: '',
        quantite: 1,
        prixUnitaire: 0,
        montantHT: 0,
        tauxTVA: formData.tauxTVA,
        montantTVA: 0,
        montantTTC: 0
      })
    }

    setArticleModalOpen(true)
  }

  const handleCloseArticleModal = () => {
    setArticleModalOpen(false)
    setEditingArticleIndex(null)
  }

  const handleArticleFormChange = (field: string, value: any) => {
    setArticleForm(prev => {
      const updated = { ...prev, [field]: value }

      // Recalculate amounts
      if (field === 'quantite' || field === 'prixUnitaire' || field === 'tauxTVA') {
        updated.montantHT = updated.quantite * updated.prixUnitaire
        updated.montantTVA = (updated.montantHT * updated.tauxTVA) / 100
        updated.montantTTC = updated.montantHT + updated.montantTVA
      }

      return updated
    })
  }

  const handleArticleSelect = (selectedArticle: (typeof mockArticles)[0] | null) => {
    if (selectedArticle) {
      setArticleForm(prev => ({
        ...prev,
        articleId: selectedArticle.id,
        designation: selectedArticle.designation,
        reference: selectedArticle.reference,
        prixUnitaire: selectedArticle.prixUnitaire,
        tauxTVA: selectedArticle.tauxTVA
      }))
    }
  }

  const handleSaveArticle = () => {
    const newArticle: InvoiceArticleType = {
      id: editingArticleIndex !== null ? articles[editingArticleIndex].id : `temp-${Date.now()}`,
      ...articleForm
    }

    if (editingArticleIndex !== null) {
      setArticles(prev => {
        const updated = [...prev]

        updated[editingArticleIndex] = newArticle

        return updated
      })
    } else {
      setArticles(prev => [...prev, newArticle])
    }

    handleCloseArticleModal()
  }

  // Handle direct table editing
  const handleDirectArticleEdit = (index: number, field: string, value: any) => {
    setArticles(prev => {
      const updated = [...prev]
      const article = { ...updated[index] }

      // Update the field
      article[field as keyof InvoiceArticleType] = value as never

      // Recalculate amounts if relevant fields changed
      if (field === 'quantite' || field === 'prixUnitaire' || field === 'tauxTVA') {
        article.montantHT = article.quantite * article.prixUnitaire
        article.montantTVA = (article.montantHT * article.tauxTVA) / 100
        article.montantTTC = article.montantHT + article.montantTVA
      }

      updated[index] = article

      return updated
    })
  }

  // Submit handler
  const handleSubmit = () => {
    const { montantHTBrut, montantHT, montantHTNet, montantTVA, montantTTCBrut, montantTTC } = calculateTotals()

    const invoiceData: Partial<InvoiceType> = {
      numeroFacture: formData.numeroFacture,
      dateFacture: formData.dateFacture,
      dateEcheance: formData.dateEcheance,
      clientId: formData.clientId,
      clientNom: formData.clientNom,
      clientEmail: formData.clientEmail,
      clientAdresse: formData.clientAdresse,
      clientTelephone: formData.clientTelephone,
      clientMatFiscal: formData.clientMatFiscal,
      clientRegistreCommerce: formData.clientRegistreCommerce,
      clientCodeCategorie: formData.clientCodeCategorie,
      clientRegimeTVA: formData.clientRegimeTVA,
      depotId: formData.depotId,
      depotNom: formData.depotNom,
      vendeurId: formData.vendeurId,
      vendeurNom: formData.vendeurNom,
      modePaiement: formData.modePaiement,
      status: formData.status,
      observations: formData.observations,
      remise: formData.remise,
      tauxTVA: formData.tauxTVA,
      typeImpression: formData.typeImpression,
      articles,
      montantHT,
      montantTVA,
      montantTTC
    }

    console.log('Saving invoice:', invoiceData)
    onSave(invoiceData)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Typography variant='h4' className='font-bold'>
          {isEdit ? 'Modifier la facture' : 'Nouvelle facture'}
        </Typography>
        <Box className='flex gap-2'>
          <Button variant='outlined' onClick={onCancel}>
            Annuler
          </Button>
          <Button variant='contained' onClick={handleSubmit}>
            Enregistrer
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Main Content - Full Width */}
        <Grid size={{ xs: 12 }}>
          {/* Document Details */}
          <Card>
            <CardHeader title='Informations du document' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField select fullWidth label='Type document' value='FC' disabled>
                    <MenuItem value='FC'>Facture (FC)</MenuItem>
                    <MenuItem value='BL'>Bon de livraison (BL)</MenuItem>
                    <MenuItem value='DEV'>Devis (DEV)</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    fullWidth
                    label='Numéro'
                    value={formData.numeroFacture}
                    onChange={e => handleInputChange('numeroFacture', e.target.value)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    fullWidth
                    type='date'
                    label='Date'
                    value={formData.dateFacture}
                    onChange={e => handleInputChange('dateFacture', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    fullWidth
                    type='date'
                    label="Date d'échéance"
                    value={formData.dateEcheance}
                    onChange={e => handleInputChange('dateEcheance', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Depot and Vendeur Information */}
          <Card className='mt-6'>
            <CardHeader
              title='Dépôt et Vendeur'
              action={
                <Box className='flex gap-2'>
                  <Button variant='outlined' size='small' onClick={() => setDepotModalOpen(true)}>
                    Nouveau dépôt
                  </Button>
                  <Button variant='outlined' size='small' onClick={() => setVendeurModalOpen(true)}>
                    Nouveau vendeur
                  </Button>
                </Box>
              }
            />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    options={mockDepots}
                    getOptionLabel={option => option.nom}
                    value={selectedDepot}
                    onChange={(_, newValue) => handleDepotSelect(newValue)}
                    renderInput={params => (
                      <TextField {...params} label='Dépôt' placeholder='Sélectionner un dépôt...' required />
                    )}
                    renderOption={(props, option) => (
                      <Box component='li' {...props}>
                        <Box>
                          <Typography variant='body2' className='font-medium'>
                            {option.nom}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {option.ville} • Resp: {option.responsable}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    options={mockVendeurs}
                    getOptionLabel={option => option.nom}
                    value={selectedVendeur}
                    onChange={(_, newValue) => handleVendeurSelect(newValue)}
                    renderInput={params => (
                      <TextField {...params} label='Vendeur' placeholder='Sélectionner un vendeur...' />
                    )}
                    renderOption={(props, option) => (
                      <Box component='li' {...props}>
                        <Box>
                          <Typography variant='body2' className='font-medium'>
                            {option.nom}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {option.region} • Commission: {option.commission}%
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Client Information - Enhanced */}
          <Card className='mt-6'>
            <CardHeader
              title='Informations client'
              action={
                <Button variant='outlined' onClick={() => setClientModalOpen(true)}>
                  Nouveau client
                </Button>
              }
            />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Autocomplete
                    options={mockClients}
                    getOptionLabel={option => option.nom}
                    value={selectedClient}
                    onChange={(_, newValue) => handleClientSelect(newValue)}
                    renderInput={params => (
                      <TextField {...params} label='Client' placeholder='Rechercher un client...' required />
                    )}
                    renderOption={(props, option) => (
                      <Box component='li' {...props}>
                        <Box>
                          <Typography variant='body2' className='font-medium'>
                            {option.nom}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {option.matFiscal} • {option.ville} • {option.typeClient}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    label='Matricule fiscal'
                    value={formData.clientMatFiscal}
                    onChange={e => handleInputChange('clientMatFiscal', e.target.value)}
                    disabled={!!selectedClient}
                    InputProps={{
                      endAdornment: selectedClient?.exonere && <Chip label='Exonéré' size='small' color='warning' />
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    fullWidth
                    label='Registre commerce'
                    value={formData.clientRegistreCommerce}
                    onChange={e => handleInputChange('clientRegistreCommerce', e.target.value)}
                    disabled={!!selectedClient}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    fullWidth
                    label='Code catégorie'
                    value={formData.clientCodeCategorie}
                    onChange={e => handleInputChange('clientCodeCategorie', e.target.value)}
                    disabled={!!selectedClient}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    fullWidth
                    label='Régime TVA'
                    value={formData.clientRegimeTVA}
                    onChange={e => handleInputChange('clientRegimeTVA', e.target.value)}
                    disabled={!!selectedClient}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label='Adresse complète'
                    value={formData.clientAdresse}
                    onChange={e => handleInputChange('clientAdresse', e.target.value)}
                    multiline
                    rows={2}
                    required
                    disabled={!!selectedClient}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Settings and Options */}
          <Card className='mt-6'>
            <CardHeader title='Paramètres et impression' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    select
                    fullWidth
                    label='Statut'
                    value={formData.status}
                    onChange={e => handleInputChange('status', e.target.value)}
                  >
                    <MenuItem value='brouillon'>Brouillon</MenuItem>
                    <MenuItem value='envoyee'>Envoyée</MenuItem>
                    <MenuItem value='payee'>Payée</MenuItem>
                    <MenuItem value='en_retard'>En retard</MenuItem>
                    <MenuItem value='annulee'>Annulée</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    select
                    fullWidth
                    label='Mode de paiement'
                    value={formData.modePaiement}
                    onChange={e => handleInputChange('modePaiement', e.target.value)}
                  >
                    <MenuItem value='especes'>Espèces</MenuItem>
                    <MenuItem value='carte'>Carte bancaire</MenuItem>
                    <MenuItem value='virement'>Virement</MenuItem>
                    <MenuItem value='cheque'>Chèque</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    select
                    fullWidth
                    label='Type impression'
                    value={formData.typeImpression}
                    onChange={e => handleInputChange('typeImpression', e.target.value)}
                  >
                    <MenuItem value='A4'>
                      <Box className='flex items-center gap-2'>Ticket A4</Box>
                    </MenuItem>
                    <MenuItem value='80mm'>
                      <Box className='flex items-center gap-2'>Ticket 80mm</Box>
                    </MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    fullWidth
                    type='number'
                    label='Taux TVA par défaut'
                    value={formData.tauxTVA}
                    onChange={e => handleInputChange('tauxTVA', parseFloat(e.target.value) || 0)}
                    InputProps={{ endAdornment: '%' }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Invoice Items */}
          <Card className='mt-6'>
            <CardHeader
              title='Articles de la facture'
              action={
                <Box className='flex gap-2'>
                  <Button variant='outlined' onClick={() => handleOpenArticleModal()}>
                    Ajouter un article
                  </Button>
                  <Button variant='contained' onClick={() => setNewArticleModalOpen(true)}>
                    Nouvel article
                  </Button>
                </Box>
              }
            />
            <CardContent className='p-0'>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Réf</TableCell>
                      <TableCell>Désignation</TableCell>
                      <TableCell align='center'>Qté</TableCell>
                      <TableCell align='right'>U.H.TAX</TableCell>
                      <TableCell align='center'>R</TableCell>
                      <TableCell align='center'>TVA</TableCell>
                      <TableCell align='right'>U.TTC</TableCell>
                      <TableCell align='right'>Total TTC</TableCell>
                      <TableCell align='center'>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {articles.map((article, index) => (
                      <TableRow key={article.id}>
                        <TableCell>
                          <Typography variant='body2' className='font-mono text-xs'>
                            {article.reference || 'N/A'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant='body2' className='font-medium'>
                            {article.designation}
                          </Typography>
                        </TableCell>
                        <TableCell align='center' style={{ minWidth: '120px' }}>
                          <TextField
                            size='small'
                            type='number'
                            value={article.quantite}
                            onChange={e => handleDirectArticleEdit(index, 'quantite', parseFloat(e.target.value) || 0)}
                            inputProps={{
                              min: 0,
                              step: 1,
                              style: { textAlign: 'center', fontSize: '0.875rem' }
                            }}
                            variant='standard'
                            className='w-full'
                          />
                        </TableCell>
                        <TableCell align='right' style={{ minWidth: '140px' }}>
                          <TextField
                            size='small'
                            type='number'
                            value={article.prixUnitaire}
                            onChange={e =>
                              handleDirectArticleEdit(index, 'prixUnitaire', parseFloat(e.target.value) || 0)
                            }
                            inputProps={{
                              min: 0,
                              step: 0.001,
                              style: { textAlign: 'right', fontSize: '0.875rem' }
                            }}
                            variant='standard'
                            className='w-full'
                          />
                        </TableCell>
                        <TableCell align='center'>
                          <Typography variant='body2'>0</Typography>
                        </TableCell>
                        <TableCell align='center' style={{ minWidth: '100px' }}>
                          <TextField
                            size='small'
                            type='number'
                            value={article.tauxTVA}
                            onChange={e => handleDirectArticleEdit(index, 'tauxTVA', parseFloat(e.target.value) || 0)}
                            inputProps={{
                              min: 0,
                              max: 100,
                              step: 0.1,
                              style: { textAlign: 'center', fontSize: '0.875rem' }
                            }}
                            variant='standard'
                            className='w-full'
                            InputProps={{
                              endAdornment: <Typography variant='caption'>%</Typography>
                            }}
                          />
                        </TableCell>
                        <TableCell align='right' style={{ minWidth: '140px' }}>
                          <Box className='flex items-center justify-end'>
                            <Typography variant='body2' className='font-medium'>
                              {formatCurrency(article.prixUnitaire + (article.prixUnitaire * article.tauxTVA) / 100)}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align='right'>
                          <Typography variant='body2' className='font-bold text-green-600'>
                            {formatCurrency(article.montantTTC)}
                          </Typography>
                        </TableCell>
                        <TableCell align='center'>
                          <Box className='flex gap-1'>
                            <Tooltip title='Modifier en détail'>
                              <IconButton size='small' onClick={() => handleOpenArticleModal(index)}>
                                <i className='tabler-edit' />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title='Supprimer'>
                              <IconButton size='small' color='error' onClick={() => handleRemoveArticle(index)}>
                                <i className='tabler-trash' />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                    {articles.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={9} align='center'>
                          <Box className='py-8'>
                            <Typography variant='body2' color='text.secondary'>
                              Aucun article ajouté pour le moment
                            </Typography>
                            <Box className='flex gap-2 justify-center mt-2'>
                              <Button variant='outlined' size='small' onClick={() => handleOpenArticleModal()}>
                                Ajouter un article
                              </Button>
                              <Button variant='contained' size='small' onClick={() => setNewArticleModalOpen(true)}>
                                Créer un nouvel article
                              </Button>
                            </Box>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Summary Section */}
          <Grid container spacing={6} className='mt-6'>
            <Grid size={{ xs: 12, md: 8 }}>
              <Card>
                <CardHeader
                  title='Informations complémentaires'
                  action={
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={imprimerAvecObservations}
                          onChange={e => setImprimerAvecObservations(e.target.checked)}
                          size='small'
                        />
                      }
                      label='Imprimer avec observations'
                      className='text-sm'
                    />
                  }
                />
                <CardContent className='p-0'>
                  <Tabs
                    value={observationsTab}
                    onChange={(_, newValue) => setObservationsTab(newValue)}
                    variant='fullWidth'
                    sx={{ borderBottom: 1, borderColor: 'divider' }}
                  >
                    <Tab label='OBSERVATION' />
                    <Tab label='TAX' />
                    <Tab label='LIVRAISON' />
                    <Tab label='CAISSE' />
                    <Tab label='HISTOR' />
                  </Tabs>

                  <Box className='p-4'>
                    {/* TOTAUX Tab */}
                    {observationsTab === 0 && (
                      <Box>
                        <TextField
                          fullWidth
                          multiline
                          rows={4}
                          placeholder='Ajouter des observations ou conditions particulières...'
                          value={formData.observations}
                          onChange={e => handleInputChange('observations', e.target.value)}
                          label='Observations générales'
                        />
                      </Box>
                    )}

                    {/* TAX Tab */}
                    {observationsTab === 1 && (
                      <Box>
                        <Typography variant='h6' className='mb-4'>
                          Détail des taxes
                        </Typography>
                        <TableContainer component={Paper} elevation={0}>
                          <Table size='small'>
                            <TableHead>
                              <TableRow>
                                <TableCell>
                                  <strong>Taxe</strong>
                                </TableCell>
                                <TableCell align='right'>
                                  <strong>Base</strong>
                                </TableCell>
                                <TableCell align='center'>
                                  <strong>%</strong>
                                </TableCell>
                                <TableCell align='right'>
                                  <strong>Montant</strong>
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {/* Calculate tax breakdown by rate */}
                              {(() => {
                                const taxBreakdown = articles.reduce(
                                  (acc, article) => {
                                    const rate = article.tauxTVA

                                    if (!acc[rate]) {
                                      acc[rate] = { base: 0, montant: 0 }
                                    }

                                    acc[rate].base += article.montantHT
                                    acc[rate].montant += article.montantTVA

                                    return acc
                                  },
                                  {} as Record<number, { base: number; montant: number }>
                                )

                                return Object.entries(taxBreakdown).map(([rate, data]) => (
                                  <TableRow key={rate}>
                                    <TableCell>TVA</TableCell>
                                    <TableCell align='right'>{formatCurrency(data.base)}</TableCell>
                                    <TableCell align='center'>{rate}%</TableCell>
                                    <TableCell align='right'>{formatCurrency(data.montant)}</TableCell>
                                  </TableRow>
                                ))
                              })()}

                              {/* FODEC if applicable */}
                              {articles.some(article => article.tauxTVA > 0) && (
                                <TableRow>
                                  <TableCell>FODEC</TableCell>
                                  <TableCell align='right'>{formatCurrency(montantHTBrut)}</TableCell>
                                  <TableCell align='center'>1%</TableCell>
                                  <TableCell align='right'>{formatCurrency(montantHTBrut * 0.01)}</TableCell>
                                </TableRow>
                              )}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Box>
                    )}

                    {/* LIVRAISON Tab */}
                    {observationsTab === 2 && (
                      <Box className='space-y-4'>
                        <Typography variant='h6'>Informations de livraison</Typography>
                        <Grid container spacing={3}>
                          <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                              fullWidth
                              label='Mode de livraison'
                              placeholder='Ex: Livraison à domicile'
                              size='small'
                            />
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                              fullWidth
                              type='date'
                              label='Date de livraison prévue'
                              InputLabelProps={{ shrink: true }}
                              size='small'
                            />
                          </Grid>
                          <Grid size={{ xs: 12 }}>
                            <TextField
                              fullWidth
                              label='Adresse de livraison'
                              placeholder='Si différente de l\"adresse de facturation'
                              size='small'
                            />
                          </Grid>
                          <Grid size={{ xs: 12 }}>
                            <TextField
                              fullWidth
                              multiline
                              rows={2}
                              label='Instructions de livraison'
                              placeholder='Instructions spéciales pour la livraison...'
                              size='small'
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    )}

                    {/* CAISSE Tab */}
                    {observationsTab === 3 && (
                      <Box className='space-y-4'>
                        <Typography variant='h6'>Mode de règlement</Typography>
                        <Grid container spacing={3}>
                          <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                              select
                              fullWidth
                              label='Mode de règlement'
                              value={formData.modePaiement}
                              onChange={e => handleInputChange('modePaiement', e.target.value)}
                              size='small'
                            >
                              <MenuItem value='especes'>Espèces</MenuItem>
                              <MenuItem value='carte'>Carte bancaire</MenuItem>
                              <MenuItem value='virement'>Virement</MenuItem>
                              <MenuItem value='cheque'>Chèque</MenuItem>
                            </TextField>
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6 }}>
                            <TextField
                              fullWidth
                              type='date'
                              label='Échéance'
                              value={formData.dateEcheance}
                              onChange={e => handleInputChange('dateEcheance', e.target.value)}
                              InputLabelProps={{ shrink: true }}
                              size='small'
                            />
                          </Grid>
                          <Grid size={{ xs: 12 }}>
                            <TextField
                              fullWidth
                              label='N° commande client'
                              placeholder='Référence de commande du client'
                              size='small'
                            />
                          </Grid>
                          <Grid size={{ xs: 12 }}>
                            <Box className='flex items-center gap-2 p-2'>
                              <Checkbox size='small' />
                              <Typography variant='body2'>Imprimé</Typography>
                            </Box>
                          </Grid>
                        </Grid>
                      </Box>
                    )}

                    {/* HISTOR Tab */}
                    {observationsTab === 4 && (
                      <Box className='space-y-4'>
                        <Typography variant='h6'>Historique de la facture</Typography>
                        <Box className='space-y-3'>
                          <Box className='flex items-start gap-3 p-3  rounded'>
                            <Box className='w-2 h-2 rounded-full bg-green-500 mt-2'></Box>
                            <Box>
                              <Typography variant='body2' className='font-medium'>
                                Facture créée
                              </Typography>
                              <Typography variant='caption' color='text.secondary'>
                                {formData.dateFacture ? formData.dateFacture : 'En cours de création'}
                              </Typography>
                              <Typography variant='caption' color='text.secondary' className='block'>
                                Statut: {formData.status}
                              </Typography>
                            </Box>
                          </Box>

                          {formData.status !== 'brouillon' && (
                            <Box className='flex items-start gap-3 p-3 bg-blue-50 rounded'>
                              <Box className='w-2 h-2 rounded-full bg-blue-500 mt-2'></Box>
                              <Box>
                                <Typography variant='body2' className='font-medium'>
                                  Facture envoyée
                                </Typography>
                                <Typography variant='caption' color='text.secondary'>
                                  Email envoyé à {formData.clientEmail}
                                </Typography>
                              </Box>
                            </Box>
                          )}

                          {formData.status === 'payee' && (
                            <Box className='flex items-start gap-3 p-3 bg-green-50 rounded'>
                              <Box className='w-2 h-2 rounded-full bg-green-500 mt-2'></Box>
                              <Box>
                                <Typography variant='body2' className='font-medium'>
                                  Paiement reçu
                                </Typography>
                                <Typography variant='caption' color='text.secondary'>
                                  Montant: {formatCurrency(montantTTC)}
                                </Typography>
                              </Box>
                            </Box>
                          )}

                          <Box className='mt-4'>
                            <TextField
                              fullWidth
                              multiline
                              rows={2}
                              label='Ajouter une note'
                              placeholder='Note interne (non visible sur la facture)...'
                              size='small'
                            />
                          </Box>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              {/* Totals */}
              <Card>
                <CardHeader title='Totaux' />
                <CardContent>
                  <Box className='space-y-3'>
                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Lignes:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {articles.length}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Total H.T Brut:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {formatCurrency(montantHTBrut)}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Total Remise:</Typography>
                      <Box className='flex items-center gap-2'>
                        <TextField
                          size='small'
                          type='number'
                          value={formData.remise}
                          onChange={e => handleInputChange('remise', parseFloat(e.target.value) || 0)}
                          inputProps={{ min: 0, step: 0.001 }}
                          sx={{ width: '80px' }}
                        />
                        <Typography variant='body2' color='warning.main'>
                          R.G
                        </Typography>
                      </Box>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Total H.T:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {formatCurrency(montantHT)}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Escompte:</Typography>
                      <Box className='flex items-center gap-2'>
                        <TextField
                          size='small'
                          type='number'
                          value={formData.escompte}
                          onChange={e => handleInputChange('escompte', parseFloat(e.target.value) || 0)}
                          inputProps={{ min: 0, step: 0.001 }}
                          sx={{ width: '80px' }}
                        />
                        <Typography variant='body2' color='info.main'>
                          ESC
                        </Typography>
                      </Box>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Total H.T Net:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {formatCurrency(montantHTNet)}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Total Tax:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {formatCurrency(montantTVA)}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Timbre:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {formatCurrency(0)}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Total TTC:</Typography>
                      <Typography variant='body2' className='font-mono'>
                        {formatCurrency(montantTTCBrut)}
                      </Typography>
                    </Box>

                    <Box className='flex justify-between items-center'>
                      <Typography variant='body2'>Réduction:</Typography>
                      <Box className='flex items-center gap-2'>
                        <TextField
                          size='small'
                          type='number'
                          value={formData.reduction}
                          onChange={e => handleInputChange('reduction', parseFloat(e.target.value) || 0)}
                          inputProps={{ min: 0, step: 0.001 }}
                          sx={{ width: '80px' }}
                        />
                        <Typography variant='body2' color='success.main'>
                          RED
                        </Typography>
                      </Box>
                    </Box>

                    <Divider />

                    <Box className='flex justify-between items-center'>
                      <Typography variant='h6' className='font-bold'>
                        Net à payer:
                      </Typography>
                      <Typography variant='h6' className='font-bold text-green-600'>
                        {formatCurrency(montantTTC)}
                      </Typography>
                    </Box>

                    {/* Action Buttons */}
                    <Box className='space-y-2 pt-4'>
                      <Button
                        fullWidth
                        variant='contained'
                        onClick={handleSubmit}
                        className='bg-green-600 hover:bg-green-700'
                      >
                        Enregistrer
                      </Button>

                      <Button
                        fullWidth
                        variant='outlined'
                        onClick={() => {
                          handleInputChange('status', 'envoyee')
                          setTimeout(() => {
                            const { montantHT, montantTVA, montantTTC } = calculateTotals()

                            const invoiceData: Partial<InvoiceType> = {
                              numeroFacture: formData.numeroFacture,
                              dateFacture: formData.dateFacture,
                              dateEcheance: formData.dateEcheance,
                              clientId: formData.clientId,
                              clientNom: formData.clientNom,
                              clientEmail: formData.clientEmail,
                              clientAdresse: formData.clientAdresse,
                              clientTelephone: formData.clientTelephone,
                              clientMatFiscal: formData.clientMatFiscal,
                              clientRegistreCommerce: formData.clientRegistreCommerce,
                              clientCodeCategorie: formData.clientCodeCategorie,
                              clientRegimeTVA: formData.clientRegimeTVA,
                              depotId: formData.depotId,
                              depotNom: formData.depotNom,
                              vendeurId: formData.vendeurId,
                              vendeurNom: formData.vendeurNom,
                              modePaiement: formData.modePaiement,
                              status: 'envoyee',
                              observations: formData.observations,
                              remise: formData.remise,
                              tauxTVA: formData.tauxTVA,
                              typeImpression: formData.typeImpression,
                              articles,
                              montantHT,
                              montantTVA,
                              montantTTC
                            }

                            onSave(invoiceData)
                          }, 100)
                        }}
                        className='border-blue-500 text-blue-600 hover:bg-blue-50'
                      >
                        Envoyer
                      </Button>

                      <Button fullWidth variant='outlined' className='border-gray-500 text-gray-600 hover:bg-gray-50'>
                        Imprimer
                      </Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Article Modal */}
      <Dialog open={articleModalOpen} onClose={handleCloseArticleModal} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Box className='flex items-center justify-between'>
            <Typography variant='h6'>
              {editingArticleIndex !== null ? "Modifier l'article" : 'Sélectionner un article'}
            </Typography>
            <Box className='flex items-center gap-2'>
              <Chip size='small' label={`${mockArticles.length} articles`} variant='outlined' />
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            {/* Article Selection Section */}
            <Card className='mb-4'>
              <CardHeader
                title='Sélection de l\"article'
                titleTypographyProps={{ variant: 'h6' }}
                action={
                  <Box className='flex gap-2'>
                    <TextField
                      size='small'
                      placeholder='Rechercher par référence...'
                      value={articleSearchTerm}
                      onChange={e => setArticleSearchTerm(e.target.value)}
                      className='min-w-[200px]'
                    />
                    <TextField
                      select
                      size='small'
                      value={articleFamilleFilter}
                      onChange={e => setArticleFamilleFilter(e.target.value)}
                      label='Famille'
                      className='min-w-[120px]'
                    >
                      <MenuItem value=''>Toutes</MenuItem>
                      {mockCategories.map(cat => (
                        <MenuItem key={cat} value={cat}>
                          {cat}
                        </MenuItem>
                      ))}
                    </TextField>
                    <TextField
                      select
                      size='small'
                      value={articleMarqueFilter}
                      onChange={e => setArticleMarqueFilter(e.target.value)}
                      label='Marque'
                      className='min-w-[120px]'
                    >
                      <MenuItem value=''>Toutes</MenuItem>
                      <MenuItem value='Dell'>Dell</MenuItem>
                      <MenuItem value='Logitech'>Logitech</MenuItem>
                      <MenuItem value='Corsair'>Corsair</MenuItem>
                    </TextField>
                  </Box>
                }
              />
              <CardContent className='p-0'>
                <TableContainer component={Paper} elevation={0} style={{ maxHeight: 300 }}>
                  <Table stickyHeader size='small'>
                    <TableHead>
                      <TableRow>
                        <TableCell width={80}>REF</TableCell>
                        <TableCell>DESIGNATION</TableCell>
                        <TableCell width={120} align='right'>
                          PRIX PUB
                        </TableCell>
                        <TableCell width={120} align='right'>
                          PRIX REV
                        </TableCell>
                        <TableCell width={100} align='center'>
                          STOCK
                        </TableCell>
                        <TableCell width={80} align='center'>
                          GAMME
                        </TableCell>
                        <TableCell width={60} align='center'>
                          Sélection
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredArticles.map(article => {
                        const isSelected = articleForm.articleId === article.id

                        return (
                          <TableRow
                            key={article.id}
                            hover
                            selected={isSelected}
                            className={isSelected ? 'bg-primary-50' : 'cursor-pointer'}
                            onClick={() => handleArticleSelect(article)}
                          >
                            <TableCell>
                              <Typography variant='body2' className='font-mono text-xs'>
                                {article.reference}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant='body2' className='font-medium'>
                                {article.designation}
                              </Typography>
                              <Typography variant='caption' color='text.secondary'>
                                {article.categorie}
                              </Typography>
                            </TableCell>
                            <TableCell align='right'>
                              <Typography variant='body2' className='font-medium'>
                                {formatCurrency(article.prixUnitaire)}
                              </Typography>
                            </TableCell>
                            <TableCell align='right'>
                              <Typography variant='body2'>{formatCurrency(article.prixUnitaire * 0.85)}</Typography>
                            </TableCell>
                            <TableCell align='center'>
                              <Chip
                                size='small'
                                label={article.stockDisponible}
                                color={
                                  article.stockDisponible > 10
                                    ? 'success'
                                    : article.stockDisponible > 0
                                      ? 'warning'
                                      : 'error'
                                }
                                variant='outlined'
                              />
                            </TableCell>
                            <TableCell align='center'>
                              <Chip size='small' label={article.tauxTVA + '%'} variant='outlined' />
                            </TableCell>
                            <TableCell align='center'>{isSelected && <span>✓</span>}</TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>

            {/* Article Details Form */}
            {articleForm.articleId && (
              <Card>
                <CardHeader title='Détails de l\"article' titleTypographyProps={{ variant: 'h6' }} />
                <CardContent>
                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label='Désignation'
                        value={articleForm.designation}
                        onChange={e => handleArticleFormChange('designation', e.target.value)}
                        required
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label='Référence'
                        value={articleForm.reference}
                        onChange={e => handleArticleFormChange('reference', e.target.value)}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField
                        fullWidth
                        type='number'
                        label='Quantité'
                        value={articleForm.quantite}
                        onChange={e => handleArticleFormChange('quantite', parseFloat(e.target.value) || 0)}
                        inputProps={{ min: 0, step: 1 }}
                        required
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField
                        fullWidth
                        type='number'
                        label='Prix unitaire (TND)'
                        value={articleForm.prixUnitaire}
                        onChange={e => handleArticleFormChange('prixUnitaire', parseFloat(e.target.value) || 0)}
                        inputProps={{ min: 0, step: 0.001 }}
                        required
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField
                        fullWidth
                        type='number'
                        label='Taux TVA (%)'
                        value={articleForm.tauxTVA}
                        onChange={e => handleArticleFormChange('tauxTVA', parseFloat(e.target.value) || 0)}
                        inputProps={{ min: 0, max: 100, step: 0.1 }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField fullWidth label='Montant HT' value={formatCurrency(articleForm.montantHT)} disabled />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField
                        fullWidth
                        label='Montant TVA'
                        value={formatCurrency(articleForm.montantTVA)}
                        disabled
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                      <TextField
                        fullWidth
                        label='Montant TTC'
                        value={formatCurrency(articleForm.montantTTC)}
                        disabled
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Box className='flex justify-between w-full'>
            <Box>
              {articleForm.articleId && (
                <Typography variant='body2' color='text.secondary'>
                  Article sélectionné: {articleForm.designation}
                </Typography>
              )}
            </Box>
            <Box className='flex gap-2'>
              <Button onClick={handleCloseArticleModal}>Annuler</Button>
              <Button
                onClick={handleSaveArticle}
                variant='contained'
                disabled={!articleForm.designation || articleForm.prixUnitaire <= 0}
              >
                {editingArticleIndex !== null ? 'Modifier' : 'Ajouter'}
              </Button>
            </Box>
          </Box>
        </DialogActions>
      </Dialog>

      {/* New Article Modal */}
      <Dialog open={newArticleModalOpen} onClose={() => setNewArticleModalOpen(false)} maxWidth='md' fullWidth>
        <DialogTitle>Créer un nouvel article</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Désignation'
                  value={newArticleForm.designation}
                  onChange={e => setNewArticleForm(prev => ({ ...prev, designation: e.target.value }))}
                  required
                  placeholder='Ex: Service de consultation'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Référence'
                  value={newArticleForm.reference}
                  onChange={e => setNewArticleForm(prev => ({ ...prev, reference: e.target.value }))}
                  required
                  placeholder='Ex: CONS-001'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth required>
                  <InputLabel>Catégorie</InputLabel>
                  <Select
                    value={newArticleForm.categorie}
                    onChange={e => setNewArticleForm(prev => ({ ...prev, categorie: e.target.value }))}
                    label='Catégorie'
                  >
                    {mockCategories.map(categorie => (
                      <MenuItem key={categorie} value={categorie}>
                        {categorie}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 3 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Prix unitaire (TND)'
                  value={newArticleForm.prixUnitaire}
                  onChange={e =>
                    setNewArticleForm(prev => ({ ...prev, prixUnitaire: parseFloat(e.target.value) || 0 }))
                  }
                  inputProps={{ min: 0, step: 0.001 }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 3 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Taux TVA (%)'
                  value={newArticleForm.tauxTVA}
                  onChange={e => setNewArticleForm(prev => ({ ...prev, tauxTVA: parseFloat(e.target.value) || 0 }))}
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label='Description'
                  value={newArticleForm.description}
                  onChange={e => setNewArticleForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder='Description détaillée de l\"article ou service...'
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNewArticleModalOpen(false)}>Annuler</Button>
          <Button
            onClick={() => {
              // Handle save new article logic here
              setNewArticleModalOpen(false)
            }}
            variant='contained'
            disabled={
              !newArticleForm.designation ||
              !newArticleForm.reference ||
              !newArticleForm.categorie ||
              newArticleForm.prixUnitaire <= 0
            }
          >
            Créer et ajouter
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Client Modal - Enhanced */}
      <Dialog open={clientModalOpen} onClose={() => setClientModalOpen(false)} maxWidth='md' fullWidth>
        <DialogTitle>Créer un nouveau client</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Nom du client'
                  value={newClientForm.nom}
                  onChange={e => setNewClientForm(prev => ({ ...prev, nom: e.target.value }))}
                  required
                  placeholder='Ex: SARL TechSolutions'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  select
                  fullWidth
                  label='Type de client'
                  value={newClientForm.typeClient}
                  onChange={e => setNewClientForm(prev => ({ ...prev, typeClient: e.target.value }))}
                  required
                >
                  <MenuItem value='Entreprise'>Entreprise</MenuItem>
                  <MenuItem value='Particulier'>Particulier</MenuItem>
                  <MenuItem value='Administration'>Administration</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Email'
                  type='email'
                  value={newClientForm.email}
                  onChange={e => setNewClientForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                  placeholder='contact@exemple.com'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Matricule fiscal'
                  value={newClientForm.matFiscal}
                  onChange={e => setNewClientForm(prev => ({ ...prev, matFiscal: e.target.value }))}
                  placeholder='Ex: 1234567A'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Registre de commerce'
                  value={newClientForm.registreCommerce}
                  onChange={e => setNewClientForm(prev => ({ ...prev, registreCommerce: e.target.value }))}
                  placeholder='Ex: RC123456'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  select
                  fullWidth
                  label='Code catégorie'
                  value={newClientForm.codeCategorie}
                  onChange={e => setNewClientForm(prev => ({ ...prev, codeCategorie: e.target.value }))}
                >
                  <MenuItem value='A'>A</MenuItem>
                  <MenuItem value='B'>B</MenuItem>
                  <MenuItem value='C'>C</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label='Adresse'
                  value={newClientForm.adresse}
                  onChange={e => setNewClientForm(prev => ({ ...prev, adresse: e.target.value }))}
                  required
                  placeholder='123 Avenue Habib Bourguiba'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label='Code postal'
                  value={newClientForm.codePostal}
                  onChange={e => setNewClientForm(prev => ({ ...prev, codePostal: e.target.value }))}
                  placeholder='1000'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label='Ville'
                  value={newClientForm.ville}
                  onChange={e => setNewClientForm(prev => ({ ...prev, ville: e.target.value }))}
                  required
                  placeholder='Tunis'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label='Téléphone'
                  value={newClientForm.telephone}
                  onChange={e => setNewClientForm(prev => ({ ...prev, telephone: e.target.value }))}
                  placeholder='+216 71 123 456'
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setClientModalOpen(false)}>Annuler</Button>
          <Button
            onClick={() => {
              // Handle save new client logic here
              setClientModalOpen(false)
            }}
            variant='contained'
            disabled={!newClientForm.nom || !newClientForm.email || !newClientForm.adresse || !newClientForm.ville}
          >
            Créer et sélectionner
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Depot Modal */}
      <Dialog open={depotModalOpen} onClose={() => setDepotModalOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle>Créer un nouveau dépôt</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label='Nom du dépôt'
                  value={newDepotForm.nom}
                  onChange={e => setNewDepotForm(prev => ({ ...prev, nom: e.target.value }))}
                  required
                  placeholder='Ex: Dépôt Principal'
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label='Adresse'
                  value={newDepotForm.adresse}
                  onChange={e => setNewDepotForm(prev => ({ ...prev, adresse: e.target.value }))}
                  required
                  placeholder='Ex: Zone Industrielle'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Ville'
                  value={newDepotForm.ville}
                  onChange={e => setNewDepotForm(prev => ({ ...prev, ville: e.target.value }))}
                  required
                  placeholder='Tunis'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Téléphone'
                  value={newDepotForm.telephone}
                  onChange={e => setNewDepotForm(prev => ({ ...prev, telephone: e.target.value }))}
                  placeholder='+216 71 123 456'
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label='Responsable'
                  value={newDepotForm.responsable}
                  onChange={e => setNewDepotForm(prev => ({ ...prev, responsable: e.target.value }))}
                  placeholder='Nom du responsable'
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDepotModalOpen(false)}>Annuler</Button>
          <Button
            onClick={() => {
              // Handle save new depot logic here
              setDepotModalOpen(false)
            }}
            variant='contained'
            disabled={!newDepotForm.nom || !newDepotForm.adresse || !newDepotForm.ville}
          >
            Créer et sélectionner
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Vendeur Modal */}
      <Dialog open={vendeurModalOpen} onClose={() => setVendeurModalOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle>Créer un nouveau vendeur</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label='Nom du vendeur'
                  value={newVendeurForm.nom}
                  onChange={e => setNewVendeurForm(prev => ({ ...prev, nom: e.target.value }))}
                  required
                  placeholder='Ex: Ahmed Ben Ali'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Email'
                  type='email'
                  value={newVendeurForm.email}
                  onChange={e => setNewVendeurForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                  placeholder='ahmed@company.com'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Téléphone'
                  value={newVendeurForm.telephone}
                  onChange={e => setNewVendeurForm(prev => ({ ...prev, telephone: e.target.value }))}
                  placeholder='+216 98 123 456'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Région'
                  value={newVendeurForm.region}
                  onChange={e => setNewVendeurForm(prev => ({ ...prev, region: e.target.value }))}
                  placeholder='Ex: Nord, Centre, Sud'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Commission (%)'
                  value={newVendeurForm.commission}
                  onChange={e => setNewVendeurForm(prev => ({ ...prev, commission: parseFloat(e.target.value) || 0 }))}
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  select
                  fullWidth
                  label='Statut'
                  value={newVendeurForm.statut}
                  onChange={e => setNewVendeurForm(prev => ({ ...prev, statut: e.target.value }))}
                >
                  <MenuItem value='Actif'>Actif</MenuItem>
                  <MenuItem value='Inactif'>Inactif</MenuItem>
                  <MenuItem value='Suspendu'>Suspendu</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setVendeurModalOpen(false)}>Annuler</Button>
          <Button
            onClick={() => {
              // Handle save new vendeur logic here
              setVendeurModalOpen(false)
            }}
            variant='contained'
            disabled={!newVendeurForm.nom || !newVendeurForm.email}
          >
            Créer et sélectionner
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default InvoiceForm
