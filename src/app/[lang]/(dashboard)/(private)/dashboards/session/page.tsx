'use client'
import React, { useState, useMemo } from 'react'

import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Grid,
  Box,
  TextField,
  MenuItem,
  Typography,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select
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

interface DocumentType {
  id: string
  numero: string
  date: string
  sessionId: string
  type: 'bon_sortie' | 'bon_retour' | 'inventaire' | 'vente'
  montantTotal: number
  status: string
}

interface SessionsListPageProps {
  sessions?: SessionType[]
  documents?: DocumentType[]
  onCreateSession?: () => void
  onEditSession?: (session: SessionType) => void
  onViewSession?: (session: SessionType) => void
  onDeleteSession?: (sessionId: string) => void
  onNavigateToList?: (type: string) => void
  onNavigateToCreate?: (type: string) => void
  onBack?: () => void
}

// Mock data
const mockSessions: SessionType[] = [
  {
    id: '1',
    libelle: 'depot 2',
    etat: 'Non clôturé',
    dateOuverture: '27/06/2025',
    heure: '08:30',
    cloture: '',
    totalBS: 7140.0,
    totalBR: 226.1,
    totalVente: 15000.0,
    totalInventaire: 45000.0,
    observation: 'Session en cours',
    caissier: 'Jean Dupont',
    kilometrage: 1212,
    depotId: 'DEP002',
    depotNom: 'Dépôt Sfax'
  },
  {
    id: '2',
    libelle: 'depot 1',
    etat: 'Clôturé',
    dateOuverture: '26/06/2025',
    heure: '09:00',
    cloture: '18:30',
    totalBS: 12500.0,
    totalBR: 450.2,
    totalVente: 28000.0,
    totalInventaire: 67000.0,
    observation: 'Session complète',
    caissier: 'Marie Martin',
    kilometrage: 1580,
    depotId: 'DEP001',
    depotNom: 'Dépôt Principal'
  }
]

const mockDocuments: DocumentType[] = [
  {
    id: 'BS001',
    numero: 'BS-2025-001',
    date: '2025-06-27',
    sessionId: 'SESSION-001',
    type: 'bon_sortie',
    montantTotal: 7140,
    status: 'confirme'
  },
  {
    id: 'BR001',
    numero: 'BR-2025-001',
    date: '2025-06-27',
    sessionId: 'SESSION-001',
    type: 'bon_retour',
    montantTotal: 226.1,
    status: 'brouillon'
  },
  {
    id: 'INV001',
    numero: 'INV-2025-001',
    date: '2025-06-27',
    sessionId: 'SESSION-001',
    type: 'inventaire',
    montantTotal: 142800,
    status: 'confirme'
  },
  {
    id: 'VT001',
    numero: 'VT-2025-001',
    date: '2025-06-27',
    sessionId: 'SESSION-001',
    type: 'vente',
    montantTotal: 339.15,
    status: 'confirme'
  }
]

const mockDepots = [
  { id: 'DEP001', nom: 'Dépôt Principal' },
  { id: 'DEP002', nom: 'Dépôt Sfax' },
  { id: 'DEP003', nom: 'Dépôt Sousse' }
]

