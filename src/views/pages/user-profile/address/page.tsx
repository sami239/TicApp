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

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

const AddressTabContent = () => {
  const t = useT()

  // State for form data
  const [donnéesFormulaire, setDonnéesFormulaire] = useState({
    adresse: '',
    ville: '',
    pays: ''
  })

  // Sample countries options
  const optionsPays = [
    { valeur: 'TN', libellé: 'Tunisie' },
    { valeur: 'FR', libellé: 'France' },
    { valeur: 'MA', libellé: 'Maroc' },
    { valeur: 'DZ', libellé: 'Algérie' },
    { valeur: 'US', libellé: 'États-Unis' },
    { valeur: 'CA', libellé: 'Canada' }
  ]

  const gérerChangementFormulaire = (field: string, value: string) => {
    setDonnéesFormulaire(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserFormulaire = () => {
    setDonnéesFormulaire({
      adresse: '',
      ville: '',
      pays: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Address data submitted:', donnéesFormulaire)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('company.sections.address', "Adresse de l'entreprise")}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.address', 'Adresse complète')}
                value={donnéesFormulaire.adresse}
                placeholder={t('company.placeholders.address', '15 Avenue Habib Bourguiba')}
                onChange={e => gérerChangementFormulaire('adresse', e.target.value)}
                multiline
                rows={3}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.city', 'Ville')}
                value={donnéesFormulaire.ville}
                placeholder={t('company.placeholders.city', 'Tunis')}
                onChange={e => gérerChangementFormulaire('ville', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label={t('company.fields.country', 'Pays')}
                value={donnéesFormulaire.pays}
                onChange={e => gérerChangementFormulaire('pays', e.target.value)}
              >
                {optionsPays.map(option => (
                  <MenuItem key={option.valeur} value={option.valeur}>
                    {option.libellé}
                  </MenuItem>
                ))}
              </CustomTextField>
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

export default AddressTabContent
