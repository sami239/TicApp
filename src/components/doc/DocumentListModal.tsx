// components/DocumentListModal.tsx
import React from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  IconButton,
  Tooltip
} from '@mui/material'

import type { DocumentType } from '../../types/transaction.types'

interface DocumentData {
  id: string
  numero: string
  date: string
  total: number
  items: number
  status: string
}

interface DocumentListModalProps {
  open: boolean
  documentType: DocumentType
  onClose: () => void
  onCreateNew: () => void
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    minimumFractionDigits: 3
  }).format(amount)
}

const getDocumentConfig = (type: DocumentType) => {
  const configs = {
    bon_sortie: {
      title: 'Bon de Sortie',
      icon: 'tabler-truck-delivery',
      color: 'success'
    },
    bon_retour: {
      title: 'Bon de Retour',
      icon: 'tabler-truck-return',
      color: 'warning'
    },
    vente: {
      title: 'Vente',
      icon: 'tabler-shopping-cart',
      color: 'primary'
    },
    inventaire: {
      title: 'Inventaire',
      icon: 'tabler-clipboard-list',
      color: 'info'
    }
  }

  return configs[type]
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'validé':
    case 'payé':
    case 'terminé':
    case 'livré':
      return 'success.main'
    case 'en cours':
    case 'en attente':
    case 'préparation':
    case 'réception':
      return 'warning.main'
    case 'annulé':
    case 'refusé':
      return 'error.main'
    default:
      return 'text.secondary'
  }
}

// Mock data for demonstration
const getMockDocuments = (type: DocumentType): DocumentData[] => {
  const mockData = {
    bon_sortie: [
      { id: 'BS001', numero: 'BS-2025-001', date: '27/06/2025', total: 2140.5, items: 3, status: 'Validé' },
      { id: 'BS002', numero: 'BS-2025-002', date: '26/06/2025', total: 3500.75, items: 5, status: 'En cours' },
      { id: 'BS003', numero: 'BS-2025-003', date: '25/06/2025', total: 1499.25, items: 2, status: 'Validé' }
    ],
    bon_retour: [
      { id: 'BR001', numero: 'BR-2025-001', date: '27/06/2025', total: 226.1, items: 1, status: 'Validé' },
      { id: 'BR002', numero: 'BR-2025-002', date: '26/06/2025', total: 850.0, items: 2, status: 'En cours' }
    ],
    vente: [
      { id: 'V001', numero: 'VTE-2025-001', date: '27/06/2025', total: 5000.0, items: 4, status: 'Payé' },
      { id: 'V002', numero: 'VTE-2025-002', date: '27/06/2025', total: 7500.0, items: 6, status: 'En attente' },
      { id: 'V003', numero: 'VTE-2025-003', date: '26/06/2025', total: 2500.0, items: 2, status: 'Payé' }
    ],
    inventaire: [
      { id: 'INV001', numero: 'INV-2025-001', date: '27/06/2025', total: 45000.0, items: 25, status: 'Terminé' },
      { id: 'INV002', numero: 'INV-2025-002', date: '20/06/2025', total: 42000.0, items: 23, status: 'Terminé' }
    ]
  }

  return mockData[type] || []
}

export const DocumentListModal: React.FC<DocumentListModalProps> = ({ open, documentType, onClose, onCreateNew }) => {
  const config = getDocumentConfig(documentType)
  const documents = getMockDocuments(documentType)

  const handleCreateNew = () => {
    onClose()
    onCreateNew()
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth='lg' fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <i className={config.icon} />
            Liste des {config.title}s
          </Box>
          <Button
            variant='contained'
            color={config.color as any}
            startIcon={<i className='tabler-plus' />}
            onClick={handleCreateNew}
          >
            Créer Nouveau
          </Button>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <TableContainer component={Paper} variant='outlined'>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Numéro</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                  Total
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                  Articles
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                  Statut
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {documents.map(doc => (
                <TableRow key={doc.id} hover>
                  <TableCell sx={{ fontFamily: 'monospace', fontWeight: 'medium' }}>{doc.numero}</TableCell>
                  <TableCell>{doc.date}</TableCell>
                  <TableCell align='right' sx={{ fontFamily: 'monospace' }}>
                    {formatCurrency(doc.total)}
                  </TableCell>
                  <TableCell align='center'>{doc.items}</TableCell>
                  <TableCell align='center'>
                    <Typography
                      variant='caption'
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1,
                        backgroundColor: getStatusColor(doc.status) + '20',
                        color: getStatusColor(doc.status),
                        fontWeight: 'medium'
                      }}
                    >
                      {doc.status}
                    </Typography>
                  </TableCell>
                  <TableCell align='center'>
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <Tooltip title='Voir détails'>
                        <IconButton size='small' color='info'>
                          <i className='tabler-eye' />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title='Modifier'>
                        <IconButton size='small' color='primary'>
                          <i className='tabler-edit' />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title='Imprimer'>
                        <IconButton size='small' color='secondary'>
                          <i className='tabler-printer' />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
              {documents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align='center' sx={{ py: 4 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <i className={config.icon} style={{ fontSize: '48px', opacity: 0.3 }} />
                      <Typography color='text.secondary' sx={{ mt: 1 }}>
                        Aucun {config.title.toLowerCase()} trouvé
                      </Typography>
                      <Button
                        variant='outlined'
                        color={config.color as any}
                        startIcon={<i className='tabler-plus' />}
                        sx={{ mt: 2 }}
                        onClick={handleCreateNew}
                      >
                        Créer le premier {config.title.toLowerCase()}
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      <DialogActions>
        <Typography variant='body2' color='text.secondary' sx={{ mr: 'auto' }}>
          {documents.length} document(s) trouvé(s)
        </Typography>
        <Button onClick={onClose}>Fermer</Button>
      </DialogActions>
    </Dialog>
  )
}