const SessionsListPage: React.FC<SessionsListPageProps> = ({
  sessions = mockSessions,
  documents = mockDocuments,
  onCreateSession,
  onEditSession,
  onViewSession,
  onDeleteSession,
  onNavigateToList,
  onNavigateToCreate,
  onBack
}) => {
  const [filterLibelle, setFilterLibelle] = useState('')
  const [filterEtat, setFilterEtat] = useState('')
  const [filterDepot, setFilterDepot] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [sessionDialogOpen, setSessionDialogOpen] = useState(false)

  // New session form
  const [sessionForm, setSessionForm] = useState({
    depotId: '',
    caissier: '',
    kimDebut: 0,
    observations: ''
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  const getDocumentCount = (type: DocumentType['type']) => {
    return documents.filter(doc => doc.type === type).length
  }

  const getDocumentTotal = (type: DocumentType['type']) => {
    return documents.filter(doc => doc.type === type).reduce((sum, doc) => sum + doc.montantTotal, 0)
  }

  // Dashboard cards data (same as your screenshot)
  const dashboardCards = [
    {
      title: 'Bons de Sortie',
      type: 'bon_sortie' as const,
      icon: 'tabler-truck-delivery',
      color: 'success',
      count: getDocumentCount('bon_sortie'),
      total: getDocumentTotal('bon_sortie')
    },
    {
      title: 'Bons de Retour',
      type: 'bon_retour' as const,
      icon: 'tabler-truck-return',
      color: 'warning',
      count: getDocumentCount('bon_retour'),
      total: getDocumentTotal('bon_retour')
    },
    {
      title: 'Inventaires',
      type: 'inventaire' as const,
      icon: 'tabler-clipboard-list',
      color: 'info',
      count: getDocumentCount('inventaire'),
      total: getDocumentTotal('inventaire')
    },
    {
      title: 'Ventes',
      type: 'vente' as const,
      icon: 'tabler-shopping-cart',
      color: 'primary',
      count: getDocumentCount('vente'),
      total: getDocumentTotal('vente')
    }
  ]

  const getStatusColor = (etat: string) => {
    switch (etat) {
      case 'Non clôturé':
        return 'warning'
      case 'Clôturé':
        return 'success'
      default:
        return 'default'
    }
  }

  const filteredSessions = useMemo(() => {
    let filtered = sessions

    if (filterLibelle) {
      filtered = filtered.filter(
        (session: SessionType) =>
          session.libelle.toLowerCase().includes(filterLibelle.toLowerCase()) ||
          session.caissier.toLowerCase().includes(filterLibelle.toLowerCase())
      )
    }

    if (filterEtat) {
      filtered = filtered.filter((session: SessionType) => session.etat === filterEtat)
    }

    if (filterDepot) {
      filtered = filtered.filter((session: SessionType) => session.depotId === filterDepot)
    }

    return filtered
  }, [sessions, filterLibelle, filterEtat, filterDepot])

  const paginatedSessions = useMemo(() => {
    return filteredSessions.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
  }, [filteredSessions, page, rowsPerPage])

  const handleCreateSession = () => {
    onCreateSession?.()
    setSessionDialogOpen(false)
    setSessionForm({
      depotId: '',
      caissier: '',
      kimDebut: 0,
      observations: ''
    })
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mb-6'>
        <div className='flex items-center gap-4'>
          {onBack && (
            <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={onBack}>
              Retour
            </Button>
          )}
          <Typography variant='h4' className='font-bold'>
            Sessions
          </Typography>
        </div>
      </Box>

      {/* Dashboard Cards (same as your screenshot) */}
      <Grid container spacing={4} className='mb-6'>
        {dashboardCards.map(card => (
          <Grid item xs={12} sm={6} md={3} key={card.type}>
            <Card className='transition-shadow hover:shadow-lg'>
              <CardContent className='text-center p-6'>
                <Box className='flex flex-col items-center gap-3'>
                  <Box className={`p-4 rounded-full bg-${card.color}-50 text-${card.color}-600`}>
                    <i className={`${card.icon} text-3xl`} />
                  </Box>
                  <Typography variant='h6' className='font-bold'>
                    {card.title}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    {card.count} documents
                  </Typography>
                  <Typography variant='h6' color={`${card.color}.main`}>
                    {formatCurrency(card.total)}
                  </Typography>
                  <Box className='flex gap-2 flex-col w-full'>
                    <Button
                      variant='contained'
                      color={card.color as any}
                      size='small'
                      fullWidth
                      onClick={() => onNavigateToList?.(card.type)}
                    >
                      Voir liste
                    </Button>
                    <Button
                      variant='outlined'
                      color={card.color as any}
                      size='small'
                      fullWidth
                      onClick={() => onNavigateToCreate?.(card.type)}
                    >
                      Nouveau
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Sessions List Card */}
      <Card>
        <CardHeader
          title='Liste des Sessions'
          action={<div className='text-sm text-gray-500'>{filteredSessions.length} session(s)</div>}
        />
        <CardContent>
          {/* Filters */}
          <Box className='mb-4'>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  size='small'
                  label='Libellé / Caissier'
                  value={filterLibelle}
                  onChange={e => setFilterLibelle(e.target.value)}
                  placeholder='Rechercher...'
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='État'
                  value={filterEtat}
                  onChange={e => setFilterEtat(e.target.value)}
                >
                  <MenuItem value=''>Tous</MenuItem>
                  <MenuItem value='Non clôturé'>Non clôturé</MenuItem>
                  <MenuItem value='Clôturé'>Clôturé</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  select
                  fullWidth
                  size='small'
                  label='Dépôt'
                  value={filterDepot}
                  onChange={e => setFilterDepot(e.target.value)}
                >
                  <MenuItem value=''>Tous les dépôts</MenuItem>
                  {mockDepots.map(depot => (
                    <MenuItem key={depot.id} value={depot.id}>
                      {depot.nom}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </Box>

          {/* Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Libellé</TableCell>
                  <TableCell>État</TableCell>
                  <TableCell>Date Ouverture</TableCell>
                  <TableCell>Heure</TableCell>
                  <TableCell>Caissier</TableCell>
                  <TableCell align='right'>Total BS</TableCell>
                  <TableCell align='right'>Total BR</TableCell>
                  <TableCell align='right'>Total Vente</TableCell>
                  <TableCell align='right'>Kilométrage</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedSessions.map((session: SessionType) => (
                  <TableRow key={session.id} hover>
                    <TableCell>
                      <div>
                        <Typography variant='body2' className='font-medium'>
                          {session.libelle}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          {session.depotNom}
                        </Typography>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Chip label={session.etat} color={getStatusColor(session.etat) as any} size='small' />
                    </TableCell>
                    <TableCell>
                      <div>
                        <Typography variant='body2'>{session.dateOuverture}</Typography>
                        {session.cloture && (
                          <Typography variant='caption' color='text.secondary'>
                            Clôt: {session.cloture}
                          </Typography>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2'>{session.heure}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2'>{session.caissier}</Typography>
                    </TableCell>
                    <TableCell align='right'>
                      <Typography variant='body2' className='font-medium'>
                        {formatCurrency(session.totalBS)}
                      </Typography>
                    </TableCell>
                    <TableCell align='right'>
                      <Typography variant='body2' className='font-medium'>
                        {formatCurrency(session.totalBR)}
                      </Typography>
                    </TableCell>
                    <TableCell align='right'>
                      <Typography variant='body2' className='font-medium'>
                        {formatCurrency(session.totalVente)}
                      </Typography>
                    </TableCell>
                    <TableCell align='right'>
                      <Typography variant='body2'>{session.kilometrage}</Typography>
                    </TableCell>
                    <TableCell>
                      <div className='flex space-x-1'>
                        <IconButton size='small' onClick={() => onViewSession?.(session)} title='Voir'>
                          <i className='tabler-eye' />
                        </IconButton>
                        <IconButton size='small' onClick={() => onEditSession?.(session)} title='Modifier'>
                          <i className='tabler-edit' />
                        </IconButton>
                        <IconButton
                          size='small'
                          color='error'
                          onClick={() => {
                            if (window.confirm('Êtes-vous sûr de vouloir supprimer cette session ?')) {
                              onDeleteSession?.(session.id)
                            }
                          }}
                          title='Supprimer'
                        >
                          <i className='tabler-trash' />
                        </IconButton>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {paginatedSessions.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} align='center' className='py-8'>
                      <div className='flex flex-col items-center'>
                        <Typography variant='h6' color='text.secondary' className='mb-2'>
                          Aucune session trouvée
                        </Typography>
                        <Typography variant='body2' color='text.secondary' className='mb-4'>
                          Créez votre première session pour commencer
                        </Typography>
                        <Button
                          variant='contained'
                          onClick={() => setSessionDialogOpen(true)}
                          startIcon={<i className='tabler-plus' />}
                        >
                          Créer une session
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          {filteredSessions.length > 0 && (
            <TablePagination
              component='div'
              count={filteredSessions.length}
              page={page}
              onPageChange={(_, newPage) => setPage(newPage)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={e => setRowsPerPage(parseInt(e.target.value, 10))}
              labelRowsPerPage='Lignes par page:'
            />
          )}
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <Grid container spacing={4} className='mt-6'>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className='text-center p-6'>
              <Box className='flex flex-col items-center gap-3'>
                <Box className='p-4 rounded-full bg-warning-50 text-warning-600'>
                  <i className='tabler-clock text-3xl' />
                </Box>
                <Typography variant='h6' className='font-bold'>
                  Sessions Ouvertes
                </Typography>
                <Typography variant='h4' color='warning.main' className='font-bold'>
                  {filteredSessions.filter(s => s.etat === 'Non clôturé').length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className='text-center p-6'>
              <Box className='flex flex-col items-center gap-3'>
                <Box className='p-4 rounded-full bg-success-50 text-success-600'>
                  <i className='tabler-check text-3xl' />
                </Box>
                <Typography variant='h6' className='font-bold'>
                  Sessions Clôturées
                </Typography>
                <Typography variant='h4' color='success.main' className='font-bold'>
                  {filteredSessions.filter(s => s.etat === 'Clôturé').length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className='text-center p-6'>
              <Box className='flex flex-col items-center gap-3'>
                <Box className='p-4 rounded-full bg-primary-50 text-primary-600'>
                  <i className='tabler-shopping-cart text-3xl' />
                </Box>
                <Typography variant='h6' className='font-bold'>
                  Total Ventes
                </Typography>
                <Typography variant='h6' color='primary.main' className='font-bold'>
                  {formatCurrency(filteredSessions.reduce((sum, s) => sum + s.totalVente, 0))}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent className='text-center p-6'>
              <Box className='flex flex-col items-center gap-3'>
                <Box className='p-4 rounded-full bg-info-50 text-info-600'>
                  <i className='tabler-chart-bar text-3xl' />
                </Box>
                <Typography variant='h6' className='font-bold'>
                  Total Sessions
                </Typography>
                <Typography variant='h4' color='info.main' className='font-bold'>
                  {filteredSessions.length}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* New Session Dialog */}
      <Dialog open={sessionDialogOpen} onClose={() => setSessionDialogOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle>Nouvelle Session</DialogTitle>
        <DialogContent>
          <Box className='pt-4'>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControl fullWidth required>
                  <InputLabel>Dépôt</InputLabel>
                  <Select
                    value={sessionForm.depotId}
                    onChange={e => setSessionForm(prev => ({ ...prev, depotId: e.target.value }))}
                    label='Dépôt'
                  >
                    {mockDepots.map(depot => (
                      <MenuItem key={depot.id} value={depot.id}>
                        {depot.nom}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Caissier'
                  value={sessionForm.caissier}
                  onChange={e => setSessionForm(prev => ({ ...prev, caissier: e.target.value }))}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type='number'
                  label='Kilométrage de début'
                  value={sessionForm.kimDebut}
                  onChange={e => setSessionForm(prev => ({ ...prev, kimDebut: parseFloat(e.target.value) || 0 }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label='Observations'
                  value={sessionForm.observations}
                  onChange={e => setSessionForm(prev => ({ ...prev, observations: e.target.value }))}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSessionDialogOpen(false)}>Annuler</Button>
          <Button
            variant='contained'
            onClick={handleCreateSession}
            disabled={!sessionForm.depotId || !sessionForm.caissier}
          >
            Créer Session
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default SessionsListPage
