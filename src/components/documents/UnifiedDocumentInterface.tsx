// components/documents/UnifiedDocumentInterface.tsx
'use client'

import { useState, useEffect } from 'react'

import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Box,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Divider,
  Paper,
  Tabs,
  Tab
} from '@mui/material'

// Document Types
export type DocumentType = 'facture' | 'bon_sortie' | 'transfert'

// Base interfaces
interface DocumentItem {
  id: string
  designation: string
  code?: string
  quantity: number
  unitPrice: number
  tva: number
  totalHT: number
  totalTTC: number
}

interface Client {
  id: string
  name: string
  code: string
  address?: string
  email?: string
}

interface DocumentData {
  id?: string
  numero: string
  date: string
  documentType: DocumentType
  client: Client | null
  depot?: string
  destinationDepot?: string // For transfert
  items: DocumentItem[]
  totalHT: number
  totalTVA: number
  totalTTC: number
  status: 'brouillon' | 'cree' | 'annule' | 'ferme'
  notes?: string
}

interface UnifiedDocumentProps {
  documentType: DocumentType
  initialData?: DocumentData | null
  isEditing?: boolean
  onSave: (data: DocumentData) => void
  onCancel: () => void
  clients: Client[]
  depots: string[]
  t: (key: string) => string
}

// Document configuration based on type
export const getDocumentConfig = (type: DocumentType) => {
  const configs = {
    facture: {
      title: 'Facture',
      icon: 'tabler-file-invoice',
      statusOptions: ['brouillon', 'cree', 'annule', 'ferme'],
      showClient: true,
      showDepot: true,
      showDestinationDepot: false,
      showTVA: true,
      showPricing: true,
      numberPrefix: 'FC',
      color: 'primary'
    },
    bon_sortie: {
      title: 'Bon de sortie',
      icon: 'tabler-truck-delivery',
      statusOptions: ['brouillon', 'cree', 'annule'],
      showClient: true,
      showDepot: true,
      showDestinationDepot: false,
      showTVA: false,
      showPricing: false,
      numberPrefix: 'BS',
      color: 'warning'
    },
    transfert: {
      title: 'Transfert',
      icon: 'tabler-transfer',
      statusOptions: ['brouillon', 'cree', 'annule'],
      showClient: false,
      showDepot: true,
      showDestinationDepot: true,
      showTVA: false,
      showPricing: false,
      numberPrefix: 'TR',
      color: 'info'
    }
  }

  return configs[type]
}

