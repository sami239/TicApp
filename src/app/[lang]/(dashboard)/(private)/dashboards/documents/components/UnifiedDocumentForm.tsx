// app/documents/components/UnifiedDocumentForm.tsx
'use client'

import React, { useState, useEffect } from 'react'

import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Typography,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Autocomplete,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Tabs,
  Tab
} from '@mui/material'

import { mockArticles, mockDepots, mockClients, mockFournisseurs, mockVendeurs } from '@/data/mockData'

interface DocumentArticleType {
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
  emplacement?: string
  stockPhysique?: number
  stockTheorique?: number
  ecart?: number
}

interface DocumentType {
  id?: string
  numeroDocument: string
  dateDocument: string
  type: 'bon_sortie' | 'bon_retour' | 'inventaire' | 'vente'
  clientId?: string
  clientNom?: string
  clientEmail?: string
  clientAdresse?: string
  fournisseurId?: string
  fournisseurNom?: string
  depotId: string
  depotNom: string
  vendeurId?: string
  vendeurNom?: string
  status: string
  observations: string
  articles: DocumentArticleType[]
  montantHT: number
  montantTVA: number
  montantTTC: number
  typeInventaire?: string
  responsableInventaire?: string
  modePaiement?: string
}

interface UnifiedDocumentFormProps {
  documentType: 'bon_sortie' | 'bon_retour' | 'inventaire' | 'vente'
  document?: DocumentType | null
  onSave: (documentData: Partial<DocumentType>) => void
  onCancel: () => void
}

