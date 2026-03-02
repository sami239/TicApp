'use client'

// React Imports
import { useState, useMemo } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'

import IconButton from '@mui/material/IconButton'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import TablePagination from '@mui/material/TablePagination'
import Menu from '@mui/material/Menu'
import Divider from '@mui/material/Divider'
import Badge from '@mui/material/Badge'

// Types
import type { DeliveryNoteType } from './page'

interface DeliveryNotesListProps {
  onEditDeliveryNote: (deliveryNote: DeliveryNoteType) => void
  onViewDeliveryNote: (deliveryNote: DeliveryNoteType) => void
}

// Mock data - replace with actual API call
const mockDeliveryNotes: DeliveryNoteType[] = [
  {
    id: '1',
    numeroBonSortie: 'BS-2024-001',
    dateBonSortie: '2024-01-15',
    dateLivraison: '2024-01-16',
    clientId: 'CLI001',
    clientNom: 'SARL TechSolutions',
    clientEmail: 'contact@techsolutions.com',
    clientAdresse: '123 Avenue Habib Bourguiba, Tunis',
    clientTelephone: '+216 71 123 456',
    adresseLivraison: '123 Avenue Habib Bourguiba, Tunis',
    transporteur: 'Transport Express',
    numeroCommande: 'CMD-2024-001',
    status: 'livre',
    priorite: 'normale',
    typelivraison: 'standard',
    observations: 'Livraison effectuée avec succès',
    articles: [],
    poidTotal: 15.5,
    nombreColis: 2,
    fraisTransport: 25.0,
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-16T14:30:00Z'
  },
  {
    id: '2',
    numeroBonSortie: 'BS-2024-002',
    dateBonSortie: '2024-01-20',
    dateLivraison: '2024-01-21',
    clientId: 'CLI002',
    clientNom: 'Entreprise Moderne',
    clientEmail: 'admin@moderne.tn',
    clientAdresse: '456 Rue de la République, Sfax',
    clientTelephone: '+216 74 987 654',
    adresseLivraison: '789 Zone Industrielle, Sfax',
    transporteur: 'Logistique Rapide',
    numeroCommande: 'CMD-2024-002',
    status: 'expedie',
    priorite: 'urgente',
    typelivraison: 'express',
    observations: 'Livraison urgente demandée',
    articles: [],
    poidTotal: 8.2,
    nombreColis: 1,
    fraisTransport: 45.0,
    createdAt: '2024-01-20T10:15:00Z',
    updatedAt: '2024-01-20T16:45:00Z'
  },
  {
    id: '3',
    numeroBonSortie: 'BS-2024-003',
    dateBonSortie: '2024-01-25',
    dateLivraison: '2024-01-26',
    clientId: 'CLI003',
    clientNom: 'Global Services',
    clientEmail: 'billing@globalservices.com',
    clientAdresse: '789 Boulevard du 14 Janvier, Sousse',
    clientTelephone: '+216 73 456 789',
    adresseLivraison: 'Même adresse',
    transporteur: 'Auto-livraison',
    numeroCommande: 'CMD-2024-003',
    status: 'preparation',
    priorite: 'tres_urgente',
    typelivraison: 'retrait_magasin',
    observations: 'Client viendra récupérer',
    articles: [],
    poidTotal: 25.8,
    nombreColis: 3,
    fraisTransport: 0,
    createdAt: '2024-01-25T08:45:00Z',
    updatedAt: '2024-01-25T08:45:00Z'
  }
]

