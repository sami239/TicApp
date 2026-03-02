'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

const ContactTabContent = () => {
  const t = useT()

  // State for form data
  const [donnéesFormulaire, setDonnéesFormulaire] = useState({
    telephone: '',
    gsm: '',
    fax: '',
    resp_finan: ''
  })

  const gérerChangementFormulaire = (field: string, value: string) => {
    setDonnéesFormulaire(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserFormulaire = () => {
    setDonnéesFormulaire({
      telephone: '',
      gsm: '',
      fax: '',
      resp_finan: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact data submitted:', donnéesFormulaire)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('company.sections.contact', 'Coordonnées de contact')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.phone', 'Téléphone fixe')}
                value={donnéesFormulaire.telephone}
                placeholder={t('company.placeholders.phone', '+216 71 123 456')}
                onChange={e => gérerChangementFormulaire('telephone', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.gsm', 'Téléphone mobile')}
                value={donnéesFormulaire.gsm}
                placeholder={t('company.placeholders.gsm', '+216 98 765 432')}
                onChange={e => gérerChangementFormulaire('gsm', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.fax', 'Fax')}
                value={donnéesFormulaire.fax}
                placeholder={t('company.placeholders.fax', '+216 71 123 457')}
                onChange={e => gérerChangementFormulaire('fax', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.financialResponsible', 'Responsable financier')}
                value={donnéesFormulaire.resp_finan}
                placeholder={t('company.placeholders.financialResponsible', 'Ahmed Ben Salem')}
                onChange={e => gérerChangementFormulaire('resp_finan', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
              <Button variant='contained' type='submit'>
                {t('company.actions.save', 'Enregistrer les informations')}
              </Button>
              <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                {t('company.actions.reset', 'Réinitialiser')}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default ContactTabContent
