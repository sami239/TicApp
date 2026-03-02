'use client'

// React Imports
import { useState, useMemo } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'

import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import Collapse from '@mui/material/Collapse'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Slider from '@mui/material/Slider'

import Autocomplete from '@mui/material/Autocomplete'

// Types
import type { InvoiceType } from './page'

interface InvoiceSearchProps {
  onBack: () => void
  onEditInvoice: (invoice: InvoiceType) => void
  onViewInvoice: (invoice: InvoiceType) => void
}

// Mock data
const mockInvoices: InvoiceType[] = [
  {
    id: '1',
    numeroFacture: 'INV-2024-001',
    dateFacture: '2024-01-15',
    dateEcheance: '2024-02-15',
    clientId: 'CLI001',
    clientNom: 'SARL TechSolutions',
    clientEmail: 'contact@techsolutions.com',
    clientAdresse: '123 Avenue Habib Bourguiba, Tunis',
    clientTelephone: '+216 71 123 456',
    montantHT: 1200.0,
    montantTVA: 228.0,
    montantTTC: 1428.0,
    tauxTVA: 19,
    remise: 0,
    status: 'payee',
    modePaiement: 'virement',
    observations: "Facture réglée avec 5 jours d'avance",
    articles: [],
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '2',
    numeroFacture: 'INV-2024-002',
    dateFacture: '2024-01-20',
    dateEcheance: '2024-02-20',
    clientId: 'CLI002',
    clientNom: 'Entreprise Moderne',
    clientEmail: 'admin@moderne.tn',
    clientAdresse: '456 Rue de la République, Sfax',
    clientTelephone: '+216 74 987 654',
    montantHT: 850.0,
    montantTVA: 161.5,
    montantTTC: 1011.5,
    tauxTVA: 19,
    remise: 50,
    status: 'envoyee',
    modePaiement: 'cheque',
    observations: '',
    articles: [],
    createdAt: '2024-01-20T10:15:00Z',
    updatedAt: '2024-01-20T10:15:00Z'
  },
  {
    id: '3',
    numeroFacture: 'INV-2024-003',
    dateFacture: '2024-01-25',
    dateEcheance: '2024-01-10',
    clientId: 'CLI003',
    clientNom: 'Global Services',
    clientEmail: 'billing@globalservices.com',
    clientAdresse: '789 Boulevard du 14 Janvier, Sousse',
    clientTelephone: '+216 73 456 789',
    montantHT: 2500.0,
    montantTVA: 475.0,
    montantTTC: 2975.0,
    tauxTVA: 19,
    remise: 0,
    status: 'en_retard',
    modePaiement: 'virement',
    observations: 'Client à relancer',
    articles: [],
    createdAt: '2024-01-25T08:45:00Z',
    updatedAt: '2024-02-01T16:20:00Z'
  }
]

const mockClients = [
  'SARL TechSolutions',
  'Entreprise Moderne',
  'Global Services',
  'Innovation Corp',
  'Digital Partners'
]

