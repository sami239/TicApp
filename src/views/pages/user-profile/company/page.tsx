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

const CompanyTabContent = () => {
  const t = useT()

  // State for form data
  const [donnéesFormulaire, setDonnéesFormulaire] = useState({
    nom_comm: '',
    activite_comm: '',
    email: '',
    site_web: '',
    id: '',
    origine_march: ''
  })

  const gérerChangementFormulaire = (field: string, value: string) => {
    setDonnéesFormulaire(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserFormulaire = () => {
    setDonnéesFormulaire({
      nom_comm: '',
      activite_comm: '',
      email: '',
      site_web: '',
      id: '',
      origine_march: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Handle form submission logic here
    console.log('Company data submitted:', donnéesFormulaire)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('company.sections.general', "Informations générales de l'entreprise")}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.commercialName', 'Nom commercial')}
                value={donnéesFormulaire.nom_comm}
                placeholder={t('company.placeholders.commercialName', 'Nom de votre entreprise')}
                onChange={e => gérerChangementFormulaire('nom_comm', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.commercialActivity', 'Activité commerciale')}
                value={donnéesFormulaire.activite_comm}
                placeholder={t('company.placeholders.commercialActivity', "Secteur d'activité")}
                onChange={e => gérerChangementFormulaire('activite_comm', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.email', 'Adresse e-mail')}
                value={donnéesFormulaire.email}
                placeholder={t('company.placeholders.email', 'contact@entreprise.com')}
                onChange={e => gérerChangementFormulaire('email', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.website', 'Site web')}
                value={donnéesFormulaire.site_web}
                placeholder={t('company.placeholders.website', 'https://www.entreprise.com')}
                onChange={e => gérerChangementFormulaire('site_web', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.id', 'Identifiant entreprise')}
                value={donnéesFormulaire.id}
                placeholder={t('company.placeholders.id', 'TC2025001')}
                onChange={e => gérerChangementFormulaire('id', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.marketOrigin', 'Origine du marché')}
                value={donnéesFormulaire.origine_march}
                placeholder={t('company.placeholders.marketOrigin', 'Marché local et export')}
                onChange={e => gérerChangementFormulaire('origine_march', e.target.value)}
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

export default CompanyTabContent
