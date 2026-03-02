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
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Badge from '@mui/material/Badge'
import Tooltip from '@mui/material/Tooltip'

// Hook Imports
//import { useT } from '@/hooks/useTranslations'

// Types
import type { InvoiceType } from './page'

interface InvoicesListProps {
  invoices?: InvoiceType[]
  onEditInvoice: (invoice: InvoiceType) => void
  onViewInvoice: (invoice: InvoiceType) => void
  onDeleteInvoice?: (invoiceId: string) => void
}

const InvoicesList = ({ invoices = [], onEditInvoice, onViewInvoice, onDeleteInvoice }: InvoicesListProps) => {
  //const t = useT()

  // States
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [paymentFilter, setPaymentFilter] = useState<string>('all')
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceType | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  // Filter and search logic
  const filteredInvoices = useMemo(() => {
    let filtered = invoices

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        invoice =>
          invoice.numeroFacture.toLowerCase().includes(searchTerm.toLowerCase()) ||
          invoice.clientNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
          invoice.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (invoice.clientMatFiscal && invoice.clientMatFiscal.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (invoice.depotNom && invoice.depotNom.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (invoice.vendeurNom && invoice.vendeurNom.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(invoice => invoice.status === statusFilter)
    }

    // Filter by payment method
    if (paymentFilter !== 'all') {
      filtered = filtered.filter(invoice => invoice.modePaiement === paymentFilter)
    }

    return filtered
  }, [invoices, searchTerm, statusFilter, paymentFilter])

  // Status configuration
  const getStatusConfig = (status: InvoiceType['status']) => {
    const configs = {
      brouillon: { color: 'default' as const, label: 'Brouillon', icon: 'tabler-edit' },
      envoyee: { color: 'info' as const, label: 'Envoyée', icon: 'tabler-send' },
      payee: { color: 'success' as const, label: 'Payée', icon: 'tabler-check' },
      en_retard: { color: 'error' as const, label: 'En retard', icon: 'tabler-clock' },
      annulee: { color: 'default' as const, label: 'Annulée', icon: 'tabler-x' }
    }

    return configs[status]
  }

  // Payment method configuration
  const getPaymentMethodConfig = (method: InvoiceType['modePaiement']) => {
    const configs = {
      especes: { label: 'Espèces', icon: 'tabler-cash', color: 'success' },
      carte: { label: 'Carte', icon: 'tabler-credit-card', color: 'info' },
      virement: { label: 'Virement', icon: 'tabler-building-bank', color: 'primary' },
      cheque: { label: 'Chèque', icon: 'tabler-file-text', color: 'warning' }
    }

    return configs[method]
  }

  // Calculate statistics
  const stats = useMemo(() => {
    const total = invoices.length
    const brouillon = invoices.filter(inv => inv.status === 'brouillon').length
    const envoyee = invoices.filter(inv => inv.status === 'envoyee').length
    const payee = invoices.filter(inv => inv.status === 'payee').length
    const enRetard = invoices.filter(inv => inv.status === 'en_retard').length
    const totalAmount = invoices.reduce((sum, inv) => sum + inv.montantTTC, 0)
    const paidAmount = invoices.filter(inv => inv.status === 'payee').reduce((sum, inv) => sum + inv.montantTTC, 0)

    return { total, brouillon, envoyee, payee, enRetard, totalAmount, paidAmount }
  }, [invoices])

  // Handlers
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, invoice: InvoiceType) => {
    setAnchorEl(event.currentTarget)
    setSelectedInvoice(invoice)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedInvoice(null)
  }

  const handleMenuAction = (action: 'view' | 'edit' | 'delete' | 'duplicate' | 'print' | 'email') => {
    if (!selectedInvoice) return

    switch (action) {
      case 'view':
        onViewInvoice(selectedInvoice)
        break
      case 'edit':
        onEditInvoice(selectedInvoice)
        break
      case 'delete':
        setDeleteDialogOpen(true)
        break
      case 'duplicate':
        console.log('Duplicate invoice:', selectedInvoice.id)
        break
      case 'print':
        console.log('Print invoice:', selectedInvoice.id)
        break
      case 'email':
        console.log('Email invoice:', selectedInvoice.id)
        break
    }

    if (action !== 'delete') {
      handleMenuClose()
    }
  }

  const handleConfirmDelete = () => {
    if (selectedInvoice && onDeleteInvoice) {
      onDeleteInvoice(selectedInvoice.id)
    }

    setDeleteDialogOpen(false)
    handleMenuClose()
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

  // Check if invoice is overdue
  const isOverdue = (invoice: InvoiceType) => {
    const today = new Date()
    const dueDate = new Date(invoice.dateEcheance)

    return invoice.status !== 'payee' && invoice.status !== 'annulee' && dueDate < today
  }

  return (
    <>
      {/* Statistics Cards */}
      <Box className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
        <Card className='p-4'>
          <Box className='flex items-center gap-3'>
            <Box className='p-2 rounded-full bg-primary-50 text-primary-600'>
              <i className='tabler-file-invoice text-xl' />
            </Box>
            <Box>
              <Typography variant='h6' className='font-bold'>
                {stats.total}
              </Typography>
              <Typography variant='caption' color='text.secondary'>
                Total factures
              </Typography>
            </Box>
          </Box>
        </Card>

        <Card className='p-4'>
          <Box className='flex items-center gap-3'>
            <Box className='p-2 rounded-full bg-success-50 text-success-600'>
              <i className='tabler-check text-xl' />
            </Box>
            <Box>
              <Typography variant='h6' className='font-bold'>
                {stats.payee}
              </Typography>
              <Typography variant='caption' color='text.secondary'>
                Payées
              </Typography>
            </Box>
          </Box>
        </Card>

        <Card className='p-4'>
          <Box className='flex items-center gap-3'>
            <Box className='p-2 rounded-full bg-error-50 text-error-600'>
              <i className='tabler-clock text-xl' />
            </Box>
            <Box>
              <Typography variant='h6' className='font-bold'>
                {stats.enRetard}
              </Typography>
              <Typography variant='caption' color='text.secondary'>
                En retard
              </Typography>
            </Box>
          </Box>
        </Card>

        <Card className='p-4'>
          <Box className='flex items-center gap-3'>
            <Box className='p-2 rounded-full bg-info-50 text-info-600'>
              <i className='tabler-coins text-xl' />
            </Box>
            <Box>
              <Typography variant='h6' className='font-bold'>
                {formatCurrency(stats.totalAmount)}
              </Typography>
              <Typography variant='caption' color='text.secondary'>
                Chiffre d&quot;affaires
              </Typography>
            </Box>
          </Box>
        </Card>
      </Box>

      <Card>
        <CardHeader
          title={
            <Box className='flex items-center gap-2'>
              <Typography variant='h5'>Liste des factures</Typography>
              <Badge badgeContent={filteredInvoices.length} color='primary'>
                <i className='tabler-file-invoice' />
              </Badge>
            </Box>
          }
          subheader={`${filteredInvoices.length} facture(s) trouvée(s)`}
          action={
            <Box className='flex gap-4'>
              <TextField
                size='small'
                placeholder='Rechercher...'
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <i className='tabler-search text-xl me-2' />
                }}
                className='min-w-[200px]'
              />
              <TextField
                select
                size='small'
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                label='Statut'
                className='min-w-[130px]'
              >
                <MenuItem value='all'>Tous les statuts</MenuItem>
                <MenuItem value='brouillon'>Brouillon</MenuItem>
                <MenuItem value='envoyee'>Envoyée</MenuItem>
                <MenuItem value='payee'>Payée</MenuItem>
                <MenuItem value='en_retard'>En retard</MenuItem>
                <MenuItem value='annulee'>Annulée</MenuItem>
              </TextField>
              <TextField
                select
                size='small'
                value={paymentFilter}
                onChange={e => setPaymentFilter(e.target.value)}
                label='Paiement'
                className='min-w-[130px]'
              >
                <MenuItem value='all'>Tous</MenuItem>
                <MenuItem value='especes'>Espèces</MenuItem>
                <MenuItem value='carte'>Carte</MenuItem>
                <MenuItem value='virement'>Virement</MenuItem>
                <MenuItem value='cheque'>Chèque</MenuItem>
              </TextField>
            </Box>
          }
        />

        <CardContent className='p-0'>
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Numéro</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell>Dépôt/Vendeur</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Échéance</TableCell>
                  <TableCell align='right'>Montant</TableCell>
                  <TableCell>Paiement</TableCell>
                  <TableCell>Statut</TableCell>
                  <TableCell align='center'>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredInvoices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} align='center'>
                      <Box className='py-8'>
                        <i className='tabler-file-x text-4xl text-gray-400 mb-2' />
                        <Typography variant='body1' color='text.secondary'>
                          Aucune facture trouvée
                        </Typography>
                        <Typography variant='body2' color='text.secondary'>
                          Modifiez vos critères de recherche ou créez une nouvelle facture
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredInvoices.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(invoice => {
                    const statusConfig = getStatusConfig(invoice.status)
                    const paymentConfig = getPaymentMethodConfig(invoice.modePaiement)
                    const overdue = isOverdue(invoice)

                    return (
                      <TableRow key={invoice.id} hover className={overdue ? 'bg-error-50' : ''}>
                        <TableCell>
                          <Box className='flex items-center gap-2'>
                            <Typography variant='body2' className='font-medium'>
                              {invoice.numeroFacture}
                            </Typography>
                            {invoice.typeImpression && (
                              <Chip
                                size='small'
                                label={invoice.typeImpression}
                                variant='outlined'
                                className='text-xs'
                              />
                            )}
                            {overdue && (
                              <Tooltip title='Facture en retard'>
                                <i className='tabler-alert-triangle text-error text-sm' />
                              </Tooltip>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant='body2' className='font-medium'>
                              {invoice.clientNom}
                            </Typography>
                            <Typography variant='caption' color='text.secondary'>
                              {invoice.clientEmail}
                            </Typography>
                            {invoice.clientMatFiscal && (
                              <Typography variant='caption' color='text.secondary' className='block font-mono'>
                                MF: {invoice.clientMatFiscal}
                              </Typography>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box>
                            {invoice.depotNom && (
                              <Typography variant='caption' color='text.secondary' className='flex items-center gap-1'>
                                <i className='tabler-building-warehouse text-xs' />
                                {invoice.depotNom}
                              </Typography>
                            )}
                            {invoice.vendeurNom && (
                              <Typography variant='caption' color='text.secondary' className='flex items-center gap-1'>
                                <i className='tabler-user text-xs' />
                                {invoice.vendeurNom}
                              </Typography>
                            )}
                            {!invoice.depotNom && !invoice.vendeurNom && (
                              <Typography variant='caption' color='text.secondary'>
                                -
                              </Typography>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant='body2'>{formatDate(invoice.dateFacture)}</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant='body2' className={overdue ? 'text-error font-medium' : ''}>
                            {formatDate(invoice.dateEcheance)}
                          </Typography>
                        </TableCell>
                        <TableCell align='right'>
                          <Box>
                            <Typography variant='body2' className='font-medium'>
                              {formatCurrency(invoice.montantTTC)}
                            </Typography>
                            {invoice.remise > 0 && (
                              <Typography variant='caption' color='success.main'>
                                Remise: -{formatCurrency(invoice.remise)}
                              </Typography>
                            )}
                            <Typography variant='caption' color='text.secondary' className='block'>
                              HT: {formatCurrency(invoice.montantHT)}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Tooltip title={paymentConfig.label}>
                            <Chip
                              size='small'
                              icon={<i className={paymentConfig.icon} />}
                              label={paymentConfig.label}
                              variant='outlined'
                              className='text-xs'
                            />
                          </Tooltip>
                        </TableCell>
                        <TableCell>
                          <Chip
                            size='small'
                            label={statusConfig.label}
                            color={statusConfig.color}
                            icon={<i className={statusConfig.icon} />}
                            variant='filled'
                          />
                        </TableCell>
                        <TableCell align='center'>
                          <Box className='flex justify-center gap-1'>
                            <Tooltip title='Voir'>
                              <IconButton size='small' onClick={() => onViewInvoice(invoice)}>
                                <i className='tabler-eye text-lg' />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title='Modifier'>
                              <IconButton size='small' onClick={() => onEditInvoice(invoice)}>
                                <i className='tabler-edit text-lg' />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title='Plus d\"actions'>
                              <IconButton size='small' onClick={e => handleMenuOpen(e, invoice)}>
                                <i className='tabler-dots-vertical text-lg' />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredInvoices.length > 0 && (
            <TablePagination
              component='div'
              count={filteredInvoices.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50]}
              labelRowsPerPage='Lignes par page:'
              labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
            />
          )}
        </CardContent>

        {/* Actions Menu */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={() => handleMenuAction('view')}>
            <i className='tabler-eye me-2' />
            Voir les détails
          </MenuItem>
          <MenuItem onClick={() => handleMenuAction('edit')}>
            <i className='tabler-edit me-2' />
            Modifier
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleMenuAction('print')}>
            <i className='tabler-printer me-2' />
            Imprimer
          </MenuItem>
          <MenuItem onClick={() => handleMenuAction('email')}>
            <i className='tabler-mail me-2' />
            Envoyer par email
          </MenuItem>
          <MenuItem onClick={() => handleMenuAction('duplicate')}>
            <i className='tabler-copy me-2' />
            Dupliquer
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => handleMenuAction('delete')} className='text-error'>
            <i className='tabler-trash me-2' />
            Supprimer
          </MenuItem>
        </Menu>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle>Confirmer la suppression</DialogTitle>
          <DialogContent>
            <Typography>
              Êtes-vous sûr de vouloir supprimer la facture <strong>{selectedInvoice?.numeroFacture}</strong> ?
            </Typography>
            <Typography variant='body2' color='text.secondary' className='mt-2'>
              Cette action est irréversible.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Annuler</Button>
            <Button onClick={handleConfirmDelete} color='error' variant='contained'>
              Supprimer
            </Button>
          </DialogActions>
        </Dialog>
      </Card>
    </>
  )
}

export default InvoicesList
