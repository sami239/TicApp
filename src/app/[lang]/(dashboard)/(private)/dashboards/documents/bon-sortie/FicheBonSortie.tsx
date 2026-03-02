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
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Badge from '@mui/material/Badge'
import LinearProgress from '@mui/material/LinearProgress'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Types
import type { DeliveryNoteType, DeliveryArticleType } from './DeliveryNotesMainPage'

interface DeliveryNoteViewProps {
  deliveryNote: DeliveryNoteType
  onBack: () => void
  onEdit: (deliveryNote: DeliveryNoteType) => void
}

// Mock articles data for the delivery note
const mockDeliveryArticles: DeliveryArticleType[] = [
  {
    id: '1',
    articleId: 'ART001',
    designation: 'Ordinateur portable Dell Latitude 5520',
    reference: 'DELL-LAT-5520',
    quantiteDemandee: 2,
    quantiteLivree: 2,
    quantiteStock: 15,
    uniteMesure: 'pièce',
    emplacement: 'A1-B2-C3',
    numeroLot: 'LOT-2024-001',
    datePeremption: '2026-12-31',
    observations: ''
  },
  {
    id: '2',
    articleId: 'ART002',
    designation: 'Souris optique Logitech MX Master 3',
    reference: 'LOG-MX-M3',
    quantiteDemandee: 2,
    quantiteLivree: 2,
    quantiteStock: 45,
    uniteMesure: 'pièce',
    emplacement: 'B2-C1-A3',
    numeroLot: 'LOT-2024-002',
    observations: ''
  },
  {
    id: '3',
    articleId: 'ART003',
    designation: 'Clavier mécanique Corsair K95 RGB',
    reference: 'COR-K95-RGB',
    quantiteDemandee: 1,
    quantiteLivree: 1,
    quantiteStock: 8,
    uniteMesure: 'pièce',
    emplacement: 'C3-A1-B2',
    numeroLot: 'LOT-2024-003',
    observations: 'Article avec garantie étendue'
  }
]

