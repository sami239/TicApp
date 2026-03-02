'use client'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Avatar from '@mui/material/Avatar'

// Types
import type { ExpenseType } from '../../app/[lang]/(dashboard)/(private)/dashboards/deponse/page'

interface ExpenseCardProps {
  expense: ExpenseType
  onEdit: () => void
  onBack: () => void
  t: (key: string, params?: Record<string, any>) => string
}

const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, onEdit, onBack, t }) => {
  // Status color mapping
  const getStatusColor = (status: string) => {
    return status === 'active' ? 'success' : 'error'
  }

  // Payment type color mapping
  const getPaymentColor = (type: string) => {
    switch (type) {
      case 'ESPECE':
        return 'success'
      case 'CARTE':
        return 'info'
      case 'CHEQUE':
        return 'warning'
      case 'VIREMENT':
        return 'primary'
      default:
        return 'default'
    }
  }

  // Translation keys
  const translations = {
    'expense.card.title': 'Détail de la Dépense',
    'expense.card.general': 'Informations Générales',
    'expense.card.payment': 'Informations de Règlement',
    'expense.card.summary': 'Résumé Financier',
    'expense.card.metadata': 'Metadata',
    'expense.fields.type': 'Type',
    'expense.fields.date': 'Date',
    'expense.fields.justification': 'Justification',
    'expense.fields.observation': 'Observation',
    'expense.fields.status': 'Statut',
    'expense.fields.avecJustification': 'Avec justification',
    'expense.fields.montantHT': 'Montant HT',
    'expense.fields.montantTAX': 'Montant TAX',
    'expense.fields.montantTTC': 'Montant TTC',
    'expense.fields.reglement.type': 'Type de règlement',
    'expense.fields.reglement.date': 'Date de règlement',
    'expense.fields.reglement.montant': 'Montant réglé',
    'expense.fields.reglement.caisse': 'Caisse',
    'expense.fields.reglement.observation': 'Observation',
    'expense.reglement.espece': 'Espèces',
    'expense.reglement.carte': 'Carte bancaire',
    'expense.reglement.cheque': 'Chèque',
    'expense.reglement.virement': 'Virement',
    'expense.labels.yes': 'Oui',
    'expense.labels.no': 'Non',
    'expense.labels.createdAt': 'Date de création',
    'expense.labels.updatedAt': 'Dernière modification',
    'expense.labels.id': 'ID Dépense'
  }

  const translate = (key: string, params?: Record<string, any>) => {
    let translation = translations[key] || t(key) || key

    if (params) {
      Object.keys(params).forEach(param => {
        translation = translation.replace(`{${param}}`, params[param])
      })
    }

    return translation
  }

  return (
    <Box>
      {/* Header with Actions */}
      <Card className='mbe-6'>
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: 'primary.main', color: 'common.white', width: 56, height: 56 }}>
              <i className='tabler-receipt text-2xl' />
            </Avatar>
          }
          title={
            <Box>
              <Typography variant='h4' sx={{ color: 'text.primary', fontWeight: 600, mb: 0.5 }}>
                {expense.type}
              </Typography>
              <Typography variant='body1' sx={{ color: 'text.secondary' }}>
                {new Date(expense.date).toLocaleDateString('fr-FR')} • {expense.montantTTC.toLocaleString()}€
              </Typography>
            </Box>
          }
          action={
            <Box className='flex gap-3'>
              <Button
                variant='contained'
                color='primary'
                size='large'
                startIcon={<i className='tabler-edit' />}
                onClick={onEdit}
              >
                {t('common.actions.edit')}
              </Button>
              <Button
                variant='outlined'
                color='secondary'
                size='large'
                startIcon={<i className='tabler-arrow-left' />}
                onClick={onBack}
              >
                {t('common.actions.back')}
              </Button>
            </Box>
          }
          sx={{ pb: 3 }}
        />
      </Card>

      <Grid container spacing={6}>
        {/* General Information */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card className='h-full'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {translate('expense.card.general')}
                </Typography>
              }
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.type')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {expense.type}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.date')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(expense.date).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.justification')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {expense.justification}
                    </Typography>
                  </Box>
                </Grid>

                {expense.observation && (
                  <Grid size={{ xs: 12 }}>
                    <Box>
                      <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                        {translate('expense.fields.observation')}
                      </Typography>
                      <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 400, fontStyle: 'italic' }}>
                        {expense.observation}
                      </Typography>
                    </Box>
                  </Grid>
                )}

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.status')}
                    </Typography>
                    <Chip
                      size='medium'
                      label={expense.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                      color={getStatusColor(expense.status)}
                      variant='tonal'
                    />
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.avecJustification')}
                    </Typography>
                    <Chip
                      size='medium'
                      label={
                        expense.avecJustification ? translate('expense.labels.yes') : translate('expense.labels.no')
                      }
                      color={expense.avecJustification ? 'success' : 'default'}
                      variant='tonal'
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Financial Summary */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card className='h-full'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {translate('expense.card.summary')}
                </Typography>
              }
            />
            <CardContent sx={{ p: 4 }}>
              <Box className='flex flex-col gap-4'>
                {/* Total Amount */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'primary.lighter',
                    border: 1,
                    borderColor: 'primary.light'
                  }}
                >
                  <Typography variant='h3' sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
                    {expense.montantTTC.toLocaleString()}€
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500, mb: 1 }}>
                    {translate('expense.fields.montantTTC')}
                  </Typography>
                  <Chip size='small' label='Montant total' color='primary' />
                </Box>

                {/* HT Amount */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'success.lighter',
                    border: 1,
                    borderColor: 'success.light'
                  }}
                >
                  <Typography variant='h5' sx={{ fontWeight: 600, color: 'success.main', mb: 1 }}>
                    {expense.montantHT.toLocaleString()}€
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {translate('expense.fields.montantHT')}
                  </Typography>
                </Box>

                {/* TAX Amount */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'warning.lighter',
                    border: 1,
                    borderColor: 'warning.light'
                  }}
                >
                  <Typography variant='h5' sx={{ fontWeight: 600, color: 'warning.main', mb: 1 }}>
                    {expense.montantTAX.toLocaleString()}€
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    {translate('expense.fields.montantTAX')}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Payment Information */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {translate('expense.card.payment')}
                </Typography>
              }
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.reglement.type')}
                    </Typography>
                    <Chip
                      size='medium'
                      label={translate(`expense.reglement.${expense.reglement.type.toLowerCase()}`)}
                      color={getPaymentColor(expense.reglement.type)}
                      variant='tonal'
                    />
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.reglement.date')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(expense.reglement.date).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.reglement.montant')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'success.main', fontWeight: 600 }}>
                      {expense.reglement.montant.toLocaleString()}€
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.fields.reglement.caisse')}
                    </Typography>
                    <Chip
                      size='small'
                      label={
                        expense.reglement.caisse ? translate('expense.labels.yes') : translate('expense.labels.no')
                      }
                      color={expense.reglement.caisse ? 'success' : 'default'}
                      variant='tonal'
                    />
                  </Box>
                </Grid>

                {expense.reglement.observationReg && (
                  <Grid size={{ xs: 12 }}>
                    <Divider sx={{ my: 2, borderColor: 'divider' }} />
                    <Box>
                      <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                        {translate('expense.fields.reglement.observation')}
                      </Typography>
                      <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 400, fontStyle: 'italic' }}>
                        {expense.reglement.observationReg}
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Calculations */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Calculs Rapides
                </Typography>
              }
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 3,
                      borderRadius: 3,
                      bgcolor: 'info.lighter',
                      border: 1,
                      borderColor: 'info.light'
                    }}
                  >
                    <Typography variant='h5' sx={{ fontWeight: 600, color: 'info.main', mb: 1 }}>
                      {expense.montantTAX > 0 ? ((expense.montantTAX / expense.montantHT) * 100).toFixed(1) : 0}%
                    </Typography>
                    <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      Taux de TVA
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Différence de règlement
                    </Typography>
                    <Typography
                      variant='h6'
                      sx={{
                        color: expense.reglement.montant === expense.montantTTC ? 'success.main' : 'warning.main',
                        fontWeight: 600
                      }}
                    >
                      {expense.reglement.montant === expense.montantTTC
                        ? 'Règlement complet'
                        : `${(expense.montantTTC - expense.reglement.montant).toLocaleString()}€`}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Statut du règlement
                    </Typography>
                    <Chip
                      label={expense.reglement.montant >= expense.montantTTC ? 'Réglé' : 'Partiel'}
                      color={expense.reglement.montant >= expense.montantTTC ? 'success' : 'warning'}
                      variant='tonal'
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Metadata */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {translate('expense.card.metadata')}
                </Typography>
              }
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.labels.createdAt')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(expense.createdAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.labels.updatedAt')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(expense.updatedAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {translate('expense.labels.id')}
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 500, fontSize: '0.9rem' }}
                    >
                      {expense.id}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ExpenseCard
