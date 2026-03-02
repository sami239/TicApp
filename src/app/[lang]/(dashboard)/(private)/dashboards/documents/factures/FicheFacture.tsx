'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Badge from '@mui/material/Badge'

// Hook Imports
//import { useT } from '@/hooks/useTranslations'

// Types
import type { InvoiceType } from './page'

interface InvoiceViewProps {
  invoice: InvoiceType
  onBack: () => void
  onEdit: (invoice: InvoiceType) => void
}

const InvoiceView = ({ invoice, onBack, onEdit }: InvoiceViewProps) => {
  //const t = useT()

  // States
  const [printDialogOpen, setPrintDialogOpen] = useState(false)
  const [emailDialogOpen, setEmailDialogOpen] = useState(false)

  // Get status configuration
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

  const statusConfig = getStatusConfig(invoice.status)

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-TN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Get payment method label
  const getPaymentMethodLabel = (method: InvoiceType['modePaiement']) => {
    const methods = {
      especes: 'Espèces',
      carte: 'Carte bancaire',
      virement: 'Virement',
      cheque: 'Chèque'
    }

    return methods[method]
  }

  // Get print type label
  const getPrintTypeLabel = (type: 'A4' | '80mm') => {
    return type === 'A4' ? 'Ticket A4' : 'Ticket 80mm'
  }

  // Calculate totals from articles
  const calculateTotals = () => {
    const articles = invoice.articles || []
    const montantHT = articles.reduce((sum, article) => sum + article.montantHT, 0)
    const montantTVA = articles.reduce((sum, article) => sum + article.montantTVA, 0)
    const montantTTC = montantHT + montantTVA - (invoice.remise || 0)

    return { montantHT, montantTVA, montantTTC }
  }

  const { montantHT, montantTVA, montantTTC } = calculateTotals()

  // Handlers
  const handlePrint = () => {
    setPrintDialogOpen(true)
  }

  const handleEmail = () => {
    setEmailDialogOpen(true)
  }

  const handleDownloadPDF = () => {
    console.log('Download PDF for invoice:', invoice.id)
  }

  const handleMarkAsPaid = () => {
    console.log('Mark as paid:', invoice.id)
  }

  const handleSendInvoice = () => {
    console.log('Send invoice:', invoice.id)
  }

  const handleDuplicate = () => {
    console.log('Duplicate invoice:', invoice.id)
  }

  const handleCancel = () => {
    console.log('Cancel invoice:', invoice.id)
  }

  return (
    <Box>
      {/* Header Actions */}
      <Box className='flex items-center justify-between mbe-6'>
        <Box className='flex items-center gap-4'>
          <IconButton onClick={onBack} size='large'>
            <i className='tabler-arrow-left' />
          </IconButton>
          <Typography variant='h4' className='font-bold'>
            {invoice.numeroFacture}
          </Typography>
          <Chip
            size='medium'
            label={statusConfig.label}
            color={statusConfig.color}
            icon={<i className={statusConfig.icon} />}
            variant='filled'
          />
          {invoice.typeImpression && (
            <Chip
              size='small'
              label={getPrintTypeLabel(invoice.typeImpression)}
              variant='outlined'
              icon={<i className='tabler-printer' />}
            />
          )}
        </Box>
        <Box className='flex gap-2'>
          <Button variant='outlined' startIcon={<i className='tabler-printer' />} onClick={handlePrint}>
            Imprimer
          </Button>
          <Button variant='outlined' startIcon={<i className='tabler-mail' />} onClick={handleEmail}>
            Envoyer
          </Button>
          <Button variant='outlined' startIcon={<i className='tabler-download' />} onClick={handleDownloadPDF}>
            PDF
          </Button>
          <Button variant='contained' startIcon={<i className='tabler-edit' />} onClick={() => onEdit(invoice)}>
            Modifier
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Main Content */}
        <Grid size={{ xs: 12, md: 8 }}>
          {/* Document Information */}
          <Card>
            <CardHeader
              title='Informations du document'
              action={
                <IconButton onClick={() => onEdit(invoice)}>
                  <i className='tabler-edit' />
                </IconButton>
              }
            />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box className='space-y-4'>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Type de document
                      </Typography>
                      <Typography variant='body1' className='font-bold'>
                        Facture (FC)
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Numéro de facture
                      </Typography>
                      <Typography variant='body1' className='font-bold'>
                        {invoice.numeroFacture}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Date de facture
                      </Typography>
                      <Typography variant='body1'>{formatDate(invoice.dateFacture)}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box className='space-y-4'>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Date d&apos;échéance
                      </Typography>
                      <Typography variant='body1'>{formatDate(invoice.dateEcheance)}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Mode de paiement
                      </Typography>
                      <Typography variant='body1'>{getPaymentMethodLabel(invoice.modePaiement)}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Statut
                      </Typography>
                      <Chip
                        size='small'
                        label={statusConfig.label}
                        color={statusConfig.color}
                        icon={<i className={statusConfig.icon} />}
                      />
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Depot and Vendeur Information */}
          {(invoice.depotNom || invoice.vendeurNom) && (
            <Card className='mt-6'>
              <CardHeader title='Dépôt et Vendeur' />
              <CardContent>
                <Grid container spacing={4}>
                  {invoice.depotNom && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box>
                        <Typography variant='body2' color='text.secondary' className='font-medium'>
                          Dépôt
                        </Typography>
                        <Typography variant='body1' className='font-bold'>
                          {invoice.depotNom}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                  {invoice.vendeurNom && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box>
                        <Typography variant='body2' color='text.secondary' className='font-medium'>
                          Vendeur
                        </Typography>
                        <Typography variant='body1' className='font-bold'>
                          {invoice.vendeurNom}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          )}

          {/* Client Information - Enhanced */}
          <Card className='mt-6'>
            <CardHeader title='Informations client' />
            <CardContent>
              <Box className='space-y-4'>
                <Box>
                  <Typography variant='body2' color='text.secondary' className='font-medium'>
                    Nom du client
                  </Typography>
                  <Typography variant='h6' className='font-bold'>
                    {invoice.clientNom}
                  </Typography>
                </Box>

                {/* Fiscal Information */}
                {(invoice.clientMatFiscal || invoice.clientRegistreCommerce) && (
                  <Grid container spacing={4}>
                    {invoice.clientMatFiscal && (
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <Typography variant='body2' color='text.secondary' className='font-medium'>
                          Matricule fiscal
                        </Typography>
                        <Box className='flex items-center gap-2'>
                          <Typography variant='body1' className='font-mono'>
                            {invoice.clientMatFiscal}
                          </Typography>
                          {invoice.clientRegimeTVA === 'Exonéré' && (
                            <Chip label='Exonéré' size='small' color='warning' />
                          )}
                        </Box>
                      </Grid>
                    )}
                    {invoice.clientRegistreCommerce && (
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <Typography variant='body2' color='text.secondary' className='font-medium'>
                          Registre de commerce
                        </Typography>
                        <Typography variant='body1' className='font-mono'>
                          {invoice.clientRegistreCommerce}
                        </Typography>
                      </Grid>
                    )}
                    {invoice.clientCodeCategorie && (
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <Typography variant='body2' color='text.secondary' className='font-medium'>
                          Code catégorie
                        </Typography>
                        <Typography variant='body1'>{invoice.clientCodeCategorie}</Typography>
                      </Grid>
                    )}
                  </Grid>
                )}

                <Box>
                  <Typography variant='body2' color='text.secondary' className='font-medium'>
                    Adresse complète
                  </Typography>
                  <Typography variant='body1'>{invoice.clientAdresse}</Typography>
                </Box>

                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant='body2' color='text.secondary' className='font-medium'>
                      Email
                    </Typography>
                    <Typography variant='body1'>{invoice.clientEmail}</Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant='body2' color='text.secondary' className='font-medium'>
                      Téléphone
                    </Typography>
                    <Typography variant='body1'>{invoice.clientTelephone}</Typography>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>

          {/* Invoice Items */}
          <Card className='mt-6'>
            <CardHeader
              title='Articles de la facture'
              action={
                <Badge badgeContent={invoice.articles?.length || 0} color='primary'>
                  <i className='tabler-package' />
                </Badge>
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
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {invoice.articles?.map(article => (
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
                        <TableCell align='center'>{article.quantite}</TableCell>
                        <TableCell align='right'>{formatCurrency(article.prixUnitaire)}</TableCell>
                        <TableCell align='center'>0</TableCell>
                        <TableCell align='center'>{article.tauxTVA}%</TableCell>
                        <TableCell align='right'>
                          {formatCurrency(article.prixUnitaire + (article.prixUnitaire * article.tauxTVA) / 100)}
                        </TableCell>
                        <TableCell align='right' className='font-bold'>
                          {formatCurrency(article.montantTTC)}
                        </TableCell>
                      </TableRow>
                    )) || (
                      <TableRow>
                        <TableCell colSpan={8} align='center'>
                          <Typography variant='body2' color='text.secondary'>
                            Aucun article dans cette facture
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Observations */}
          {invoice.observations && (
            <Card className='mt-6'>
              <CardHeader title='Observations' />
              <CardContent>
                <Typography variant='body1' className='whitespace-pre-wrap'>
                  {invoice.observations}
                </Typography>
              </CardContent>
            </Card>
          )}
        </Grid>

        {/* Sidebar */}
        <Grid size={{ xs: 12, md: 4 }}>
          {/* Summary - Enhanced */}
          <Card>
            <CardHeader title='Récapitulatif détaillé' />
            <CardContent>
              <Box className='space-y-3'>
                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Lignes:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    {invoice.articles?.length || 0}
                  </Typography>
                </Box>

                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Total H.T Brut:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    {formatCurrency(montantHT)}
                  </Typography>
                </Box>

                {invoice.remise > 0 && (
                  <Box className='flex justify-between items-center'>
                    <Typography variant='body2' color='warning.main'>
                      Total Remise:
                    </Typography>
                    <Typography variant='body2' color='warning.main' className='font-mono'>
                      -{formatCurrency(invoice.remise)}
                    </Typography>
                  </Box>
                )}

                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Total H.T:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    {formatCurrency(montantHT - (invoice.remise || 0))}
                  </Typography>
                </Box>

                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Escompte:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    0.00%
                  </Typography>
                </Box>

                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Mnt Escomp:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    {formatCurrency(0)}
                  </Typography>
                </Box>

                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Total H.T Net:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    {formatCurrency(montantHT - (invoice.remise || 0))}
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
                    {formatCurrency(montantTTC)}
                  </Typography>
                </Box>

                <Box className='flex justify-between items-center'>
                  <Typography variant='body2'>Réduction:</Typography>
                  <Typography variant='body2' className='font-mono'>
                    {formatCurrency(0)}
                  </Typography>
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
              </Box>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className='mt-6'>
            <CardHeader title='Actions rapides' />
            <CardContent>
              <Box className='space-y-3'>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-copy' />}
                  onClick={handleDuplicate}
                >
                  Dupliquer
                </Button>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-send' />}
                  onClick={handleSendInvoice}
                  disabled={invoice.status === 'annulee'}
                  className='border-blue-500 text-blue-600 hover:bg-blue-50'
                >
                  Envoyer
                </Button>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-check' />}
                  onClick={handleMarkAsPaid}
                  disabled={invoice.status === 'payee' || invoice.status === 'annulee'}
                  className='border-green-500 text-green-600 hover:bg-green-50'
                >
                  Marquer comme payée
                </Button>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-x' />}
                  onClick={handleCancel}
                  disabled={invoice.status === 'payee' || invoice.status === 'annulee'}
                  color='error'
                >
                  Annuler la facture
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Invoice Timeline */}
          <Card className='mt-6'>
            <CardHeader title='Historique de la facture' />
            <CardContent>
              <Box className='space-y-4'>
                <Box className='flex items-start gap-3'>
                  <Box className='w-2 h-2 rounded-full bg-success-main mt-2'></Box>
                  <Box>
                    <Typography variant='body2' className='font-medium'>
                      Facture créée
                    </Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {formatDate(invoice.createdAt)}
                    </Typography>
                  </Box>
                </Box>
                {invoice.status !== 'brouillon' && (
                  <Box className='flex items-start gap-3'>
                    <Box className='w-2 h-2 rounded-full bg-info-main mt-2'></Box>
                    <Box>
                      <Typography variant='body2' className='font-medium'>
                        Facture envoyée
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {formatDate(invoice.updatedAt)}
                      </Typography>
                    </Box>
                  </Box>
                )}
                {invoice.status === 'payee' && (
                  <Box className='flex items-start gap-3'>
                    <Box className='w-2 h-2 rounded-full bg-success-main mt-2'></Box>
                    <Box>
                      <Typography variant='body2' className='font-medium'>
                        Paiement reçu
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {formatDate(invoice.updatedAt)}
                      </Typography>
                    </Box>
                  </Box>
                )}
                {invoice.status === 'annulee' && (
                  <Box className='flex items-start gap-3'>
                    <Box className='w-2 h-2 rounded-full bg-error-main mt-2'></Box>
                    <Box>
                      <Typography variant='body2' className='font-medium'>
                        Facture annulée
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {formatDate(invoice.updatedAt)}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>

          {/* Technical Details */}
          <Card className='mt-6'>
            <CardHeader title='Détails techniques' />
            <CardContent>
              <Box className='space-y-3'>
                <Box className='flex justify-between'>
                  <Typography variant='body2' color='text.secondary'>
                    Type d&apos;impression:
                  </Typography>
                  <Typography variant='body2' className='font-mono'>
                    {invoice.typeImpression ? getPrintTypeLabel(invoice.typeImpression) : 'Non défini'}
                  </Typography>
                </Box>
                <Box className='flex justify-between'>
                  <Typography variant='body2' color='text.secondary'>
                    Taux TVA par défaut:
                  </Typography>
                  <Typography variant='body2' className='font-mono'>
                    {invoice.tauxTVA}%
                  </Typography>
                </Box>
                <Box className='flex justify-between'>
                  <Typography variant='body2' color='text.secondary'>
                    Dernière modification:
                  </Typography>
                  <Typography variant='body2' className='font-mono'>
                    {formatDate(invoice.updatedAt)}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Print Dialog */}
      <Dialog open={printDialogOpen} onClose={() => setPrintDialogOpen(false)}>
        <DialogTitle>Imprimer la facture</DialogTitle>
        <DialogContent>
          <Typography variant='body1'>Voulez-vous imprimer la facture {invoice.numeroFacture} ?</Typography>
          {invoice.typeImpression && (
            <Typography variant='body2' color='text.secondary' className='mt-2'>
              Format d&apos;impression: {getPrintTypeLabel(invoice.typeImpression)}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPrintDialogOpen(false)}>Annuler</Button>
          <Button
            variant='contained'
            onClick={() => {
              setPrintDialogOpen(false)
              window.print()
            }}
          >
            Imprimer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Email Dialog */}
      <Dialog open={emailDialogOpen} onClose={() => setEmailDialogOpen(false)}>
        <DialogTitle>Envoyer la facture par email</DialogTitle>
        <DialogContent>
          <Typography variant='body1'>
            Envoyer la facture {invoice.numeroFacture} à {invoice.clientEmail} ?
          </Typography>
          <Typography variant='body2' color='text.secondary' className='mt-2'>
            La facture sera envoyée au format PDF en pièce jointe.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEmailDialogOpen(false)}>Annuler</Button>
          <Button
            variant='contained'
            onClick={() => {
              setEmailDialogOpen(false)
              console.log('Send email to:', invoice.clientEmail)
            }}
          >
            Envoyer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default InvoiceView
