'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

const FiscalPage = () => {
  const t = useT()

  // State for fiscal configuration
  const [fiscalData, setFiscalData] = useState({
    article_reference: 'ART',
    taxe_transport: 7,
    taxe_fodec: 1,
    taxe_tpe: 6,
    timbre_fiscal: 0.0
  })

  const gérerChangementFormulaire = (field: string, value: string | number) => {
    setFiscalData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserFormulaire = () => {
    setFiscalData({
      article_reference: 'ART',
      taxe_transport: 7,
      taxe_fodec: 1,
      taxe_tpe: 6,
      timbre_fiscal: 0.0
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Fiscal data submitted:', fiscalData)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('fiscal.sections.article', 'Préfixe Article')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('fiscal.fields.articleReference', 'Référence Article')}
                value={fiscalData.article_reference}
                placeholder='ART'
                onChange={e => gérerChangementFormulaire('article_reference', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4 mts-6'>
                {t('fiscal.sections.taxes', 'Taxe Fixe')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('fiscal.fields.transportTax', 'Taxe de transport %')}
                value={fiscalData.taxe_transport}
                onChange={e => gérerChangementFormulaire('taxe_transport', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('fiscal.fields.fodecTax', 'Taxe FODEC %')}
                value={fiscalData.taxe_fodec}
                onChange={e => gérerChangementFormulaire('taxe_fodec', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('fiscal.fields.tpeTax', 'Taxe TPE %')}
                value={fiscalData.taxe_tpe}
                onChange={e => gérerChangementFormulaire('taxe_tpe', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='number'
                label={t('fiscal.fields.fiscalStamp', 'Timbre Fiscal')}
                value={fiscalData.timbre_fiscal}
                onChange={e => gérerChangementFormulaire('timbre_fiscal', parseFloat(e.target.value) || 0)}
                InputProps={{
                  inputProps: { step: '0.001', min: '0' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
              <Button variant='contained' type='submit'>
                {t('fiscal.actions.save', 'Enregistrer la configuration fiscale')}
              </Button>
              <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                {t('fiscal.actions.reset', 'Réinitialiser')}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default FiscalPage
