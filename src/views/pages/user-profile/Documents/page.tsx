'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Divider from '@mui/material/Divider'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

const DocumentsPage = () => {
  const t = useT()

  // State for document numbering
  const [documentData, setDocumentData] = useState({
    // Document prefixes
    cmd_start: 'CMD',
    devis_start: 'DV',
    prep_start: 'PR',
    livraison_start: 'BL',
    facture_start: 'FC',
    avoir_start: 'AV',
    sortie_start: 'BS',
    retour_start: 'BR',
    transfert_start: 'BT',
    client_start: 'CLI',

    // Document starting numbers
    cmd_number: 1,
    devis_number: 1,
    prep_number: 1,
    livraison_number: 1,
    facture_number: 1,
    avoir_number: 1,
    sortie_number: 1,
    retour_number: 1,
    transfert_number: 1,
    client_number: 1,

    // Print labels
    cmd_label: 'Commande',
    devis_label: 'Devis',
    livraison_label: 'Bon de livraison',
    facture_label: 'Facture',
    avoir_label: 'Avoir',
    retour_label: 'Bon de retour',

    // Print options
    print_bl_bs: false,
    print_fc_bl_fc: false,
    numero_ticket_compteur: false,
    max_compteur: 0,
    format_ticket: 1
  })

  const gérerChangementFormulaire = (field: string, value: string | number | boolean) => {
    setDocumentData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // State for fiscal configuration
  const [fiscalData] = useState({
    article_reference: 'ART',
    taxe_transport: 7,
    taxe_fodec: 1,
    taxe_tpe: 6,
    timbre_fiscal: 0.0
  })

  const réinitialiserFormulaire = () => {
    setDocumentData({
      cmd_start: 'CMD',
      devis_start: 'DV',
      prep_start: 'PR',
      livraison_start: 'BL',
      facture_start: 'FC',
      avoir_start: 'AV',
      sortie_start: 'BS',
      retour_start: 'BR',
      transfert_start: 'BT',
      client_start: 'CLI',
      cmd_number: 1,
      devis_number: 1,
      prep_number: 1,
      livraison_number: 1,
      facture_number: 1,
      avoir_number: 1,
      sortie_number: 1,
      retour_number: 1,
      transfert_number: 1,
      client_number: 1,
      cmd_label: 'Commande',
      devis_label: 'Devis',
      livraison_label: 'Bon de livraison',
      facture_label: 'Facture',
      avoir_label: 'Avoir',
      retour_label: 'Bon de retour',
      print_bl_bs: false,
      print_fc_bl_fc: false,
      numero_ticket_compteur: false,
      max_compteur: 0,
      format_ticket: 1
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Documents data submitted:', documentData)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('documents.sections.numbering', 'Début des numérotations de documents')}
              </Typography>
            </Grid>

            {/* Document numbering rows */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.command', 'Commande')}
                value={documentData.cmd_start}
                placeholder='CMD'
                onChange={e => gérerChangementFormulaire('cmd_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.commandNumber', 'Numérotation Commande')}
                value={documentData.cmd_number}
                onChange={e => gérerChangementFormulaire('cmd_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.quote', 'Devis')}
                value={documentData.devis_start}
                placeholder='DV'
                onChange={e => gérerChangementFormulaire('devis_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.quoteNumber', 'Numérotation Devis')}
                value={documentData.devis_number}
                onChange={e => gérerChangementFormulaire('devis_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.preparation', 'Bon de Préparation')}
                value={documentData.prep_start}
                placeholder='PR'
                onChange={e => gérerChangementFormulaire('prep_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.preparationNumber', 'Numérotation Préparation')}
                value={documentData.prep_number}
                onChange={e => gérerChangementFormulaire('prep_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.delivery', 'Bon de livraison')}
                value={documentData.livraison_start}
                placeholder='BL'
                onChange={e => gérerChangementFormulaire('livraison_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.deliveryNumber', 'Numérotation Livraison')}
                value={documentData.livraison_number}
                onChange={e => gérerChangementFormulaire('livraison_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.invoice', 'Facture')}
                value={documentData.facture_start}
                placeholder='FC'
                onChange={e => gérerChangementFormulaire('facture_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.invoiceNumber', 'Numérotation Facture')}
                value={documentData.facture_number}
                onChange={e => gérerChangementFormulaire('facture_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.avoir', 'Avoir')}
                value={documentData.avoir_start}
                placeholder='AV'
                onChange={e => gérerChangementFormulaire('avoir_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.avoirNumber', 'Numérotation Avoir')}
                value={documentData.avoir_number}
                onChange={e => gérerChangementFormulaire('avoir_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.exitSlip', 'Bon de sortie')}
                value={documentData.sortie_start}
                placeholder='BS'
                onChange={e => gérerChangementFormulaire('sortie_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.exitSlipNumber', 'Numérotation Sortie')}
                value={documentData.sortie_number}
                onChange={e => gérerChangementFormulaire('sortie_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.returnSlip', 'Bon de retour')}
                value={documentData.retour_start}
                placeholder='BR'
                onChange={e => gérerChangementFormulaire('retour_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.returnSlipNumber', 'Numérotation Retour')}
                value={documentData.retour_number}
                onChange={e => gérerChangementFormulaire('retour_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.transferSlip', 'Bon de transfert')}
                value={documentData.transfert_start}
                placeholder='BT'
                onChange={e => gérerChangementFormulaire('transfert_start', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.transferSlipNumber', 'Numérotation Transfert')}
                value={documentData.transfert_number}
                onChange={e => gérerChangementFormulaire('transfert_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('documents.fields.client', 'Client')}
                value={documentData.client_start}
                placeholder='CLI'
                onChange={e => gérerChangementFormulaire('client_start', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('documents.fields.clientNumber', 'Numérotation Client')}
                value={documentData.client_number}
                onChange={e => gérerChangementFormulaire('client_number', parseInt(e.target.value) || 1)}
                InputProps={{
                  inputProps: { min: '1' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}></Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('fiscal.fields.articleReference', 'Référence Article')}
                value={fiscalData.article_reference}
                placeholder='ART'
                onChange={e => gérerChangementFormulaire('article_reference', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Divider className='mts-6 mbs-6' />
              <Typography variant='h6' className='mbe-4'>
                {t('printing.sections.settings', "Libellé d'impression")}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('printing.fields.command', 'Commande')}
                value={documentData.cmd_label}
                placeholder='Commande'
                onChange={e => gérerChangementFormulaire('cmd_label', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('printing.fields.quote', 'Devis')}
                value={documentData.devis_label}
                placeholder='Devis'
                onChange={e => gérerChangementFormulaire('devis_label', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('printing.fields.delivery', 'Bon de livraison')}
                value={documentData.livraison_label}
                placeholder='Bon de livraison'
                onChange={e => gérerChangementFormulaire('livraison_label', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('printing.fields.invoice', 'Facture')}
                value={documentData.facture_label}
                placeholder='Facture'
                onChange={e => gérerChangementFormulaire('facture_label', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('printing.fields.avoir', 'Avoir')}
                value={documentData.avoir_label}
                placeholder='Avoir'
                onChange={e => gérerChangementFormulaire('avoir_label', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('printing.fields.returnSlip', 'Bon de retour')}
                value={documentData.retour_label}
                placeholder='Bon de retour'
                onChange={e => gérerChangementFormulaire('retour_label', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Divider className='mts-6 mbs-6' />
              <Typography variant='h6' className='mbe-4'>
                {t('printing.sections.options', "Options d'impression")}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={documentData.print_bl_bs}
                    onChange={e => gérerChangementFormulaire('print_bl_bs', e.target.checked)}
                    name='print_bl_bs'
                  />
                }
                label={t('printing.options.blToBs', 'Imprimer BL ->BS')}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={documentData.print_fc_bl_fc}
                    onChange={e => gérerChangementFormulaire('print_fc_bl_fc', e.target.checked)}
                    name='print_fc_bl_fc'
                  />
                }
                label={t('printing.options.fcToBl', 'Imprimer FC ->BL/FC')}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={documentData.numero_ticket_compteur}
                    onChange={e => gérerChangementFormulaire('numero_ticket_compteur', e.target.checked)}
                    name='numero_ticket_compteur'
                  />
                }
                label={t('printing.options.ticketCounter', 'Numéro ticket avec compteur')}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('printing.fields.maxCounter', 'Le maximum du compteur')}
                value={documentData.max_compteur}
                onChange={e => gérerChangementFormulaire('max_compteur', parseInt(e.target.value) || 0)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label={t('printing.fields.ticketFormat', 'Format Ticket')}
                value={documentData.format_ticket}
                onChange={e => gérerChangementFormulaire('format_ticket', parseInt(e.target.value))}
              >
                <MenuItem value={1}>Format 1</MenuItem>
                <MenuItem value={2}>Format 2</MenuItem>
                <MenuItem value={3}>Format 3</MenuItem>
              </CustomTextField>
            </Grid>

            <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
              <Button variant='contained' type='submit'>
                {t('documents.actions.save', 'Enregistrer les paramètres')}
              </Button>
              <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                {t('documents.actions.reset', 'Réinitialiser')}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default DocumentsPage
