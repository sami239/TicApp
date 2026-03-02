'use client'

import { useState } from 'react'

import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import { useT } from '@/hooks/useTranslations'
import CustomTextField from '@core/components/mui/TextField'

const BankingPage = () => {
  const t = useT()

  // State for form data
  const [donnéesFormulaire, setDonnéesFormulaire] = useState({
    compte_bancaire: '',
    banque: '',
    compte_postale: ''
  })

  const gérerChangementFormulaire = (field: string, value: string) => {
    setDonnéesFormulaire(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserFormulaire = () => {
    setDonnéesFormulaire({
      compte_bancaire: '',
      banque: '',
      compte_postale: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Banking data submitted:', donnéesFormulaire)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('company.sections.banking', 'Informations bancaires')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.bankAccount', 'Compte bancaire (IBAN)')}
                value={donnéesFormulaire.compte_bancaire}
                placeholder={t('company.placeholders.bankAccount', 'TN59 1234 5678 9012 3456 7890 12')}
                onChange={e => gérerChangementFormulaire('compte_bancaire', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.bank', 'Banque')}
                value={donnéesFormulaire.banque}
                placeholder={t('company.placeholders.bank', 'Banque Internationale Arabe de Tunisie')}
                onChange={e => gérerChangementFormulaire('banque', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.postalAccount', 'Compte postal (CCP)')}
                value={donnéesFormulaire.compte_postale}
                placeholder={t('company.placeholders.postalAccount', 'CCP 12345678')}
                onChange={e => gérerChangementFormulaire('compte_postale', e.target.value)}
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

export default BankingPage
