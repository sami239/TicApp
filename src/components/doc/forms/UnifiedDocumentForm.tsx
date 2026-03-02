import React, { useState, useEffect, useMemo, useCallback } from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Card,
  CardHeader,
  CardContent,
  TextField,
  MenuItem,
  Box,
  Typography,
  Autocomplete,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Alert
} from '@mui/material'

import type {
  DocumentType,
  DocumentFormData,
  DocumentArticle,
  ClientType,
  ArticleType,
  SessionType
} from '../../../types/transaction.types'

// ✅ FIXED: Move mock data outside component to prevent recreation
const mockClients: ClientType[] = [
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

const mockArticles: ArticleType[] = [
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

const mockTransporteurs = [
  'Transport Express',
  'Logistique Rapide',
  'Livraison Plus',
  'Auto-livraison',
  'Coursier Rapide'
]

interface DocumentConfig {
  title: string
  icon: string
  color: 'success' | 'warning' | 'primary' | 'info'
  statusOptions: Array<{ value: string; label: string }>
  requiresClient: boolean
  requiresTransport: boolean
  quantityLabel: string
}

// ✅ FIXED: Move configuration outside component and memoize it
const getDocumentConfig = (type: DocumentType): DocumentConfig => {
  const configs: Record<DocumentType, DocumentConfig> = {
    bon_sortie: {
      title: 'Bon de Sortie',
      icon: 'tabler-truck-delivery',
      color: 'success',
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

interface UnifiedDocumentFormProps {
  open: boolean
  documentType: DocumentType
  session: SessionType
  onClose: () => void
  onSubmit: (data: DocumentFormData, articles: DocumentArticle[]) => void
}

export const UnifiedDocumentForm: React.FC<UnifiedDocumentFormProps> = ({
  open,
  documentType,
  session,
  onClose,
  onSubmit
}) => {
  // ✅ FIXED: Memoize config to prevent recreation
  const config = useMemo(() => getDocumentConfig(documentType), [documentType])

  // ✅ FIXED: Create initial form data factory
  const createInitialFormData = useCallback(
    (): DocumentFormData => ({
      numero: '',
      date: new Date().toISOString().split('T')[0],
      clientId: '',
      clientNom: '',
      clientEmail: '',
      clientAdresse: '',
      clientTelephone: '',
      adresseLivraison: '',
      transporteur: '',
      numeroCommande: '',
      status: config.statusOptions[0]?.value || '',
      priorite: 'normale',
      typelivraison: 'standard',
      observations: '',
      fraisTransport: 0
    }),
    [config.statusOptions]
  )

  const [formData, setFormData] = useState<DocumentFormData>(() => createInitialFormData())
  const [selectedClient, setSelectedClient] = useState<ClientType | null>(null)
  const [articles, setArticles] = useState<DocumentArticle[]>([])
  const [articleModalOpen, setArticleModalOpen] = useState(false)
  const [editingArticleIndex, setEditingArticleIndex] = useState<number | null>(null)

  // ✅ FIXED: Stable reset function and proper dependencies
  const resetForm = useCallback(() => {
    setFormData(createInitialFormData())
    setSelectedClient(null)
    setArticles([])
    setEditingArticleIndex(null)
    setArticleModalOpen(false)
  }, [createInitialFormData])

  // ✅ FIXED: Only reset when dialog opens, not on every config change
  useEffect(() => {
    if (open) {
      resetForm()
    }
  }, [open, resetForm])

  // ✅ FIXED: Use useCallback for event handlers
  const handleInputChange = useCallback((field: keyof DocumentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }, [])

  const handleClientSelect = useCallback((client: ClientType | null) => {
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
  }, [])

  const handleSubmit = useCallback(() => {
    if (!formData.numero) {
      alert('Veuillez saisir un numéro de document')

      return
    }

    if (config.requiresClient && !formData.clientNom) {
      alert('Veuillez sélectionner un client')

      return
    }

    if (articles.length === 0) {
      alert('Veuillez ajouter au moins un article')

      return
    }

    onSubmit(formData, articles)
  }, [formData, articles, config.requiresClient, onSubmit])

  // ✅ FIXED: Memoized article handlers
  const handleOpenArticleModal = useCallback(() => {
    setEditingArticleIndex(null)
    setArticleModalOpen(true)
  }, [])

  const handleEditArticle = useCallback((index: number) => {
    setEditingArticleIndex(index)
    setArticleModalOpen(true)
  }, [])

  const handleRemoveArticle = useCallback((index: number) => {
    setArticles(prev => prev.filter((_, i) => i !== index))
  }, [])

  const handleCloseArticleModal = useCallback(() => {
    setArticleModalOpen(false)
    setEditingArticleIndex(null)
  }, [])

  const handleSaveArticle = useCallback(
    (article: DocumentArticle) => {
      if (editingArticleIndex !== null) {
        setArticles(prev => {
          const updated = [...prev]

          updated[editingArticleIndex] = article

          return updated
        })
      } else {
        setArticles(prev => [...prev, article])
      }

      setArticleModalOpen(false)
      setEditingArticleIndex(null)
    },
    [editingArticleIndex]
  )

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth='xl' fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <i className={config.icon} />
            Nouveau {config.title}
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={6}>
            {/* Main Form */}
            <Grid item xs={12} md={8}>
              <DocumentDetailsSection config={config} formData={formData} onInputChange={handleInputChange} />

              {config.requiresClient && (
                <ClientSection
                  formData={formData}
                  selectedClient={selectedClient}
                  onClientSelect={handleClientSelect}
                  onInputChange={handleInputChange}
                  requiresDeliveryAddress={config.requiresTransport}
                />
              )}

              {config.requiresTransport && <TransportSection formData={formData} onInputChange={handleInputChange} />}

              <ArticlesSection
                documentType={documentType}
                config={config}
                articles={articles}
                onOpenArticleModal={handleOpenArticleModal}
                onEditArticle={handleEditArticle}
                onRemoveArticle={handleRemoveArticle}
              />

              <ObservationsSection formData={formData} onInputChange={handleInputChange} />
            </Grid>

            {/* Sidebar - Summary */}
            <Grid item xs={12} md={4}>
              <SummarySection articles={articles} fraisTransport={formData.fraisTransport} session={session} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Annuler</Button>
          <Button variant='contained' color={config.color} onClick={handleSubmit}>
            Créer {config.title}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Article Modal */}
      <ArticleModal
        open={articleModalOpen}
        documentType={documentType}
        config={config}
        articles={articles}
        editingIndex={editingArticleIndex}
        onClose={handleCloseArticleModal}
        onSave={handleSaveArticle}
      />
    </>
  )
}

// ✅ FIXED: Memoized individual form sections
const DocumentDetailsSection = React.memo<{
  config: DocumentConfig
  formData: DocumentFormData
  onInputChange: (field: keyof DocumentFormData, value: any) => void
}>(({ config, formData, onInputChange }) => (
  <Card sx={{ mb: 3 }}>
    <CardHeader title={`Détails du ${config.title.toLowerCase()}`} />
    <CardContent>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label={`Numéro de ${config.title.toLowerCase()}`}
            value={formData.numero}
            onChange={e => onInputChange('numero', e.target.value)}
            required
          />
        </Grid>
        {config.requiresClient && (
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label='Numéro de commande'
              value={formData.numeroCommande}
              onChange={e => onInputChange('numeroCommande', e.target.value)}
              required={config.title === 'Vente'}
            />
          </Grid>
        )}
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type='date'
            label={`Date ${config.title.toLowerCase()}`}
            value={formData.date}
            onChange={e => onInputChange('date', e.target.value)}
            InputLabelProps={{ shrink: true }}
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            select
            fullWidth
            label='Statut'
            value={formData.status}
            onChange={e => onInputChange('status', e.target.value)}
          >
            {config.statusOptions.map(option => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        {config.requiresClient && (
          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label='Priorité'
              value={formData.priorite}
              onChange={e => onInputChange('priorite', e.target.value)}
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
))

const ClientSection = React.memo<{
  formData: DocumentFormData
  selectedClient: ClientType | null
  onClientSelect: (client: ClientType | null) => void
  onInputChange: (field: keyof DocumentFormData, value: any) => void
  requiresDeliveryAddress: boolean
}>(({ formData, selectedClient, onClientSelect, onInputChange, requiresDeliveryAddress }) => (
  <Card sx={{ mb: 3 }}>
    <CardHeader title='Informations client' />
    <CardContent>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Autocomplete
            options={mockClients}
            getOptionLabel={option => option.nom}
            value={selectedClient}
            onChange={(_, newValue) => onClientSelect(newValue)}
            renderInput={params => (
              <TextField {...params} label='Sélectionner un client' placeholder='Rechercher un client...' required />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label='Nom du client'
            value={formData.clientNom}
            onChange={e => onInputChange('clientNom', e.target.value)}
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label='Email du client'
            type='email'
            value={formData.clientEmail}
            onChange={e => onInputChange('clientEmail', e.target.value)}
            required
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label='Adresse du client'
            value={formData.clientAdresse}
            onChange={e => onInputChange('clientAdresse', e.target.value)}
            multiline
            rows={2}
            required
          />
        </Grid>
        {requiresDeliveryAddress && (
          <Grid item xs={12}>
            <TextField
              fullWidth
              label='Adresse de livraison'
              value={formData.adresseLivraison}
              onChange={e => onInputChange('adresseLivraison', e.target.value)}
              multiline
              rows={2}
              helperText="Laissez vide pour utiliser l'adresse du client"
            />
          </Grid>
        )}
      </Grid>
    </CardContent>
  </Card>
))

const TransportSection = React.memo<{
  formData: DocumentFormData
  onInputChange: (field: keyof DocumentFormData, value: any) => void
}>(({ formData, onInputChange }) => (
  <Card sx={{ mb: 3 }}>
    <CardHeader title='Informations de transport' />
    <CardContent>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Autocomplete
            options={mockTransporteurs}
            value={formData.transporteur}
            onChange={(_, newValue) => onInputChange('transporteur', newValue || '')}
            renderInput={params => (
              <TextField {...params} label='Transporteur' placeholder='Sélectionner ou saisir un transporteur...' />
            )}
            freeSolo
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type='number'
            label='Frais de transport'
            value={formData.fraisTransport}
            onChange={e => onInputChange('fraisTransport', parseFloat(e.target.value) || 0)}
            inputProps={{ min: 0, step: 0.001 }}
            InputProps={{ endAdornment: 'TND' }}
          />
        </Grid>
      </Grid>
    </CardContent>
  </Card>
))

const ArticlesSection = React.memo<{
  documentType: DocumentType
  config: DocumentConfig
  articles: DocumentArticle[]
  onOpenArticleModal: () => void
  onEditArticle: (index: number) => void
  onRemoveArticle: (index: number) => void
}>(({ documentType, config, articles, onOpenArticleModal, onEditArticle, onRemoveArticle }) => (
  <Card sx={{ mb: 3 }}>
    <CardHeader
      title={`Articles ${
        documentType === 'bon_retour'
          ? 'à retourner'
          : documentType === 'vente'
            ? 'à vendre'
            : documentType === 'inventaire'
              ? 'à inventorier'
              : 'à sortir'
      }`}
      action={
        <Button
          variant='contained'
          color={config.color}
          startIcon={<i className='tabler-plus' />}
          onClick={onOpenArticleModal}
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
              <TableCell align='center'>{config.quantityLabel}</TableCell>
              <TableCell align='center'>Stock</TableCell>
              <TableCell align='center'>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {articles.map((article, index) => (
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
                    <IconButton size='small' onClick={() => onEditArticle(index)}>
                      <i className='tabler-edit' />
                    </IconButton>
                    <IconButton size='small' color='error' onClick={() => onRemoveArticle(index)}>
                      <i className='tabler-trash' />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
            {articles.length === 0 && (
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
                      onClick={onOpenArticleModal}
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
))

const ObservationsSection = React.memo<{
  formData: DocumentFormData
  onInputChange: (field: keyof DocumentFormData, value: any) => void
}>(({ formData, onInputChange }) => (
  <Card>
    <CardHeader title='Observations' />
    <CardContent>
      <TextField
        fullWidth
        multiline
        rows={4}
        placeholder='Ajouter des observations...'
        value={formData.observations}
        onChange={e => onInputChange('observations', e.target.value)}
      />
    </CardContent>
  </Card>
))

const SummarySection = React.memo<{
  articles: DocumentArticle[]
  fraisTransport: number
  session: SessionType
}>(({ articles, fraisTransport, session }) => (
  <>
    <Card>
      <CardHeader title='Récapitulatif' />
      <CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant='body1'>Articles</Typography>
            <Typography variant='body1' sx={{ fontWeight: 'medium' }}>
              {articles.length}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant='body1'>Quantité totale</Typography>
            <Typography variant='body1' sx={{ fontWeight: 'medium' }}>
              {articles.reduce((sum, article) => sum + article.quantiteDemandee, 0)}
            </Typography>
          </Box>
          {fraisTransport > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant='body1'>Frais de transport</Typography>
              <Typography variant='body1' sx={{ fontWeight: 'bold' }}>
                {fraisTransport.toFixed(3)} TND
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>

    <Card sx={{ mt: 3 }}>
      <CardHeader title='Session' />
      <CardContent>
        <Typography variant='body2' color='text.secondary'>
          {session.libelle}
        </Typography>
        <Typography variant='caption' color='text.secondary'>
          {session.dateOuverture} - {session.caissier}
        </Typography>
      </CardContent>
    </Card>
  </>
))

// ✅ FIXED: Article Modal with proper memoization
interface ArticleModalProps {
  open: boolean
  documentType: DocumentType
  config: DocumentConfig
  articles: DocumentArticle[]
  editingIndex: number | null
  onClose: () => void
  onSave: (article: DocumentArticle) => void
}

const ArticleModal = React.memo<ArticleModalProps>(
  ({ open, documentType, config, articles, editingIndex, onClose, onSave }) => {
    const [articleForm, setArticleForm] = useState<Omit<DocumentArticle, 'id'>>({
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

    // ✅ FIXED: Proper effect dependencies
    useEffect(() => {
      if (open) {
        if (editingIndex !== null && editingIndex < articles.length && articles[editingIndex]) {
          const article = articles[editingIndex]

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
      }
    }, [open, editingIndex, articles])

    const handleFormChange = useCallback((field: keyof typeof articleForm, value: any) => {
      setArticleForm(prev => ({ ...prev, [field]: value }))
    }, [])

    const handleArticleSelect = useCallback((selectedArticle: ArticleType | null) => {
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
    }, [])

    const handleSave = useCallback(() => {
      if (!articleForm.designation || !articleForm.reference) {
        alert('Veuillez remplir tous les champs obligatoires')

        return
      }

      const article: DocumentArticle = {
        id: editingIndex !== null ? articles[editingIndex]?.id || `temp-${Date.now()}` : `temp-${Date.now()}`,
        ...articleForm
      }

      onSave(article)
    }, [articleForm, editingIndex, articles, onSave])

    const showStockWarning = useMemo(
      () =>
        (documentType === 'bon_sortie' || documentType === 'vente') &&
        articleForm.quantiteDemandee > articleForm.quantiteStock,
      [documentType, articleForm.quantiteDemandee, articleForm.quantiteStock]
    )

    return (
      <Dialog open={open} onClose={onClose} maxWidth='md' fullWidth>
        <DialogTitle>{editingIndex !== null ? "Modifier l'article" : 'Ajouter un article'}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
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
                  onChange={e => handleFormChange('designation', e.target.value)}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Référence'
                  value={articleForm.reference}
                  onChange={e => handleFormChange('reference', e.target.value)}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type='number'
                  label={config.quantityLabel}
                  value={articleForm.quantiteDemandee}
                  onChange={e => handleFormChange('quantiteDemandee', parseFloat(e.target.value) || 0)}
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
                  onChange={e => handleFormChange('quantiteStock', parseFloat(e.target.value) || 0)}
                  inputProps={{ min: 0, step: 1 }}
                  disabled
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Emplacement'
                  value={articleForm.emplacement}
                  onChange={e => handleFormChange('emplacement', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label='Numéro de lot'
                  value={articleForm.numeroLot}
                  onChange={e => handleFormChange('numeroLot', e.target.value)}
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
                  onChange={e => handleFormChange('observations', e.target.value)}
                  placeholder='Observations spéciales pour cet article...'
                />
              </Grid>

              {showStockWarning && (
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
          <Button onClick={onClose}>Annuler</Button>
          <Button
            onClick={handleSave}
            variant='contained'
            disabled={!articleForm.designation || !articleForm.reference}
          >
            {editingIndex !== null ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    )
  }
)

export default React.memo(UnifiedDocumentForm)