const DeliveryNotesList = ({ onEditDeliveryNote, onViewDeliveryNote }: DeliveryNotesListProps) => {
  // States
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [prioriteFilter, setPrioriteFilter] = useState<string>('all')
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [selectedDeliveryNote, setSelectedDeliveryNote] = useState<DeliveryNoteType | null>(null)

  // Filter and search logic
  const filteredDeliveryNotes = useMemo(() => {
    let filtered = mockDeliveryNotes

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        deliveryNote =>
          deliveryNote.numeroBonSortie.toLowerCase().includes(searchTerm.toLowerCase()) ||
          deliveryNote.clientNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          deliveryNote.numeroCommande.toLowerCase().includes(searchTerm.toLowerCase()) ||
          deliveryNote.transporteur.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(deliveryNote => deliveryNote.status === statusFilter)
    }

    // Filter by priority
    if (prioriteFilter !== 'all') {
      filtered = filtered.filter(deliveryNote => deliveryNote.priorite === prioriteFilter)
    }

    return filtered
  }, [searchTerm, statusFilter, prioriteFilter])

  // Status configuration
  const getStatusConfig = (status: DeliveryNoteType['status']) => {
    const configs = {
      preparation: { color: 'warning' as const, label: 'En préparation', icon: 'tabler-clock' },
      pret: { color: 'info' as const, label: 'Prêt', icon: 'tabler-package' },
      expedie: { color: 'primary' as const, label: 'Expédié', icon: 'tabler-truck' },
      livre: { color: 'success' as const, label: 'Livré', icon: 'tabler-check' },
      annule: { color: 'error' as const, label: 'Annulé', icon: 'tabler-x' }
    }

    return configs[status]
  }

  // Priority configuration
  const getPriorityConfig = (priorite: DeliveryNoteType['priorite']) => {
    const configs = {
      normale: { color: 'default' as const, label: 'Normale' },
      urgente: { color: 'warning' as const, label: 'Urgente' },
      tres_urgente: { color: 'error' as const, label: 'Très urgente' }
    }

    return configs[priorite]
  }

  // Handlers
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, deliveryNote: DeliveryNoteType) => {
    setAnchorEl(event.currentTarget)
    setSelectedDeliveryNote(deliveryNote)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedDeliveryNote(null)
  }

  const handleMenuAction = (action: 'view' | 'edit' | 'print' | 'track' | 'cancel') => {
    if (!selectedDeliveryNote) return

    switch (action) {
      case 'view':
        onViewDeliveryNote(selectedDeliveryNote)
        break
      case 'edit':
        onEditDeliveryNote(selectedDeliveryNote)
        break
      case 'print':
        console.log('Print delivery note:', selectedDeliveryNote.id)
        break
      case 'track':
        console.log('Track delivery:', selectedDeliveryNote.id)
        break
      case 'cancel':
        console.log('Cancel delivery note:', selectedDeliveryNote.id)
        break
    }

    handleMenuClose()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-TN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
  }

  const formatWeight = (weight: number) => {
    return `${weight} kg`
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  return (
    <Card>
      <CardHeader
        title='Liste des Bons de Sortie'
        subheader='Gérez et suivez tous vos bons de sortie'
        action={
          <Box className='flex gap-4'>
            <TextField
              size='small'
              placeholder='Rechercher par numéro, client, commande...'
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <i className='tabler-search text-xl' />
              }}
              className='min-w-[280px]'
            />
            <TextField
              select
              size='small'
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              label='Statut'
              className='min-w-[130px]'
            >
              <MenuItem value='all'>Tous</MenuItem>
              <MenuItem value='preparation'>En préparation</MenuItem>
              <MenuItem value='pret'>Prêt</MenuItem>
              <MenuItem value='expedie'>Expédié</MenuItem>
              <MenuItem value='livre'>Livré</MenuItem>
              <MenuItem value='annule'>Annulé</MenuItem>
            </TextField>
            <TextField
              select
              size='small'
              value={prioriteFilter}
              onChange={e => setPrioriteFilter(e.target.value)}
              label='Priorité'
              className='min-w-[130px]'
            >
              <MenuItem value='all'>Toutes</MenuItem>
              <MenuItem value='normale'>Normale</MenuItem>
              <MenuItem value='urgente'>Urgente</MenuItem>
              <MenuItem value='tres_urgente'>Très urgente</MenuItem>
            </TextField>
          </Box>
        }
      />

      <CardContent className='p-0'>
        <TableContainer component={Paper} elevation={0}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Numéro BS</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Commande</TableCell>
                <TableCell>Date sortie</TableCell>
                <TableCell>Date livraison</TableCell>
                <TableCell>Transporteur</TableCell>
                <TableCell>Poids</TableCell>
                <TableCell>Priorité</TableCell>
                <TableCell>Statut</TableCell>
                <TableCell align='center'>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDeliveryNotes.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(deliveryNote => {
                const statusConfig = getStatusConfig(deliveryNote.status)
                const priorityConfig = getPriorityConfig(deliveryNote.priorite)

                return (
                  <TableRow key={deliveryNote.id} hover>
                    <TableCell>
                      <Typography variant='body2' className='font-medium'>
                        {deliveryNote.numeroBonSortie}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {deliveryNote.nombreColis} colis
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant='body2' className='font-medium'>
                          {deliveryNote.clientNom}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          {deliveryNote.clientEmail}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2' className='font-medium'>
                        {deliveryNote.numeroCommande}
                      </Typography>
                    </TableCell>
                    <TableCell>{formatDate(deliveryNote.dateBonSortie)}</TableCell>
                    <TableCell>
                      <Typography
                        variant='body2'
                        color={
                          new Date(deliveryNote.dateLivraison) < new Date() && deliveryNote.status !== 'livre'
                            ? 'error'
                            : 'text.primary'
                        }
                      >
                        {formatDate(deliveryNote.dateLivraison)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2'>{deliveryNote.transporteur}</Typography>
                      <Typography variant='caption' color='text.secondary' className='capitalize'>
                        {deliveryNote.typelivraison.replace('_', ' ')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2' className='font-medium'>
                        {formatWeight(deliveryNote.poidTotal)}
                      </Typography>
                      {deliveryNote.fraisTransport > 0 && (
                        <Typography variant='caption' color='text.secondary'>
                          {formatCurrency(deliveryNote.fraisTransport)}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge badgeContent={deliveryNote.priorite === 'tres_urgente' ? '!' : null} color='error'>
                        <Chip
                          size='small'
                          label={priorityConfig.label}
                          color={priorityConfig.color}
                          variant='outlined'
                        />
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Box className='flex items-center gap-1'>
                        <Chip
                          size='small'
                          label={statusConfig.label}
                          color={statusConfig.color}
                          variant='filled'
                          icon={<i className={statusConfig.icon} />}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align='center'>
                      <Box className='flex justify-center gap-1'>
                        <IconButton size='small' onClick={() => onViewDeliveryNote(deliveryNote)}>
                          <i className='tabler-eye text-xl' />
                        </IconButton>
                        <IconButton size='small' onClick={() => onEditDeliveryNote(deliveryNote)}>
                          <i className='tabler-edit text-xl' />
                        </IconButton>
                        <IconButton size='small' onClick={e => handleMenuOpen(e, deliveryNote)}>
                          <i className='tabler-dots-vertical text-xl' />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component='div'
          count={filteredDeliveryNotes.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage='Lignes par page'
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
        />
      </CardContent>

      {/* Actions Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => handleMenuAction('view')}>
          <i className='tabler-eye mie-2' />
          Voir les détails
        </MenuItem>
        <MenuItem onClick={() => handleMenuAction('edit')}>
          <i className='tabler-edit mie-2' />
          Modifier
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => handleMenuAction('print')}>
          <i className='tabler-printer mie-2' />
          Imprimer
        </MenuItem>
        <MenuItem onClick={() => handleMenuAction('track')}>
          <i className='tabler-map-pin mie-2' />
          Suivre la livraison
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => handleMenuAction('cancel')}
          className='text-error'
          disabled={selectedDeliveryNote?.status === 'livre' || selectedDeliveryNote?.status === 'annule'}
        >
          <i className='tabler-x mie-2' />
          Annuler
        </MenuItem>
      </Menu>
    </Card>
  )
}

export default DeliveryNotesList
