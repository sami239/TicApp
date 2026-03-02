'use client'

// React Imports
import { useState, useEffect } from 'react'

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
import IconButton from '@mui/material/IconButton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Autocomplete from '@mui/material/Autocomplete'
import Chip from '@mui/material/Chip'
import Alert from '@mui/material/Alert'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Types
import type { DeliveryNoteType, DeliveryArticleType } from './page'

interface DeliveryNoteFormProps {
  deliveryNote?: DeliveryNoteType | null
  onSave: () => void
  onCancel: () => void
}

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

// Categories for new articles
const mockCategories = ['Informatique', 'Bureau', 'Mobilier', 'Électronique', 'Accessoires']

// Units of measure
const mockUnites = ['pièce', 'kg', 'litre', 'mètre', 'boîte', 'carton']

const DeliveryNoteForm = ({ deliveryNote, onSave, onCancel }: DeliveryNoteFormProps) => {
  //const t = useT()
  const isEdit = Boolean(deliveryNote)

  // Form state
  const [formData, setFormData] = useState({
    numeroBonSortie: '',
    dateBonSortie: '',
    dateLivraison: '',
    clientId: '',
    clientNom: '',
    clientEmail: '',
    clientAdresse: '',
    clientTelephone: '',
    adresseLivraison: '',
    transporteur: '',
    numeroCommande: '',
    status: 'preparation' as DeliveryNoteType['status'],
    priorite: 'normale' as DeliveryNoteType['priorite'],
    typelivraison: 'standard' as DeliveryNoteType['typelivraison'],
    observations: '',
    fraisTransport: 0
  })

  const [articles, setArticles] = useState<DeliveryArticleType[]>([])
  const [selectedClient, setSelectedClient] = useState<(typeof mockClients)[0] | null>(null)

  // Modal states
  const [articleModalOpen, setArticleModalOpen] = useState(false)
  const [newArticleModalOpen, setNewArticleModalOpen] = useState(false)
  const [editingArticleIndex, setEditingArticleIndex] = useState<number | null>(null)

  // Article modal form state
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

  // New article form state
  const [newArticleForm, setNewArticleForm] = useState({
    designation: '',
    reference: '',
    categorie: '',
    stock: 0,
    uniteMesure: 'pièce',
    emplacement: '',
    poids: 0,
    prix: 0,
    description: ''
  })

  // Initialize form data
  useEffect(() => {
    if (deliveryNote) {
      setFormData({
        numeroBonSortie: deliveryNote.numeroBonSortie,
        dateBonSortie: deliveryNote.dateBonSortie,
        dateLivraison: deliveryNote.dateLivraison,
        clientId: deliveryNote.clientId,
        clientNom: deliveryNote.clientNom,
        clientEmail: deliveryNote.clientEmail,
        clientAdresse: deliveryNote.clientAdresse,
        clientTelephone: deliveryNote.clientTelephone,
        adresseLivraison: deliveryNote.adresseLivraison,
        transporteur: deliveryNote.transporteur,
        numeroCommande: deliveryNote.numeroCommande,
        status: deliveryNote.status,
        priorite: deliveryNote.priorite,
        typelivraison: deliveryNote.typelivraison,
        observations: deliveryNote.observations,
        fraisTransport: deliveryNote.fraisTransport
      })
      setArticles(deliveryNote.articles || [])

      // Find and set selected client
      const client = mockClients.find(c => c.id === deliveryNote.clientId)

      if (client) {
        setSelectedClient(client)
      }
    } else {
      // Generate new delivery note number for new notes
      const today = new Date()
      const year = today.getFullYear()
      const month = String(today.getMonth() + 1).padStart(2, '0')
      const day = String(today.getDate()).padStart(2, '0')

      const randomNum = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, '0')

      setFormData(prev => ({
        ...prev,
        numeroBonSortie: `BS-${year}-${month}${day}-${randomNum}`,
        dateBonSortie: today.toISOString().split('T')[0],
        dateLivraison: new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }))
    }
  }, [deliveryNote])

  // Calculate totals
  const calculateTotals = () => {
    const quantiteTotale = articles.reduce((sum, article) => sum + article.quantiteDemandee, 0)

    const poidTotal = articles.reduce((sum, article) => {
      const articleData = mockArticles.find(a => a.id === article.articleId)

      return sum + (articleData?.poids || 0) * article.quantiteDemandee
    }, 0)

    return { quantiteTotale, poidTotal }
  }

  const { quantiteTotale, poidTotal } = calculateTotals()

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
        adresseLivraison: prev.adresseLivraison || client.adresse
      }))
    } else {
      setFormData(prev => ({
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

  // Article modal handlers
  const handleOpenArticleModal = (index?: number) => {
    if (index !== undefined) {
      setEditingArticleIndex(index)
      const article = articles[index]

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

  const handleCloseArticleModal = () => {
    setArticleModalOpen(false)
    setEditingArticleIndex(null)
  }

  const handleArticleFormChange = (field: string, value: any) => {
    setArticleForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleArticleSelect = (selectedArticle: (typeof mockArticles)[0] | null) => {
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

  const handleSaveArticle = () => {
    const newArticle: DeliveryArticleType = {
      id: editingArticleIndex !== null ? articles[editingArticleIndex].id : `temp-${Date.now()}`,
      ...articleForm
    }

    if (editingArticleIndex !== null) {
      // Edit existing article
      setArticles(prev => {
        const updated = [...prev]

        updated[editingArticleIndex] = newArticle

        return updated
      })
    } else {
      // Add new article
      setArticles(prev => [...prev, newArticle])
    }

    handleCloseArticleModal()
  }

  const handleRemoveArticle = (index: number) => {
    setArticles(prev => prev.filter((_, i) => i !== index))
  }

  // New article modal handlers
  const handleOpenNewArticleModal = () => {
    setNewArticleForm({
      designation: '',
      reference: '',
      categorie: '',
      stock: 0,
      uniteMesure: 'pièce',
      emplacement: '',
      poids: 0,
      prix: 0,
      description: ''
    })
    setNewArticleModalOpen(true)
  }

  const handleCloseNewArticleModal = () => {
    setNewArticleModalOpen(false)
  }

  const handleNewArticleFormChange = (field: string, value: any) => {
    setNewArticleForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSaveNewArticle = () => {
    // Generate new article ID
    const newId = `ART${String(mockArticles.length + 1).padStart(3, '0')}`

    const newArticleData = {
      id: newId,
      ...newArticleForm
    }

    // Add to mock articles (in real app, this would be an API call)
    mockArticles.push(newArticleData)

    // Automatically add to current delivery
    const deliveryArticle: DeliveryArticleType = {
      id: `temp-${Date.now()}`,
      articleId: newId,
      designation: newArticleData.designation,
      reference: newArticleData.reference,
      quantiteDemandee: 1,
      quantiteLivree: 0,
      quantiteStock: newArticleData.stock,
      uniteMesure: newArticleData.uniteMesure,
      emplacement: newArticleData.emplacement,
      numeroLot: '',
      observations: ''
    }

    setArticles(prev => [...prev, deliveryArticle])
    handleCloseNewArticleModal()
  }

  const handleSubmit = () => {
    // Validation would go here
    const deliveryNoteData: DeliveryNoteType = {
      id: deliveryNote?.id || `new-${Date.now()}`,
      ...formData,
      articles,
      poidTotal,
      nombreColis: Math.ceil(quantiteTotale / 10),
      createdAt: deliveryNote?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    console.log('Saving delivery note:', deliveryNoteData)
    onSave()
  }

  const checkStockAvailability = (article: DeliveryArticleType) => {
    return article.quantiteDemandee <= article.quantiteStock
  }

  const getStockStatus = (article: DeliveryArticleType) => {
    if (article.quantiteStock === 0) return { color: 'error', text: 'Rupture' }
    if (article.quantiteStock < 10) return { color: 'warning', text: 'Faible' }

    return { color: 'success', text: 'Disponible' }
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Typography variant='h4' className='font-bold'>
          {isEdit ? 'Modifier le bon de sortie' : 'Nouveau bon de sortie'}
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
        {/* Main Form */}
        <Grid size={{ xs: 12, md: 8 }}>
          {/* Delivery Note Details */}
          <Card>
            <CardHeader title='Détails du bon de sortie' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label='Numéro de bon de sortie'
                    value={formData.numeroBonSortie}
                    onChange={e => handleInputChange('numeroBonSortie', e.target.value)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label='Numéro de commande'
                    value={formData.numeroCommande}
                    onChange={e => handleInputChange('numeroCommande', e.target.value)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    type='date'
                    label='Date de sortie'
                    value={formData.dateBonSortie}
                    onChange={e => handleInputChange('dateBonSortie', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    type='date'
                    label='Date de livraison prévue'
                    value={formData.dateLivraison}
                    onChange={e => handleInputChange('dateLivraison', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    label='Statut'
                    value={formData.status}
                    onChange={e => handleInputChange('status', e.target.value)}
                  >
                    <MenuItem value='preparation'>En préparation</MenuItem>
                    <MenuItem value='pret'>Prêt</MenuItem>
                    <MenuItem value='expedie'>Expédié</MenuItem>
                    <MenuItem value='livre'>Livré</MenuItem>
                    <MenuItem value='annule'>Annulé</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    label='Priorité'
                    value={formData.priorite}
                    onChange={e => handleInputChange('priorite', e.target.value)}
                  >
                    <MenuItem value='normale'>Normale</MenuItem>
                    <MenuItem value='urgente'>Urgente</MenuItem>
                    <MenuItem value='tres_urgente'>Très urgente</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    select
                    fullWidth
                    label='Type de livraison'
                    value={formData.typelivraison}
                    onChange={e => handleInputChange('typelivraison', e.target.value)}
                  >
                    <MenuItem value='standard'>Livraison standard</MenuItem>
                    <MenuItem value='express'>Livraison express</MenuItem>
                    <MenuItem value='retrait_magasin'>Retrait en magasin</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Client Information */}
          <Card className='mt-6'>
            <CardHeader title='Informations client' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12 }}>
                  <Autocomplete
                    options={mockClients}
                    getOptionLabel={option => option.nom}
                    value={selectedClient}
                    onChange={(_, newValue) => handleClientSelect(newValue)}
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
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label='Nom du client'
                    value={formData.clientNom}
                    onChange={e => handleInputChange('clientNom', e.target.value)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label='Email du client'
                    type='email'
                    value={formData.clientEmail}
                    onChange={e => handleInputChange('clientEmail', e.target.value)}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label='Adresse de facturation'
                    value={formData.clientAdresse}
                    onChange={e => handleInputChange('clientAdresse', e.target.value)}
                    multiline
                    rows={2}
                    required
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label='Adresse de livraison'
                    value={formData.adresseLivraison}
                    onChange={e => handleInputChange('adresseLivraison', e.target.value)}
                    multiline
                    rows={2}
                    required
                    helperText="Laissez vide pour utiliser l'adresse de facturation"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label='Téléphone du client'
                    value={formData.clientTelephone}
                    onChange={e => handleInputChange('clientTelephone', e.target.value)}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Transport Information */}
          <Card className='mt-6'>
            <CardHeader title='Informations de transport' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Autocomplete
                    options={mockTransporteurs}
                    value={formData.transporteur}
                    onChange={(_, newValue) => handleInputChange('transporteur', newValue || '')}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Transporteur'
                        placeholder='Sélectionner ou saisir un transporteur...'
                        required
                      />
                    )}
                    freeSolo
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    type='number'
                    label='Frais de transport'
                    value={formData.fraisTransport}
                    onChange={e => handleInputChange('fraisTransport', parseFloat(e.target.value) || 0)}
                    inputProps={{ min: 0, step: 0.001 }}
                    InputProps={{ endAdornment: 'TND' }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Delivery Items */}
          <Card className='mt-6'>
            <CardHeader
              title='Articles à livrer'
              action={
                <Box className='flex gap-2'>
                  <Button
                    variant='outlined'
                    startIcon={<i className='tabler-package' />}
                    onClick={() => handleOpenArticleModal()}
                  >
                    Ajouter un article
                  </Button>
                  <Button
                    variant='contained'
                    startIcon={<i className='tabler-plus' />}
                    onClick={handleOpenNewArticleModal}
                  >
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
                      <TableCell>Article</TableCell>
                      <TableCell>Référence</TableCell>
                      <TableCell>Emplacement</TableCell>
                      <TableCell align='center'>Qté demandée</TableCell>
                      <TableCell align='center'>Stock</TableCell>
                      <TableCell>Lot</TableCell>
                      <TableCell align='center'>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {articles.map((article, index) => {
                      const stockStatus = getStockStatus(article)
                      const isStockOk = checkStockAvailability(article)

                      return (
                        <TableRow key={article.id}>
                          <TableCell>
                            <Typography variant='body2' className='font-medium'>
                              {article.designation}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant='body2' className='font-mono'>
                              {article.reference}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip size='small' label={article.emplacement || 'N/A'} variant='outlined' />
                          </TableCell>
                          <TableCell align='center'>
                            <Typography variant='body2' color={!isStockOk ? 'error' : 'inherit'}>
                              {article.quantiteDemandee}
                            </Typography>
                          </TableCell>
                          <TableCell align='center'>
                            <Box>
                              <Typography variant='body2' color={stockStatus.color + '.main'}>
                                {article.quantiteStock}
                              </Typography>
                              <Chip
                                size='small'
                                label={stockStatus.text}
                                color={stockStatus.color}
                                variant='outlined'
                              />
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant='body2' className='font-mono'>
                              {article.numeroLot || 'N/A'}
                            </Typography>
                          </TableCell>
                          <TableCell align='center'>
                            <Box className='flex gap-1'>
                              <IconButton size='small' onClick={() => handleOpenArticleModal(index)}>
                                <i className='tabler-edit' />
                              </IconButton>
                              <IconButton size='small' color='error' onClick={() => handleRemoveArticle(index)}>
                                <i className='tabler-trash' />
                              </IconButton>
                            </Box>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                    {articles.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} align='center'>
                          <Box className='py-8'>
                            <Typography variant='body2' color='text.secondary'>
                              Aucun article ajouté pour le moment
                            </Typography>
                            <Box className='flex gap-2 justify-center mt-2'>
                              <Button
                                variant='outlined'
                                size='small'
                                startIcon={<i className='tabler-package' />}
                                onClick={() => handleOpenArticleModal()}
                              >
                                Ajouter un article
                              </Button>
                              <Button
                                variant='contained'
                                size='small'
                                startIcon={<i className='tabler-plus' />}
                                onClick={handleOpenNewArticleModal}
                              >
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

              {/* Stock warnings */}
              {articles.some(a => !checkStockAvailability(a)) && (
                <Box className='p-4'>
                  <Alert severity='warning'>
                    <Typography variant='body2'>
                      <strong>Attention:</strong> Certains articles ont une quantité demandée supérieure au stock
                      disponible.
                    </Typography>
                  </Alert>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Observations */}
          <Card className='mt-6'>
            <CardHeader title='Observations' />
            <CardContent>
              <TextField
                fullWidth
                multiline
                rows={4}
                placeholder='Ajouter des observations ou instructions spéciales...'
                value={formData.observations}
                onChange={e => handleInputChange('observations', e.target.value)}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar - Summary */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardHeader title='Récapitulatif' />
            <CardContent>
              <Box className='space-y-4'>
                <Box className='flex justify-between'>
                  <Typography variant='body1'>Articles différents</Typography>
                  <Typography variant='body1' className='font-medium'>
                    {articles.length}
                  </Typography>
                </Box>

                <Box className='flex justify-between'>
                  <Typography variant='body1'>Quantité totale</Typography>
                  <Typography variant='body1' className='font-medium'>
                    {quantiteTotale}
                  </Typography>
                </Box>

                <Box className='flex justify-between'>
                  <Typography variant='body1'>Poids estimé</Typography>
                  <Typography variant='body1' className='font-medium'>
                    {poidTotal.toFixed(2)} kg
                  </Typography>
                </Box>

                <Box className='flex justify-between'>
                  <Typography variant='body1'>Colis estimés</Typography>
                  <Typography variant='body1' className='font-medium'>
                    {Math.ceil(quantiteTotale / 10)}
                  </Typography>
                </Box>

                {formData.fraisTransport > 0 && (
                  <Box className='flex justify-between'>
                    <Typography variant='body1'>Frais de transport</Typography>
                    <Typography variant='body1' className='font-bold'>
                      {formData.fraisTransport.toFixed(3)} TND
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <Card className='mt-6'>
            <CardHeader title='Actions' />
            <CardContent>
              <Box className='space-y-3'>
                <Button
                  fullWidth
                  variant='contained'
                  onClick={handleSubmit}
                  startIcon={<i className='tabler-device-floppy' />}
                >
                  {isEdit ? 'Mettre à jour' : 'Enregistrer'}
                </Button>

                {!isEdit && (
                  <Button
                    fullWidth
                    variant='outlined'
                    onClick={() => {
                      handleInputChange('status', 'pret')
                      setTimeout(handleSubmit, 100)
                    }}
                    startIcon={<i className='tabler-package' />}
                  >
                    Enregistrer et marquer prêt
                  </Button>
                )}

                <Button
                  fullWidth
                  variant='outlined'
                  color='secondary'
                  onClick={onCancel}
                  startIcon={<i className='tabler-x' />}
                >
                  Annuler
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Form Tips */}
          <Card className='mt-6'>
            <CardHeader title='Conseils' />
            <CardContent>
              <Box className='space-y-3'>
                <Box className='flex items-start gap-2'>
                  <i className='tabler-info-circle text-info-main mt-1' />
                  <Typography variant='body2' color='text.secondary'>
                    Les poids et emplacements sont récupérés automatiquement
                  </Typography>
                </Box>
                <Box className='flex items-start gap-2'>
                  <i className='tabler-lightbulb text-warning-main mt-1' />
                  <Typography variant='body2' color='text.secondary'>
                    Vérifiez les stocks avant de valider la sortie
                  </Typography>
                </Box>
                <Box className='flex items-start gap-2'>
                  <i className='tabler-clock text-success-main mt-1' />
                  <Typography variant='body2' color='text.secondary'>
                    La date de livraison est fixée automatiquement à J+1
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Article Modal */}
      <Dialog open={articleModalOpen} onClose={handleCloseArticleModal} maxWidth='md' fullWidth>
        <DialogTitle>{editingArticleIndex !== null ? "Modifier l'article" : 'Ajouter un article'}</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <Autocomplete
                  options={mockArticles}
                  getOptionLabel={option => option.designation}
                  value={mockArticles.find(a => a.id === articleForm.articleId) || null}
                  onChange={(_, newValue) => handleArticleSelect(newValue)}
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
                        <Typography variant='body2' className='font-medium'>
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
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Quantité demandée'
                  value={articleForm.quantiteDemandee}
                  onChange={e => handleArticleFormChange('quantiteDemandee', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 1 }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Stock disponible'
                  value={articleForm.quantiteStock}
                  onChange={e => handleArticleFormChange('quantiteStock', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 1 }}
                  disabled
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label='Unité de mesure'
                  value={articleForm.uniteMesure}
                  onChange={e => handleArticleFormChange('uniteMesure', e.target.value)}
                  select
                >
                  {mockUnites.map(unite => (
                    <MenuItem key={unite} value={unite}>
                      {unite}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Emplacement'
                  value={articleForm.emplacement}
                  onChange={e => handleArticleFormChange('emplacement', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Numéro de lot'
                  value={articleForm.numeroLot}
                  onChange={e => handleArticleFormChange('numeroLot', e.target.value)}
                  placeholder='Optionnel'
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label='Observations'
                  value={articleForm.observations}
                  onChange={e => handleArticleFormChange('observations', e.target.value)}
                  placeholder='Observations spéciales pour cet article...'
                />
              </Grid>

              {/* Stock warning */}
              {articleForm.quantiteDemandee > articleForm.quantiteStock && (
                <Grid size={{ xs: 12 }}>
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
          <Button onClick={handleCloseArticleModal}>Annuler</Button>
          <Button
            onClick={handleSaveArticle}
            variant='contained'
            disabled={!articleForm.designation || !articleForm.reference}
          >
            {editingArticleIndex !== null ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Article Modal */}
      <Dialog open={newArticleModalOpen} onClose={handleCloseNewArticleModal} maxWidth='md' fullWidth>
        <DialogTitle>Créer un nouvel article</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Désignation'
                  value={newArticleForm.designation}
                  onChange={e => handleNewArticleFormChange('designation', e.target.value)}
                  required
                  placeholder='Ex: Ordinateur portable Dell Latitude'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Référence'
                  value={newArticleForm.reference}
                  onChange={e => handleNewArticleFormChange('reference', e.target.value)}
                  required
                  placeholder='Ex: DELL-LAT-5520'
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth required>
                  <InputLabel>Catégorie</InputLabel>
                  <Select
                    value={newArticleForm.categorie}
                    onChange={e => handleNewArticleFormChange('categorie', e.target.value)}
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

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label='Unité de mesure'
                  value={newArticleForm.uniteMesure}
                  onChange={e => handleNewArticleFormChange('uniteMesure', e.target.value)}
                  select
                  required
                >
                  {mockUnites.map(unite => (
                    <MenuItem key={unite} value={unite}>
                      {unite}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Stock initial'
                  value={newArticleForm.stock}
                  onChange={e => handleNewArticleFormChange('stock', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 1 }}
                  required
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Poids (kg)'
                  value={newArticleForm.poids}
                  onChange={e => handleNewArticleFormChange('poids', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 0.01 }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  type='number'
                  label='Prix unitaire (TND)'
                  value={newArticleForm.prix}
                  onChange={e => handleNewArticleFormChange('prix', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 0.001 }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label='Emplacement'
                  value={newArticleForm.emplacement}
                  onChange={e => handleNewArticleFormChange('emplacement', e.target.value)}
                  placeholder='Ex: A1-B2-C3'
                  required
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label='Description'
                  value={newArticleForm.description}
                  onChange={e => handleNewArticleFormChange('description', e.target.value)}
                  placeholder='Description détaillée de l\"article...'
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseNewArticleModal}>Annuler</Button>
          <Button
            onClick={handleSaveNewArticle}
            variant='contained'
            disabled={
              !newArticleForm.designation ||
              !newArticleForm.reference ||
              !newArticleForm.categorie ||
              !newArticleForm.emplacement
            }
          >
            Créer et ajouter
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default DeliveryNoteForm