const DeliveryNoteView = ({ deliveryNote, onBack, onEdit }: DeliveryNoteViewProps) => {
  const t = useT()

  // States
  const [printDialogOpen, setPrintDialogOpen] = useState(false)
  const [trackingDialogOpen, setTrackingDialogOpen] = useState(false)

  // Get status configuration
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

  // Get priority configuration
  const getPriorityConfig = (priorite: DeliveryNoteType['priorite']) => {
    const configs = {
      normale: { color: 'default' as const, label: 'Normale' },
      urgente: { color: 'warning' as const, label: 'Urgente' },
      tres_urgente: { color: 'error' as const, label: 'Très urgente' }
    }

    return configs[priorite]
  }

  const statusConfig = getStatusConfig(deliveryNote.status)
  const priorityConfig = getPriorityConfig(deliveryNote.priorite)

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-TN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  // Get delivery type label
  const getDeliveryTypeLabel = (type: DeliveryNoteType['typelivraison']) => {
    const types = {
      standard: 'Livraison standard',
      express: 'Livraison express',
      retrait_magasin: 'Retrait en magasin'
    }

    return types[type]
  }

  // Calculate completion percentage
  const calculateCompletionRate = () => {
    const totalDemandee = mockDeliveryArticles.reduce((sum, article) => sum + article.quantiteDemandee, 0)
    const totalLivree = mockDeliveryArticles.reduce((sum, article) => sum + article.quantiteLivree, 0)

    return totalDemandee > 0 ? Math.round((totalLivree / totalDemandee) * 100) : 0
  }

  // Handlers
  const handlePrint = () => {
    setPrintDialogOpen(true)
  }

  const handleTracking = () => {
    setTrackingDialogOpen(true)
  }

  const handleDownloadPDF = () => {
    console.log('Download PDF for delivery note:', deliveryNote.id)
  }

  // Delivery tracking steps
  const getDeliverySteps = () => {
    const steps = [
      { label: 'Préparation', completed: true },
      { label: 'Prêt', completed: deliveryNote.status !== 'preparation' },
      { label: 'Expédié', completed: ['expedie', 'livre'].includes(deliveryNote.status) },
      { label: 'Livré', completed: deliveryNote.status === 'livre' }
    ]

    return steps
  }

  const deliverySteps = getDeliverySteps()
  const activeStep = deliverySteps.findIndex(step => !step.completed)

  return (
    <Box>
      {/* Header Actions */}
      <Box className='flex items-center justify-between mbe-6'>
        <Box className='flex items-center gap-4'>
          <Typography variant='h4' className='font-bold'>
            {deliveryNote.numeroBonSortie}
          </Typography>
          <Badge badgeContent={deliveryNote.priorite === 'tres_urgente' ? '!' : null} color='error'>
            <Chip size='medium' label={priorityConfig.label} color={priorityConfig.color} variant='outlined' />
          </Badge>
          <Chip
            size='medium'
            label={statusConfig.label}
            color={statusConfig.color}
            icon={<i className={statusConfig.icon} />}
            variant='filled'
          />
        </Box>
        <Box className='flex gap-2'>
          <Button variant='outlined' startIcon={<i className='tabler-printer' />} onClick={handlePrint}>
            Imprimer
          </Button>
          <Button variant='outlined' startIcon={<i className='tabler-map-pin' />} onClick={handleTracking}>
            Suivre
          </Button>
          <Button variant='outlined' startIcon={<i className='tabler-download' />} onClick={handleDownloadPDF}>
            Télécharger PDF
          </Button>
          <Button variant='contained' startIcon={<i className='tabler-edit' />} onClick={() => onEdit(deliveryNote)}>
            Modifier
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Delivery Note Information */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardHeader
              title='Informations du bon de sortie'
              action={
                <IconButton onClick={() => onEdit(deliveryNote)}>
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
                        Numéro de bon de sortie
                      </Typography>
                      <Typography variant='body1' className='font-bold'>
                        {deliveryNote.numeroBonSortie}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Numéro de commande
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.numeroCommande}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Date de sortie
                      </Typography>
                      <Typography variant='body1'>{formatDate(deliveryNote.dateBonSortie)}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Date de livraison prévue
                      </Typography>
                      <Typography variant='body1'>{formatDate(deliveryNote.dateLivraison)}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box className='space-y-4'>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Type de livraison
                      </Typography>
                      <Typography variant='body1'>{getDeliveryTypeLabel(deliveryNote.typelivraison)}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Transporteur
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.transporteur}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Poids total
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.poidTotal} kg</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Nombre de colis
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.nombreColis}</Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Client Information */}
          <Card className='mt-6'>
            <CardHeader title='Informations client et livraison' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant='subtitle2' className='font-bold mbe-3'>
                    Client
                  </Typography>
                  <Box className='space-y-3'>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Nom du client
                      </Typography>
                      <Typography variant='h6' className='font-bold'>
                        {deliveryNote.clientNom}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Email
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.clientEmail}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Téléphone
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.clientTelephone}</Typography>
                    </Box>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Adresse de facturation
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.clientAdresse}</Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant='subtitle2' className='font-bold mbe-3'>
                    Livraison
                  </Typography>
                  <Box className='space-y-3'>
                    <Box>
                      <Typography variant='body2' color='text.secondary' className='font-medium'>
                        Adresse de livraison
                      </Typography>
                      <Typography variant='body1'>{deliveryNote.adresseLivraison}</Typography>
                    </Box>
                    {deliveryNote.fraisTransport > 0 && (
                      <Box>
                        <Typography variant='body2' color='text.secondary' className='font-medium'>
                          Frais de transport
                        </Typography>
                        <Typography variant='body1' className='font-bold'>
                          {formatCurrency(deliveryNote.fraisTransport)}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Delivery Items */}
          <Card className='mt-6'>
            <CardHeader title='Articles à livrer' subheader={`${calculateCompletionRate()}% des articles préparés`} />
            <CardContent className='p-0'>
              <Box className='p-4'>
                <LinearProgress
                  variant='determinate'
                  value={calculateCompletionRate()}
                  className='h-2 rounded mbe-4'
                  color={calculateCompletionRate() === 100 ? 'success' : 'primary'}
                />
              </Box>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Article</TableCell>
                      <TableCell>Référence</TableCell>
                      <TableCell>Emplacement</TableCell>
                      <TableCell align='center'>Qté demandée</TableCell>
                      <TableCell align='center'>Qté livrée</TableCell>
                      <TableCell align='center'>Stock</TableCell>
                      <TableCell>Lot / Péremption</TableCell>
                      <TableCell>Observations</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockDeliveryArticles.map(article => (
                      <TableRow key={article.id}>
                        <TableCell>
                          <Typography variant='body2' className='font-medium'>
                            {article.designation}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            {article.uniteMesure}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant='body2' className='font-mono'>
                            {article.reference}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip size='small' label={article.emplacement} variant='outlined' />
                        </TableCell>
                        <TableCell align='center'>
                          <Typography variant='body2' className='font-bold'>
                            {article.quantiteDemandee}
                          </Typography>
                        </TableCell>
                        <TableCell align='center'>
                          <Typography
                            variant='body2'
                            className='font-bold'
                            color={
                              article.quantiteLivree === article.quantiteDemandee ? 'success.main' : 'warning.main'
                            }
                          >
                            {article.quantiteLivree}
                          </Typography>
                        </TableCell>
                        <TableCell align='center'>
                          <Typography
                            variant='body2'
                            color={article.quantiteStock < 10 ? 'error.main' : 'text.primary'}
                          >
                            {article.quantiteStock}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant='caption' className='font-mono'>
                              {article.numeroLot}
                            </Typography>
                            {article.datePeremption && (
                              <Typography variant='caption' color='text.secondary' className='block'>
                                Exp: {new Date(article.datePeremption).toLocaleDateString('fr-TN')}
                              </Typography>
                            )}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant='caption' color='text.secondary'>
                            {article.observations || '-'}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Observations */}
          {deliveryNote.observations && (
            <Card className='mt-6'>
              <CardHeader title='Observations' />
              <CardContent>
                <Typography variant='body1'>{deliveryNote.observations}</Typography>
              </CardContent>
            </Card>
          )}
        </Grid>

        {/* Sidebar */}
        <Grid size={{ xs: 12, md: 4 }}>
          {/* Delivery Status */}
          <Card>
            <CardHeader title='Suivi de la livraison' />
            <CardContent>
              <Stepper orientation='vertical' activeStep={activeStep === -1 ? deliverySteps.length : activeStep}>
                {deliverySteps.map((step, index) => (
                  <Step key={step.label} completed={step.completed}>
                    <StepLabel>
                      <Typography variant='body2' className={step.completed ? 'font-bold' : ''}>
                        {step.label}
                      </Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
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
                  onClick={() => console.log('Duplicate delivery note')}
                >
                  Dupliquer
                </Button>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-truck' />}
                  onClick={() => console.log('Update status to shipped')}
                  disabled={deliveryNote.status === 'expedie' || deliveryNote.status === 'livre'}
                  color='primary'
                >
                  Marquer comme expédié
                </Button>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-check' />}
                  onClick={() => console.log('Mark as delivered')}
                  disabled={deliveryNote.status === 'livre' || deliveryNote.status === 'annule'}
                  color='success'
                >
                  Marquer comme livré
                </Button>
                <Button
                  fullWidth
                  variant='outlined'
                  startIcon={<i className='tabler-x' />}
                  onClick={() => console.log('Cancel delivery')}
                  disabled={deliveryNote.status === 'livre' || deliveryNote.status === 'annule'}
                  color='error'
                >
                  Annuler la livraison
                </Button>
              </Box>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className='mt-6'>
            <CardHeader title='Résumé' />
            <CardContent>
              <Box className='space-y-4'>
                <Box className='flex justify-between'>
                  <Typography variant='body2'>Articles différents</Typography>
                  <Typography variant='body2' className='font-medium'>
                    {mockDeliveryArticles.length}
                  </Typography>
                </Box>
                <Box className='flex justify-between'>
                  <Typography variant='body2'>Quantité totale</Typography>
                  <Typography variant='body2' className='font-medium'>
                    {mockDeliveryArticles.reduce((sum, article) => sum + article.quantiteDemandee, 0)}
                  </Typography>
                </Box>
                <Box className='flex justify-between'>
                  <Typography variant='body2'>Poids total</Typography>
                  <Typography variant='body2' className='font-medium'>
                    {deliveryNote.poidTotal} kg
                  </Typography>
                </Box>
                <Box className='flex justify-between'>
                  <Typography variant='body2'>Nombre de colis</Typography>
                  <Typography variant='body2' className='font-medium'>
                    {deliveryNote.nombreColis}
                  </Typography>
                </Box>
                {deliveryNote.fraisTransport > 0 && (
                  <Box className='flex justify-between'>
                    <Typography variant='body2'>Frais de transport</Typography>
                    <Typography variant='body2' className='font-bold'>
                      {formatCurrency(deliveryNote.fraisTransport)}
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Print Dialog */}
      <Dialog open={printDialogOpen} onClose={() => setPrintDialogOpen(false)}>
        <DialogTitle>Imprimer le bon de sortie</DialogTitle>
        <DialogContent>
          <Typography variant='body1'>Voulez-vous imprimer ce bon de sortie ?</Typography>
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

      {/* Tracking Dialog */}
      <Dialog open={trackingDialogOpen} onClose={() => setTrackingDialogOpen(false)} maxWidth='md' fullWidth>
        <DialogTitle>Suivi de la livraison - {deliveryNote.numeroBonSortie}</DialogTitle>
        <DialogContent>
          <Box className='mt-4'>
            <Stepper activeStep={activeStep === -1 ? deliverySteps.length : activeStep} alternativeLabel>
              {deliverySteps.map(step => (
                <Step key={step.label} completed={step.completed}>
                  <StepLabel>{step.label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            <Box className='mt-6 p-4 bg-gray-50 rounded'>
              <Typography variant='h6' className='mbe-2'>
                Informations de livraison
              </Typography>
              <Typography variant='body2' className='mbe-1'>
                <strong>Transporteur:</strong> {deliveryNote.transporteur}
              </Typography>
              <Typography variant='body2' className='mbe-1'>
                <strong>Type:</strong> {getDeliveryTypeLabel(deliveryNote.typelivraison)}
              </Typography>
              <Typography variant='body2'>
                <strong>Adresse de livraison:</strong> {deliveryNote.adresseLivraison}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTrackingDialogOpen(false)}>Fermer</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default DeliveryNoteView