const UnifiedDocumentInterface = ({
  documentType,
  initialData,
  isEditing = false,
  onSave,
  onCancel,
  clients,
  depots,
  t
}: UnifiedDocumentProps) => {
  const config = getDocumentConfig(documentType)

  const [documentData, setDocumentData] = useState<DocumentData>({
    numero: `${config.numberPrefix}-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString().split('T')[0],
    documentType,
    client: null,
    depot: '',
    destinationDepot: '',
    items: [],
    totalHT: 0,
    totalTVA: 0,
    totalTTC: 0,
    status: 'brouillon',
    notes: ''
  })

  const [currentTab, setCurrentTab] = useState(0)

  const [newItem, setNewItem] = useState({
    designation: '',
    code: '',
    quantity: 1,
    unitPrice: 0,
    tva: 19
  })

  const [showAddItem, setShowAddItem] = useState(false)

  useEffect(() => {
    if (initialData && isEditing) {
      setDocumentData(initialData)
    }
  }, [initialData, isEditing])

  // Calculate totals
  const calculateTotals = (items: DocumentItem[]) => {
    const totalHT = items.reduce((sum, item) => sum + item.totalHT, 0)
    const totalTVA = config.showTVA ? items.reduce((sum, item) => sum + (item.totalHT * item.tva) / 100, 0) : 0
    const totalTTC = totalHT + totalTVA

    setDocumentData(prev => ({
      ...prev,
      totalHT,
      totalTVA,
      totalTTC
    }))
  }

  const handleAddItem = () => {
    if (!newItem.designation.trim()) return

    const totalHT = newItem.quantity * newItem.unitPrice
    const totalTTC = config.showTVA ? totalHT * (1 + newItem.tva / 100) : totalHT

    const item: DocumentItem = {
      id: Date.now().toString(),
      designation: newItem.designation,
      code: newItem.code,
      quantity: newItem.quantity,
      unitPrice: config.showPricing ? newItem.unitPrice : 0,
      tva: config.showTVA ? newItem.tva : 0,
      totalHT: config.showPricing ? totalHT : 0,
      totalTTC: config.showPricing ? totalTTC : 0
    }

    const updatedItems = [...documentData.items, item]

    setDocumentData(prev => ({ ...prev, items: updatedItems }))
    calculateTotals(updatedItems)

    setNewItem({ designation: '', code: '', quantity: 1, unitPrice: 0, tva: 19 })
    setShowAddItem(false)
  }

  const handleRemoveItem = (id: string) => {
    const updatedItems = documentData.items.filter(item => item.id !== id)

    setDocumentData(prev => ({ ...prev, items: updatedItems }))
    calculateTotals(updatedItems)
  }

  const handleSave = () => {
    onSave(documentData)
  }

  const TabPanel = ({ children, value, index }: any) => (
    <div hidden={value !== index}>{value === index && <Box sx={{ py: 3 }}>{children}</Box>}</div>
  )

  return (
    <Box>
      {/* Header */}
      <Card sx={{ mb: 3 }}>
        <CardHeader
          avatar={
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                backgroundColor: `${config.color}.main`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}
            >
              <i className={config.icon} style={{ fontSize: '24px' }} />
            </Box>
          }
          title={
            <Typography variant='h5' sx={{ fontWeight: 600 }}>
              {config.title} {documentData.numero}
            </Typography>
          }
          subheader={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
              <Chip label={documentData.status} color={config.color as any} size='small' variant='filled' />
              <Typography variant='body2' color='text.secondary'>
                {new Date(documentData.date).toLocaleDateString('fr-FR')}
              </Typography>
            </Box>
          }
          action={
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button variant='outlined' startIcon={<i className='tabler-printer' />} sx={{ textTransform: 'none' }}>
                Imprimer
              </Button>
              <Button
                variant='contained'
                startIcon={<i className='tabler-device-floppy' />}
                onClick={handleSave}
                sx={{ textTransform: 'none' }}
              >
                Enregistrer
              </Button>
            </Box>
          }
        />
      </Card>

      {/* Main Content */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Tabs
            value={currentTab}
            onChange={(e, newValue) => setCurrentTab(newValue)}
            sx={{ borderBottom: 1, borderColor: 'divider', px: 3 }}
          >
            <Tab label='Informations générales' />
            <Tab label='Articles' />
            <Tab label='Totaux' />
          </Tabs>

          {/* Tab 1: General Information */}
          <TabPanel value={currentTab} index={0}>
            <Box sx={{ px: 3 }}>
              <Grid container spacing={4}>
                {/* Document Info */}
                <Grid item xs={12} md={6}>
                  <Typography variant='h6' sx={{ mb: 3 }}>
                    Informations du document
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label='Numéro'
                        value={documentData.numero}
                        onChange={e => setDocumentData(prev => ({ ...prev, numero: e.target.value }))}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label='Date'
                        type='date'
                        value={documentData.date}
                        onChange={e => setDocumentData(prev => ({ ...prev, date: e.target.value }))}
                        InputLabelProps={{ shrink: true }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Statut</InputLabel>
                        <Select
                          value={documentData.status}
                          label='Statut'
                          onChange={e => setDocumentData(prev => ({ ...prev, status: e.target.value as any }))}
                        >
                          {config.statusOptions.map(status => (
                            <MenuItem key={status} value={status}>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Grid>

                {/* Client Info (if applicable) */}
                {config.showClient && (
                  <Grid item xs={12} md={6}>
                    <Typography variant='h6' sx={{ mb: 3 }}>
                      Informations client
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <FormControl fullWidth>
                          <InputLabel>Client</InputLabel>
                          <Select
                            value={documentData.client?.id || ''}
                            label='Client'
                            onChange={e => {
                              const client = clients.find(c => c.id === e.target.value)

                              setDocumentData(prev => ({ ...prev, client: client || null }))
                            }}
                          >
                            {clients.map(client => (
                              <MenuItem key={client.id} value={client.id}>
                                {client.name} ({client.code})
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      {documentData.client && (
                        <>
                          <Grid item xs={12}>
                            <TextField fullWidth label='Code client' value={documentData.client.code} disabled />
                          </Grid>
                          <Grid item xs={12}>
                            <TextField
                              fullWidth
                              label='Adresse'
                              value={documentData.client.address || '--'}
                              disabled
                              multiline
                              rows={2}
                            />
                          </Grid>
                        </>
                      )}
                    </Grid>
                  </Grid>
                )}

                {/* Depot Info */}
                <Grid item xs={12} md={config.showDestinationDepot ? 6 : 12}>
                  <Typography variant='h6' sx={{ mb: 3 }}>
                    {config.showDestinationDepot ? 'Dépôt source' : 'Dépôt'}
                  </Typography>

                  <FormControl fullWidth>
                    <InputLabel>Dépôt</InputLabel>
                    <Select
                      value={documentData.depot}
                      label='Dépôt'
                      onChange={e => setDocumentData(prev => ({ ...prev, depot: e.target.value }))}
                    >
                      {depots.map(depot => (
                        <MenuItem key={depot} value={depot}>
                          {depot}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Destination Depot (for transfers) */}
                {config.showDestinationDepot && (
                  <Grid item xs={12} md={6}>
                    <Typography variant='h6' sx={{ mb: 3 }}>
                      Dépôt destination
                    </Typography>

                    <FormControl fullWidth>
                      <InputLabel>Dépôt destination</InputLabel>
                      <Select
                        value={documentData.destinationDepot}
                        label='Dépôt destination'
                        onChange={e => setDocumentData(prev => ({ ...prev, destinationDepot: e.target.value }))}
                      >
                        {depots
                          .filter(d => d !== documentData.depot)
                          .map(depot => (
                            <MenuItem key={depot} value={depot}>
                              {depot}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                  </Grid>
                )}

                {/* Notes */}
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label='Notes'
                    value={documentData.notes}
                    onChange={e => setDocumentData(prev => ({ ...prev, notes: e.target.value }))}
                    multiline
                    rows={3}
                  />
                </Grid>
              </Grid>
            </Box>
          </TabPanel>

          {/* Tab 2: Items */}
          <TabPanel value={currentTab} index={1}>
            <Box sx={{ px: 3 }}>
              {/* Add Item Button */}
              <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant='h6'>Articles ({documentData.items.length})</Typography>
                <Button
                  variant='contained'
                  startIcon={<i className='tabler-plus' />}
                  onClick={() => setShowAddItem(true)}
                  sx={{ textTransform: 'none' }}
                >
                  Ajouter un article
                </Button>
              </Box>

              {/* Add Item Form */}
              {showAddItem && (
                <Card sx={{ mb: 3, border: '1px dashed', borderColor: 'primary.main' }}>
                  <CardContent>
                    <Typography variant='subtitle1' sx={{ mb: 3, fontWeight: 600 }}>
                      Nouvel article
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <TextField
                          fullWidth
                          label='Désignation'
                          value={newItem.designation}
                          onChange={e => setNewItem(prev => ({ ...prev, designation: e.target.value }))}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          fullWidth
                          label='Code'
                          value={newItem.code}
                          onChange={e => setNewItem(prev => ({ ...prev, code: e.target.value }))}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          fullWidth
                          label='Quantité'
                          type='number'
                          value={newItem.quantity}
                          onChange={e => setNewItem(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                        />
                      </Grid>
                      {config.showPricing && (
                        <>
                          <Grid item xs={12} md={2}>
                            <TextField
                              fullWidth
                              label='Prix unitaire'
                              type='number'
                              value={newItem.unitPrice}
                              onChange={e => setNewItem(prev => ({ ...prev, unitPrice: Number(e.target.value) }))}
                            />
                          </Grid>
                          {config.showTVA && (
                            <Grid item xs={12} md={2}>
                              <TextField
                                fullWidth
                                label='TVA %'
                                type='number'
                                value={newItem.tva}
                                onChange={e => setNewItem(prev => ({ ...prev, tva: Number(e.target.value) }))}
                              />
                            </Grid>
                          )}
                        </>
                      )}
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                          <Button
                            variant='outlined'
                            onClick={() => setShowAddItem(false)}
                            sx={{ textTransform: 'none' }}
                          >
                            Annuler
                          </Button>
                          <Button
                            variant='contained'
                            onClick={handleAddItem}
                            disabled={!newItem.designation.trim()}
                            sx={{ textTransform: 'none' }}
                          >
                            Ajouter
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              )}

              {/* Items Table */}
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Désignation</TableCell>
                      <TableCell>Code</TableCell>
                      <TableCell align='center'>Quantité</TableCell>
                      {config.showPricing && (
                        <>
                          <TableCell align='right'>Prix unitaire</TableCell>
                          {config.showTVA && <TableCell align='center'>TVA %</TableCell>}
                          <TableCell align='right'>Total HT</TableCell>
                          {config.showTVA && <TableCell align='right'>Total TTC</TableCell>}
                        </>
                      )}
                      <TableCell align='center'>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {documentData.items.map(item => (
                      <TableRow key={item.id}>
                        <TableCell>{item.designation}</TableCell>
                        <TableCell>{item.code || '--'}</TableCell>
                        <TableCell align='center'>{item.quantity}</TableCell>
                        {config.showPricing && (
                          <>
                            <TableCell align='right'>{item.unitPrice.toFixed(3)} TND</TableCell>
                            {config.showTVA && <TableCell align='center'>{item.tva}%</TableCell>}
                            <TableCell align='right'>{item.totalHT.toFixed(3)} TND</TableCell>
                            {config.showTVA && <TableCell align='right'>{item.totalTTC.toFixed(3)} TND</TableCell>}
                          </>
                        )}
                        <TableCell align='center'>
                          <IconButton size='small' onClick={() => handleRemoveItem(item.id)} color='error'>
                            <i className='tabler-trash' />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                    {documentData.items.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={config.showPricing ? (config.showTVA ? 8 : 6) : 4}
                          align='center'
                          sx={{ py: 4 }}
                        >
                          <Typography variant='body2' color='text.secondary'>
                            Aucun article ajouté
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </TabPanel>

          {/* Tab 3: Totals */}
          <TabPanel value={currentTab} index={2}>
            <Box sx={{ px: 3 }}>
              {config.showPricing ? (
                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <Typography variant='h6' sx={{ mb: 3 }}>
                      Récapitulatif des totaux
                    </Typography>
                    <Paper sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Typography>Total HT:</Typography>
                        <Typography sx={{ fontWeight: 600 }}>{documentData.totalHT.toFixed(3)} TND</Typography>
                      </Box>
                      {config.showTVA && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                          <Typography>Total TVA:</Typography>
                          <Typography sx={{ fontWeight: 600 }}>{documentData.totalTVA.toFixed(3)} TND</Typography>
                        </Box>
                      )}
                      <Divider sx={{ my: 2 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant='h6'>Net à payer:</Typography>
                        <Typography variant='h6' color='primary' sx={{ fontWeight: 700 }}>
                          {documentData.totalTTC.toFixed(3)} TND
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <i className='tabler-calculator-off' style={{ fontSize: '48px', opacity: 0.5 }} />
                  <Typography variant='body2' sx={{ mt: 2 }} color='text.secondary'>
                    Les totaux ne sont pas applicables pour ce type de document
                  </Typography>
                </Box>
              )}
            </Box>
          </TabPanel>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
        <Button variant='outlined' onClick={onCancel} sx={{ textTransform: 'none' }}>
          Annuler
        </Button>
        <Button variant='contained' onClick={handleSave} sx={{ textTransform: 'none' }}>
          {isEditing ? 'Mettre à jour' : 'Créer'} {config.title.toLowerCase()}
        </Button>
      </Box>
    </Box>
  )
}

export default UnifiedDocumentInterface
