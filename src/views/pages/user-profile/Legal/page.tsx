'use client'

import { useState } from 'react'

import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import { useT } from '@/hooks/useTranslations'
import CustomTextField from '@core/components/mui/TextField'

const LegalPage = () => {
  const t = useT()

  // State for form data
  const [donnéesFormulaire, setDonnéesFormulaire] = useState({
    register_comm: '',
    matr_fisc: '',
    code_tva: '',
    code_douane: '',
    code_cat: '',
    id_depot: '',
    n_etab_sec: ''
  })

  const gérerChangementFormulaire = (field: string, value: string) => {
    setDonnéesFormulaire(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserFormulaire = () => {
    setDonnéesFormulaire({
      register_comm: '',
      matr_fisc: '',
      code_tva: '',
      code_douane: '',
      code_cat: '',
      id_depot: '',
      n_etab_sec: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Legal data submitted:', donnéesFormulaire)
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('company.sections.legal', 'Informations légales et fiscales')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.commercialRegister', 'Registre commercial')}
                value={donnéesFormulaire.register_comm}
                placeholder={t('company.placeholders.commercialRegister', 'RC123456')}
                onChange={e => gérerChangementFormulaire('register_comm', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.fiscalNumber', 'Matricule fiscal')}
                value={donnéesFormulaire.matr_fisc}
                placeholder={t('company.placeholders.fiscalNumber', '0123456789ABC')}
                onChange={e => gérerChangementFormulaire('matr_fisc', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.vatCode', 'Code TVA')}
                value={donnéesFormulaire.code_tva}
                placeholder={t('company.placeholders.vatCode', 'TN123456789')}
                onChange={e => gérerChangementFormulaire('code_tva', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.customsCode', 'Code douane')}
                value={donnéesFormulaire.code_douane}
                placeholder={t('company.placeholders.customsCode', 'TN001234')}
                onChange={e => gérerChangementFormulaire('code_douane', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.categoryCode', 'Code catégorie')}
                value={donnéesFormulaire.code_cat}
                placeholder={t('company.placeholders.categoryCode', 'CAT001')}
                onChange={e => gérerChangementFormulaire('code_cat', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.depositId', 'ID dépôt')}
                value={donnéesFormulaire.id_depot}
                placeholder={t('company.placeholders.depositId', 'DEP789456')}
                onChange={e => gérerChangementFormulaire('id_depot', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('company.fields.secondaryEstablishment', 'N° établissement secondaire')}
                value={donnéesFormulaire.n_etab_sec}
                placeholder={t('company.placeholders.secondaryEstablishment', 'ETAB2025')}
                onChange={e => gérerChangementFormulaire('n_etab_sec', e.target.value)}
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

export default LegalPage