const InvoiceSearch = ({ onEditInvoice, onViewInvoice }: InvoiceSearchProps) => {
  // States
  const [showFilters, setShowFilters] = useState(true)

  const [searchFilters, setSearchFilters] = useState({
    numeroFacture: '',
    clientNom: '',
    clientEmail: '',
    status: [] as string[],
    modePaiement: [] as string[],
    dateFactureStart: null as Date | null,
    dateFactureEnd: null as Date | null,
    dateEcheanceStart: null as Date | null,
    dateEcheanceEnd: null as Date | null,
    montantMin: 0,
    montantMax: 5000,
    includeObservations: false,
    tauxTVA: [] as number[]
  })

  // Filter logic
  const filteredInvoices = useMemo(() => {
    let filtered = mockInvoices

    // Text filters
    if (searchFilters.numeroFacture) {
      filtered = filtered.filter(invoice =>
        invoice.numeroFacture.toLowerCase().includes(searchFilters.numeroFacture.toLowerCase())
      )
    }

    if (searchFilters.clientNom) {
      filtered = filtered.filter(invoice =>
        invoice.clientNom.toLowerCase().includes(searchFilters.clientNom.toLowerCase())
      )
    }

    if (searchFilters.clientEmail) {
      filtered = filtered.filter(invoice =>
        invoice.clientEmail.toLowerCase().includes(searchFilters.clientEmail.toLowerCase())
      )
    }

    // Status filter
    if (searchFilters.status.length > 0) {
      filtered = filtered.filter(invoice => searchFilters.status.includes(invoice.status))
    }

    // Payment method filter
    if (searchFilters.modePaiement.length > 0) {
      filtered = filtered.filter(invoice => searchFilters.modePaiement.includes(invoice.modePaiement))
    }

    // Date filters
    if (searchFilters.dateFactureStart) {
      filtered = filtered.filter(invoice => new Date(invoice.dateFacture) >= searchFilters.dateFactureStart!)
    }

    if (searchFilters.dateFactureEnd) {
      filtered = filtered.filter(invoice => new Date(invoice.dateFacture) <= searchFilters.dateFactureEnd!)
    }

    // Amount range filter
    filtered = filtered.filter(
      invoice => invoice.montantTTC >= searchFilters.montantMin && invoice.montantTTC <= searchFilters.montantMax
    )

    // Observations filter
    if (searchFilters.includeObservations) {
      filtered = filtered.filter(invoice => invoice.observations && invoice.observations.trim().length > 0)
    }

    return filtered
  }, [searchFilters])

  // Handlers
  const handleFilterChange = (field: string, value: any) => {
    setSearchFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleMultiSelectChange = (field: string, value: string, checked: boolean) => {
    setSearchFilters(prev => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }))
  }

  const handleClearFilters = () => {
    setSearchFilters({
      numeroFacture: '',
      clientNom: '',
      clientEmail: '',
      status: [],
      modePaiement: [],
      dateFactureStart: null,
      dateFactureEnd: null,
      dateEcheanceStart: null,
      dateEcheanceEnd: null,
      montantMin: 0,
      montantMax: 5000,
      includeObservations: false,
      tauxTVA: []
    })
  }

  const handleExport = () => {
    console.log('Export filtered results:', filteredInvoices)
  }

  // Helper functions
  const getStatusConfig = (status: InvoiceType['status']) => {
    const configs = {
      brouillon: { color: 'default' as const, label: 'Brouillon' },
      envoyee: { color: 'info' as const, label: 'Envoyée' },
      payee: { color: 'success' as const, label: 'Payée' },
      en_retard: { color: 'error' as const, label: 'En retard' },
      annulee: { color: 'default' as const, label: 'Annulée' }
    }

    return configs[status]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-TN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Typography variant='h4' className='font-bold'>
          Recherche Avancée des Factures
        </Typography>
        <Box className='flex gap-2'>
          <Button
            variant='outlined'
            startIcon={<i className={`tabler-chevron-${showFilters ? 'up' : 'down'}`} />}
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Masquer' : 'Afficher'} les filtres
          </Button>
          <Button
            variant='outlined'
            startIcon={<i className='tabler-download' />}
            onClick={handleExport}
            disabled={filteredInvoices.length === 0}
          >
            Exporter ({filteredInvoices.length})
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Filters Panel */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardHeader
              title='Filtres de recherche'
              action={
                <Button size='small' onClick={handleClearFilters} startIcon={<i className='tabler-refresh' />}>
                  Réinitialiser
                </Button>
              }
            />
            <Collapse in={showFilters}>
              <CardContent className='space-y-6'>
                {/* Text Filters */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Recherche textuelle
                  </Typography>
                  <Box className='space-y-3'>
                    <TextField
                      fullWidth
                      size='small'
                      label='Numéro de facture'
                      value={searchFilters.numeroFacture}
                      onChange={e => handleFilterChange('numeroFacture', e.target.value)}
                      placeholder='Ex: INV-2024-001'
                    />

                    <Autocomplete
                      options={mockClients}
                      value={searchFilters.clientNom}
                      onChange={(_, newValue) => handleFilterChange('clientNom', newValue || '')}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Nom du client'
                          placeholder='Rechercher un client...'
                        />
                      )}
                      freeSolo
                    />

                    <TextField
                      fullWidth
                      size='small'
                      label='Email du client'
                      value={searchFilters.clientEmail}
                      onChange={e => handleFilterChange('clientEmail', e.target.value)}
                      placeholder='client@exemple.com'
                    />
                  </Box>
                </Box>

                {/* Status Filter */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Statut de la facture
                  </Typography>
                  <Box className='space-y-2'>
                    {[
                      { value: 'brouillon', label: 'Brouillon' },
                      { value: 'envoyee', label: 'Envoyée' },
                      { value: 'payee', label: 'Payée' },
                      { value: 'en_retard', label: 'En retard' },
                      { value: 'annulee', label: 'Annulée' }
                    ].map(status => (
                      <FormControlLabel
                        key={status.value}
                        control={
                          <Checkbox
                            checked={searchFilters.status.includes(status.value)}
                            onChange={e => handleMultiSelectChange('status', status.value, e.target.checked)}
                            size='small'
                          />
                        }
                        label={status.label}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Payment Method Filter */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Mode de paiement
                  </Typography>
                  <Box className='space-y-2'>
                    {[
                      { value: 'especes', label: 'Espèces' },
                      { value: 'carte', label: 'Carte bancaire' },
                      { value: 'virement', label: 'Virement' },
                      { value: 'cheque', label: 'Chèque' }
                    ].map(method => (
                      <FormControlLabel
                        key={method.value}
                        control={
                          <Checkbox
                            checked={searchFilters.modePaiement.includes(method.value)}
                            onChange={e => handleMultiSelectChange('modePaiement', method.value, e.target.checked)}
                            size='small'
                          />
                        }
                        label={method.label}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Date Filters */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Période de facturation
                  </Typography>
                  <Box className='space-y-3'>
                    <TextField
                      fullWidth
                      size='small'
                      type='date'
                      label='Date de début'
                      value={searchFilters.dateFactureStart?.toISOString().split('T')[0] || ''}
                      onChange={e =>
                        handleFilterChange('dateFactureStart', e.target.value ? new Date(e.target.value) : null)
                      }
                      InputLabelProps={{ shrink: true }}
                    />
                    <TextField
                      fullWidth
                      size='small'
                      type='date'
                      label='Date de fin'
                      value={searchFilters.dateFactureEnd?.toISOString().split('T')[0] || ''}
                      onChange={e =>
                        handleFilterChange('dateFactureEnd', e.target.value ? new Date(e.target.value) : null)
                      }
                      InputLabelProps={{ shrink: true }}
                    />
                  </Box>
                </Box>

                {/* Amount Range */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Montant TTC ({formatCurrency(searchFilters.montantMin)} - {formatCurrency(searchFilters.montantMax)}
                    )
                  </Typography>
                  <Slider
                    value={[searchFilters.montantMin, searchFilters.montantMax]}
                    onChange={(_, newValue) => {
                      const [min, max] = newValue as number[]

                      handleFilterChange('montantMin', min)
                      handleFilterChange('montantMax', max)
                    }}
                    valueLabelDisplay='auto'
                    valueLabelFormat={value => formatCurrency(value)}
                    min={0}
                    max={5000}
                    step={50}
                    marks={[
                      { value: 0, label: '0' },
                      { value: 1000, label: '1K' },
                      { value: 2500, label: '2.5K' },
                      { value: 5000, label: '5K' }
                    ]}
                  />
                </Box>

                {/* Additional Options */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Options supplémentaires
                  </Typography>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={searchFilters.includeObservations}
                        onChange={e => handleFilterChange('includeObservations', e.target.checked)}
                        size='small'
                      />
                    }
                    label='Seulement les factures avec observations'
                  />
                </Box>

                {/* Quick Filters */}
                <Box>
                  <Typography variant='subtitle2' className='mbe-3 font-medium'>
                    Filtres rapides
                  </Typography>
                  <Box className='flex flex-wrap gap-2'>
                    <Chip
                      label='Factures en retard'
                      size='small'
                      color={searchFilters.status.includes('en_retard') ? 'error' : 'default'}
                      onClick={() => {
                        const isSelected = searchFilters.status.includes('en_retard')

                        handleMultiSelectChange('status', 'en_retard', !isSelected)
                      }}
                      variant={searchFilters.status.includes('en_retard') ? 'filled' : 'outlined'}
                    />
                    <Chip
                      label='Factures payées'
                      size='small'
                      color={searchFilters.status.includes('payee') ? 'success' : 'default'}
                      onClick={() => {
                        const isSelected = searchFilters.status.includes('payee')

                        handleMultiSelectChange('status', 'payee', !isSelected)
                      }}
                      variant={searchFilters.status.includes('payee') ? 'filled' : 'outlined'}
                    />
                    <Chip
                      label='Ce mois'
                      size='small'
                      onClick={() => {
                        const now = new Date()
                        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
                        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)

                        handleFilterChange('dateFactureStart', startOfMonth)
                        handleFilterChange('dateFactureEnd', endOfMonth)
                      }}
                      variant='outlined'
                    />
                  </Box>
                </Box>
              </CardContent>
            </Collapse>
          </Card>
        </Grid>

        {/* Results */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardHeader
              title={`Résultats de recherche (${filteredInvoices.length})`}
              subheader={`${filteredInvoices.length} facture(s) trouvée(s) sur ${mockInvoices.length} au total`}
            />
            <CardContent className='p-0'>
              {filteredInvoices.length > 0 ? (
                <TableContainer component={Paper} elevation={0}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Numéro</TableCell>
                        <TableCell>Client</TableCell>
                        <TableCell>Date facture</TableCell>
                        <TableCell>Échéance</TableCell>
                        <TableCell align='right'>Montant TTC</TableCell>
                        <TableCell>Statut</TableCell>
                        <TableCell>Mode paiement</TableCell>
                        <TableCell align='center'>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredInvoices.map(invoice => {
                        const statusConfig = getStatusConfig(invoice.status)

                        return (
                          <TableRow key={invoice.id} hover>
                            <TableCell>
                              <Typography variant='body2' className='font-medium'>
                                {invoice.numeroFacture}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Box>
                                <Typography variant='body2' className='font-medium'>
                                  {invoice.clientNom}
                                </Typography>
                                <Typography variant='caption' color='text.secondary'>
                                  {invoice.clientEmail}
                                </Typography>
                              </Box>
                            </TableCell>
                            <TableCell>{formatDate(invoice.dateFacture)}</TableCell>
                            <TableCell>
                              <Typography
                                variant='body2'
                                color={
                                  new Date(invoice.dateEcheance) < new Date() && invoice.status !== 'payee'
                                    ? 'error'
                                    : 'text.primary'
                                }
                              >
                                {formatDate(invoice.dateEcheance)}
                              </Typography>
                            </TableCell>
                            <TableCell align='right'>
                              <Typography variant='body2' className='font-medium'>
                                {formatCurrency(invoice.montantTTC)}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                size='small'
                                label={statusConfig.label}
                                color={statusConfig.color}
                                variant='filled'
                              />
                            </TableCell>
                            <TableCell>
                              <Typography variant='body2' className='capitalize'>
                                {invoice.modePaiement.replace('_', ' ')}
                              </Typography>
                            </TableCell>
                            <TableCell align='center'>
                              <Box className='flex justify-center gap-1'>
                                <IconButton size='small' onClick={() => onViewInvoice(invoice)}>
                                  <i className='tabler-eye text-xl' />
                                </IconButton>
                                <IconButton size='small' onClick={() => onEditInvoice(invoice)}>
                                  <i className='tabler-edit text-xl' />
                                </IconButton>
                              </Box>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Box className='text-center py-12'>
                  <i className='tabler-search-off text-6xl text-gray-400 mbe-4' />
                  <Typography variant='h6' className='mbe-2'>
                    Aucune facture trouvée
                  </Typography>
                  <Typography variant='body2' color='text.secondary' className='mbe-4'>
                    Essayez de modifier vos critères de recherche
                  </Typography>
                  <Button variant='outlined' onClick={handleClearFilters} startIcon={<i className='tabler-refresh' />}>
                    Réinitialiser les filtres
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Search Tips */}
          {filteredInvoices.length > 0 && (
            <Card className='mt-6'>
              <CardHeader title='Conseils de recherche' />
              <CardContent>
                <Box className='space-y-3'>
                  <Box className='flex items-start gap-2'>
                    <i className='tabler-lightbulb text-warning-main mt-1' />
                    <Typography variant='body2' color='text.secondary'>
                      Utilisez les filtres rapides pour des recherches courantes comme "Factures en retard" ou "Ce mois"
                    </Typography>
                  </Box>
                  <Box className='flex items-start gap-2'>
                    <i className='tabler-search text-info-main mt-1' />
                    <Typography variant='body2' color='text.secondary'>
                      La recherche textuelle fonctionne sur les numéros de facture, noms et emails des clients
                    </Typography>
                  </Box>
                  <Box className='flex items-start gap-2'>
                    <i className='tabler-download text-success-main mt-1' />
                    <Typography variant='body2' color='text.secondary'>
                      Exportez vos résultats de recherche pour créer des rapports personnalisés
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}

export default InvoiceSearch