const UnifiedDocumentForm: React.FC<UnifiedDocumentFormProps> = ({ documentType, document, onSave, onCancel }) => {
  const config = {
    bon_sortie: {
      title: 'Bon de Sortie',
      prefix: 'BS',
      icon: 'tabler-truck-delivery',
      color: 'success',
      requiresClient: true,
      requiresFournisseur: false,
      allowsInventoryFields: false,
      allowsPayment: false,
      statusOptions: ['brouillon', 'confirmé', 'livré', 'annulé']
    },
    bon_retour: {
      title: 'Bon de Retour',
      prefix: 'BR',
      icon: 'tabler-truck-return',
      color: 'warning',
      requiresClient: false,
      requiresFournisseur: true,
      allowsInventoryFields: false,
      allowsPayment: false,
      statusOptions: ['brouillon', 'confirmé', 'annulé']
    },
    inventaire: {
      title: 'Inventaire',
      prefix: 'INV',
      icon: 'tabler-clipboard-list',
      color: 'info',
      requiresClient: false,
      requiresFournisseur: false,
      allowsInventoryFields: true,
      allowsPayment: false,
      statusOptions: ['en cours', 'finalisé', 'annulé']
    },
    vente: {
      title: 'Vente',
      prefix: 'VT',
      icon: 'tabler-shopping-cart',
      color: 'primary',
      requiresClient: true,
      requiresFournisseur: false,
      allowsInventoryFields: false,
      allowsPayment: true,
      statusOptions: ['brouillon', 'confirmé', 'livré', 'annulé']
    }
  }[documentType]

  const isEdit = Boolean(document)

  // Form state
  const [formData, setFormData] = useState({
    numeroDocument: '',
    dateDocument: '',
    clientId: '',
    clientNom: '',
    clientEmail: '',
    clientAdresse: '',
    fournisseurId: '',
    fournisseurNom: '',
    depotId: '',
    depotNom: '',
    vendeurId: '',
    vendeurNom: '',
    status: config.statusOptions[0],
    observations: '',
    typeInventaire: 'complet',
    responsableInventaire: '',
    modePaiement: 'especes'
  })

  const [articles, setArticles] = useState<DocumentArticleType[]>([])
  const [selectedClient, setSelectedClient] = useState<any>(null)
  const [selectedFournisseur, setSelectedFournisseur] = useState<any>(null)
  const [selectedDepot, setSelectedDepot] = useState<any>(null)
  const [selectedVendeur, setSelectedVendeur] = useState<any>(null)
  const [articleModalOpen, setArticleModalOpen] = useState(false)
  const [editingArticleIndex, setEditingArticleIndex] = useState<number | null>(null)
  const [observationsTab, setObservationsTab] = useState(0)

  // Article form state
  const [articleForm, setArticleForm] = useState({
    articleId: '',
    designation: '',
    reference: '',
    quantite: 1,
    prixUnitaire: 0,
    montantHT: 0,
    tauxTVA: 19,
    montantTVA: 0,
    montantTTC: 0,
    emplacement: '',
    stockPhysique: 0,
    stockTheorique: 0,
    ecart: 0
  })

  // Initialize form data
  useEffect(() => {
    if (document) {
      setFormData({
        numeroDocument: document.numeroDocument,
        dateDocument: document.dateDocument.split('T')[0],
        clientId: document.clientId || '',
        clientNom: document.clientNom || '',
        clientEmail: document.clientEmail || '',
        clientAdresse: document.clientAdresse || '',
        fournisseurId: document.fournisseurId || '',
        fournisseurNom: document.fournisseurNom || '',
        depotId: document.depotId,
        depotNom: document.depotNom,
        vendeurId: document.vendeurId || '',
        vendeurNom: document.vendeurNom || '',
        status: document.status,
        observations: document.observations,
        typeInventaire: document.typeInventaire || 'complet',
        responsableInventaire: document.responsableInventaire || '',
        modePaiement: document.modePaiement || 'especes'
      })
      setArticles(document.articles || [])

      // Set selected values for autocomplete
      if (document.clientId) {
        setSelectedClient(mockClients.find(c => c.id === document.clientId))
      }

      if (document.fournisseurId) {
        setSelectedFournisseur(mockFournisseurs.find(f => f.id === document.fournisseurId))
      }

      if (document.depotId) {
        setSelectedDepot(mockDepots.find(d => d.id === document.depotId))
      }

      if (document.vendeurId) {
        setSelectedVendeur(mockVendeurs.find(v => v.id === document.vendeurId))
      }
    } else {
      // Generate new document number
      const today = new Date()
      const year = today.getFullYear()
      const month = String(today.getMonth() + 1).padStart(2, '0')
      const day = String(today.getDate()).padStart(2, '0')

      const randomNum = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, '0')

      setFormData(prev => ({
        ...prev,
        numeroDocument: `${config.prefix}-${year}${month}${day}-${randomNum}`,
        dateDocument: today.toISOString().split('T')[0],
        status: config.statusOptions[0]
      }))
    }
  }, [document, config.prefix])

  // Calculate totals
  const calculateTotals = () => {
    const montantHT = articles.reduce((sum, article) => sum + article.montantHT, 0)
    const montantTVA = articles.reduce((sum, article) => sum + article.montantTVA, 0)
    const montantTTC = montantHT + montantTVA

    return { montantHT, montantTVA, montantTTC }
  }

  const { montantHT, montantTVA, montantTTC } = calculateTotals()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  // Handlers
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleClientSelect = (client: any) => {
    setSelectedClient(client)

    if (client) {
      setFormData(prev => ({
        ...prev,
        clientId: client.id,
        clientNom: client.nom,
        clientEmail: client.email,
        clientAdresse: client.adresse
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        clientId: '',
        clientNom: '',
        clientEmail: '',
        clientAdresse: ''
      }))
    }
  }

  const handleFournisseurSelect = (fournisseur: any) => {
    setSelectedFournisseur(fournisseur)

    if (fournisseur) {
      setFormData(prev => ({
        ...prev,
        fournisseurId: fournisseur.id,
        fournisseurNom: fournisseur.nom
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        fournisseurId: '',
        fournisseurNom: ''
      }))
    }
  }

  const handleDepotSelect = (depot: any) => {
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

  const handleVendeurSelect = (vendeur: any) => {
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

  const handleOpenArticleModal = (index?: number) => {
    if (typeof index === 'number') {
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
        montantTTC: article.montantTTC,
        emplacement: article.emplacement || '',
        stockPhysique: article.stockPhysique || 0,
        stockTheorique: article.stockTheorique || 0,
        ecart: article.ecart || 0
      })
      setEditingArticleIndex(index)
    } else {
      setArticleForm({
        articleId: '',
        designation: '',
        reference: '',
        quantite: 1,
        prixUnitaire: 0,
        montantHT: 0,
        tauxTVA: 19,
        montantTVA: 0,
        montantTTC: 0,
        emplacement: '',
        stockPhysique: 0,
        stockTheorique: 0,
        ecart: 0
      })
      setEditingArticleIndex(null)
    }

    setArticleModalOpen(true)
  }

  const handleArticleFormChange = (field: string, value: any) => {
    setArticleForm(prev => {
      const updated = { ...prev, [field]: value }

      // Recalculate amounts for non-inventory documents
      if (!config.allowsInventoryFields && (field === 'quantite' || field === 'prixUnitaire' || field === 'tauxTVA')) {
        updated.montantHT = updated.quantite * updated.prixUnitaire
        updated.montantTVA = (updated.montantHT * updated.tauxTVA) / 100
        updated.montantTTC = updated.montantHT + updated.montantTVA
      }

      // Calculate inventory differences
      if (config.allowsInventoryFields && (field === 'stockPhysique' || field === 'stockTheorique')) {
        updated.ecart = (updated.stockPhysique || 0) - (updated.stockTheorique || 0)
      }

      return updated
    })
  }

  const handleArticleSelect = (selectedArticle: any) => {
    if (selectedArticle) {
      setArticleForm(prev => ({
        ...prev,
        articleId: selectedArticle.id,
        designation: selectedArticle.designation,
        reference: selectedArticle.reference,
        prixUnitaire: selectedArticle.prixUnitaire,
        tauxTVA: selectedArticle.tauxTVA,
        emplacement: selectedArticle.emplacement || '',
        stockTheorique: selectedArticle.stockDisponible || 0
      }))
    }
  }

  const handleSaveArticle = () => {
    const newArticle: DocumentArticleType = {
      id: editingArticleIndex !== null ? articles[editingArticleIndex].id : `art-${Date.now()}`,
      articleId: articleForm.articleId,
      designation: articleForm.designation,
      reference: articleForm.reference,
      quantite: articleForm.quantite,
      prixUnitaire: articleForm.prixUnitaire,
      montantHT: articleForm.montantHT,
      tauxTVA: articleForm.tauxTVA,
      montantTVA: articleForm.montantTVA,
      montantTTC: articleForm.montantTTC,
      emplacement: articleForm.emplacement,
      stockPhysique: articleForm.stockPhysique,
      stockTheorique: articleForm.stockTheorique,
      ecart: articleForm.ecart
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

    setArticleModalOpen(false)
  }

  const handleRemoveArticle = (index: number) => {
    setArticles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = () => {
    const documentData: Partial<DocumentType> = {
      ...formData,
      type: documentType,
      articles,
      montantHT,
      montantTVA,
      montantTTC
    }

    // Add type-specific fields
    if (config.requiresClient) {
      documentData.clientId = formData.clientId
      documentData.clientNom = formData.clientNom
      documentData.clientEmail = formData.clientEmail
      documentData.clientAdresse = formData.clientAdresse
    }

    if (config.requiresFournisseur) {
      documentData.fournisseurId = formData.fournisseurId
      documentData.fournisseurNom = formData.fournisseurNom
    }

    if (formData.vendeurId) {
      documentData.vendeurId = formData.vendeurId
      documentData.vendeurNom = formData.vendeurNom
    }

    if (config.allowsInventoryFields) {
      documentData.typeInventaire = formData.typeInventaire
      documentData.responsableInventaire = formData.responsableInventaire
    }

    if (config.allowsPayment) {
      documentData.modePaiement = formData.modePaiement
    }

    onSave(documentData)
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mb-6'>
        <Box className='flex items-center gap-4'>
          <Box className={`p-3 rounded-full bg-${config.color}-50 text-${config.color}-600`}>
            <i className={`${config.icon} text-2xl`} />
          </Box>
          <Typography variant='h4' className='font-bold'>
            {isEdit ? `Modifier ${config.title}` : `Nouveau ${config.title}`}
          </Typography>
        </Box>
        <Box className='flex gap-2'>
          <Button variant='outlined' onClick={onCancel}>
            Annuler
          </Button>
          <Button variant='contained' color={config.color as any} onClick={handleSubmit}>
            Enregistrer
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        <Grid item xs={12}>
          {/* Document Details */}
          <Card>
            <CardHeader title='Informations du document' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    label='Numéro'
                    value={formData.numeroDocument}
                    onChange={e => handleInputChange('numeroDocument', e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    fullWidth
                    type='date'
                    label='Date'
                    value={formData.dateDocument}
                    onChange={e => handleInputChange('dateDocument', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    select
                    fullWidth
                    label='Statut'
                    value={formData.status}
                    onChange={e => handleInputChange('status', e.target.value)}
                  >
                    {config.statusOptions.map(option => (
                      <MenuItem key={option} value={option}>
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Autocomplete
                    options={mockDepots}
                    getOptionLabel={option => option.nom}
                    value={selectedDepot}
                    onChange={(_, newValue) => handleDepotSelect(newValue)}
                    renderInput={params => <TextField {...params} label='Dépôt' required />}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Client/Fournisseur Information */}
          {(config.requiresClient || config.requiresFournisseur) && (
            <Card className='mt-6'>
              <CardHeader title={config.requiresClient ? 'Informations client' : 'Informations fournisseur'} />
              <CardContent>
                <Grid container spacing={4}>
                  {config.requiresClient && (
                    <>
                      <Grid item xs={12} md={6}>
                        <Autocomplete
                          options={mockClients}
                          getOptionLabel={option => option.nom}
                          value={selectedClient}
                          onChange={(_, newValue) => handleClientSelect(newValue)}
                          renderInput={params => <TextField {...params} label='Client' required />}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField fullWidth label='Email client' value={formData.clientEmail} disabled />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label='Adresse client'
                          value={formData.clientAdresse}
                          disabled
                          multiline
                          rows={2}
                        />
                      </Grid>
                    </>
                  )}

                  {config.requiresFournisseur && (
                    <>
                      <Grid item xs={12} md={6}>
                        <Autocomplete
                          options={mockFournisseurs}
                          getOptionLabel={option => option.nom}
                          value={selectedFournisseur}
                          onChange={(_, newValue) => handleFournisseurSelect(newValue)}
                          renderInput={params => <TextField {...params} label='Fournisseur' required />}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label='Contact fournisseur'
                          value={selectedFournisseur?.email || ''}
                          disabled
                        />
                      </Grid>
                    </>
                  )}

                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      options={mockVendeurs}
                      getOptionLabel={option => option.nom}
                      value={selectedVendeur}
                      onChange={(_, newValue) => handleVendeurSelect(newValue)}
                      renderInput={params => <TextField {...params} label='Vendeur' />}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}

          {/* Inventory Specific Fields */}
          {config.allowsInventoryFields && (
            <Card className='mt-6'>
              <CardHeader title='Paramètres inventaire' />
              <CardContent>
                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      select
                      fullWidth
                      label='Type inventaire'
                      value={formData.typeInventaire}
                      onChange={e => handleInputChange('typeInventaire', e.target.value)}
                    >
                      <MenuItem value='complet'>Inventaire complet</MenuItem>
                      <MenuItem value='partiel'>Inventaire partiel</MenuItem>
                      <MenuItem value='cyclique'>Inventaire cyclique</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6} md={4}>
                    <TextField
                      fullWidth
                      label='Responsable inventaire'
                      value={formData.responsableInventaire}
                      onChange={e => handleInputChange('responsableInventaire', e.target.value)}
                      placeholder='Nom du responsable'
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}

          {/* Payment Information for Sales */}
          {config.allowsPayment && (
            <Card className='mt-6'>
              <CardHeader title='Informations de paiement' />
              <CardContent>
                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6} md={4}>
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
                </Grid>
              </CardContent>
            </Card>
          )}

          {/* Articles */}
          <Card className='mt-6'>
            <CardHeader
              title={config.allowsInventoryFields ? 'Articles à inventorier' : 'Articles du document'}
              action={
                <Button variant='contained' onClick={() => handleOpenArticleModal()}>
                  Ajouter article
                </Button>
              }
            />
            <CardContent className='p-0'>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Réf</TableCell>
                      <TableCell>Désignation</TableCell>
                      {config.allowsInventoryFields && <TableCell>Emplacement</TableCell>}
                      <TableCell align='center'>Qté</TableCell>
                      {!config.allowsInventoryFields && <TableCell align='right'>Prix Unit.</TableCell>}
                      {config.allowsInventoryFields && (
                        <>
                          <TableCell align='center'>Stock Théo.</TableCell>
                          <TableCell align='center'>Stock Phys.</TableCell>
                          <TableCell align='center'>Écart</TableCell>
                        </>
                      )}
                      {!config.allowsInventoryFields && <TableCell align='right'>Total TTC</TableCell>}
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
                        {config.allowsInventoryFields && (
                          <TableCell>
                            <Typography variant='body2'>{article.emplacement}</Typography>
                          </TableCell>
                        )}
                        <TableCell align='center'>
                          <Typography variant='body2'>{article.quantite}</Typography>
                        </TableCell>
                        {!config.allowsInventoryFields && (
                          <TableCell align='right'>
                            <Typography variant='body2'>{formatCurrency(article.prixUnitaire)}</Typography>
                          </TableCell>
                        )}
                        {config.allowsInventoryFields && (
                          <>
                            <TableCell align='center'>
                              <Typography variant='body2'>{article.stockTheorique}</Typography>
                            </TableCell>
                            <TableCell align='center'>
                              <Typography variant='body2'>{article.stockPhysique}</Typography>
                            </TableCell>
                            <TableCell align='center'>
                              <Typography
                                variant='body2'
                                className={`font-medium ${article.ecart !== 0 ? 'text-error' : 'text-success'}`}
                              >
                                {article.ecart}
                              </Typography>
                            </TableCell>
                          </>
                        )}
                        {!config.allowsInventoryFields && (
                          <TableCell align='right'>
                            <Typography variant='body2'>{formatCurrency(article.montantTTC)}</Typography>
                          </TableCell>
                        )}
                        <TableCell align='center'>
                          <Box className='flex justify-center gap-1'>
                            <Tooltip title='Modifier'>
                              <IconButton size='small' onClick={() => handleOpenArticleModal(index)}>
                                <i className='tabler-edit text-lg' />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title='Supprimer'>
                              <IconButton size='small' onClick={() => handleRemoveArticle(index)}>
                                <i className='tabler-trash text-lg text-error' />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                    {articles.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={config.allowsInventoryFields ? 8 : 6} align='center'>
                          <Typography variant='body2' color='textSecondary'>
                            Aucun article ajouté
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Totals */}
              {!config.allowsInventoryFields && articles.length > 0 && (
                <Box className='flex justify-end mt-4 p-4'>
                  <Grid container spacing={2} className='max-w-md'>
                    <Grid item xs={6}>
                      <Typography variant='body2' className='text-right'>
                        Total HT:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant='body2' className='text-right font-medium'>
                        {formatCurrency(montantHT)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant='body2' className='text-right'>
                        TVA:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant='body2' className='text-right font-medium'>
                        {formatCurrency(montantTVA)}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant='body1' className='text-right font-bold'>
                        Total TTC:
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant='body1' className='text-right font-bold'>
                        {formatCurrency(montantTTC)}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Observations */}
          <Card className='mt-6'>
            <CardHeader title='Observations' />
            <CardContent>
              <Tabs value={observationsTab} onChange={(_, newValue) => setObservationsTab(newValue)} className='mb-4'>
                <Tab label='Notes internes' />
                <Tab label='Instructions' />
              </Tabs>
              <TextField
                fullWidth
                multiline
                rows={4}
                value={formData.observations}
                onChange={e => handleInputChange('observations', e.target.value)}
                placeholder={
                  observationsTab === 0
                    ? 'Notes internes sur ce document...'
                    : 'Instructions spéciales pour ce document...'
                }
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Article Modal */}
      <Dialog open={articleModalOpen} onClose={() => setArticleModalOpen(false)} fullWidth maxWidth='sm'>
        <DialogTitle>{editingArticleIndex !== null ? 'Modifier article' : 'Ajouter article'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={4} className='mt-2'>
            <Grid item xs={12}>
              <Autocomplete
                options={mockArticles}
                getOptionLabel={option => `${option.designation} (${option.reference})`}
                value={mockArticles.find(a => a.id === articleForm.articleId) || null}
                onChange={(_, newValue) => handleArticleSelect(newValue)}
                renderInput={params => <TextField {...params} label='Rechercher article' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField fullWidth label='Référence' value={articleForm.reference} disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label='Emplacement'
                value={articleForm.emplacement}
                disabled={!config.allowsInventoryFields}
                onChange={e => handleArticleFormChange('emplacement', e.target.value)}
              />
            </Grid>

            {!config.allowsInventoryFields && (
              <>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type='number'
                    label='Quantité'
                    value={articleForm.quantite}
                    onChange={e => handleArticleFormChange('quantite', Number(e.target.value))}
                    inputProps={{ min: 1 }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type='number'
                    label='Prix unitaire'
                    value={articleForm.prixUnitaire}
                    onChange={e => handleArticleFormChange('prixUnitaire', Number(e.target.value))}
                    InputProps={{
                      startAdornment: (
                        <Typography variant='body2' className='mr-2'>
                          TND
                        </Typography>
                      )
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type='number'
                    label='TVA %'
                    value={articleForm.tauxTVA}
                    onChange={e => handleArticleFormChange('tauxTVA', Number(e.target.value))}
                    InputProps={{
                      endAdornment: (
                        <Typography variant='body2' className='ml-2'>
                          %
                        </Typography>
                      )
                    }}
                  />
                </Grid>
              </>
            )}

            {config.allowsInventoryFields && (
              <>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type='number'
                    label='Stock théorique'
                    value={articleForm.stockTheorique}
                    disabled
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type='number'
                    label='Stock physique'
                    value={articleForm.stockPhysique}
                    onChange={e => handleArticleFormChange('stockPhysique', Number(e.target.value))}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth type='number' label='Écart' value={articleForm.ecart} disabled />
                </Grid>
              </>
            )}

            {!config.allowsInventoryFields && (
              <Grid item xs={12}>
                <Divider className='my-2' />
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <Typography variant='body2' className='text-right'>
                      Montant HT:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant='body2' className='font-medium'>
                      {formatCurrency(articleForm.montantHT)}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant='body2' className='text-right'>
                      TVA:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant='body2' className='font-medium'>
                      {formatCurrency(articleForm.montantTVA)}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant='body2' className='text-right font-bold'>
                      Total TTC:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant='body2' className='font-bold'>
                      {formatCurrency(articleForm.montantTTC)}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setArticleModalOpen(false)}>Annuler</Button>
          <Button variant='contained' onClick={handleSaveArticle} disabled={!articleForm.articleId}>
            {editingArticleIndex !== null ? 'Modifier' : 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default UnifiedDocumentForm
