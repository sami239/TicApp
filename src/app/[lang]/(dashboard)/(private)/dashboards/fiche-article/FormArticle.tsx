// components/ArticleForm.tsx
'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import InputAdornment from '@mui/material/InputAdornment'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Types
import type { ArticleType } from './page'

// Props
interface ArticleFormProps {
  article?: ArticleType | null
  onSave: () => void
  onCancel: () => void
}

const ArticleForm = ({ article, onSave, onCancel }: ArticleFormProps) => {
  const t = useT()
  const isEditing = !!article

  // Form state
  const [formData, setFormData] = useState({
    codeBarres: '',
    referenceInterne: '',
    designation: '',
    rayon: '',
    famille: '',
    sousFamille: '',
    gamme: '',
    marque: '',
    prixAchat: 0,
    prixVente: 0,
    prixTTC: 0,
    tauxTVA: 20,
    stock: 0,
    stockMin: 0,
    stockMax: 0,
    poidsBrut: 0,
    poidsNet: 0,
    status: 'active' as 'active' | 'inactive',
    horsStock: false,
    compose: false,
    articleSoutenu: false,
    fabrication: false,
    tvaAchat: true,
    tvaVente: true
  })

  // Stepper state
  const [activeStep, setActiveStep] = useState(0)

  // Form validation
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Initialize form data if editing
  useEffect(() => {
    if (article) {
      setFormData({
        codeBarres: article.codeBarres,
        referenceInterne: article.referenceInterne,
        designation: article.designation,
        rayon: article.rayon,
        famille: article.famille,
        sousFamille: article.sousFamille,
        gamme: article.gamme,
        marque: article.marque,
        prixAchat: article.prixAchat,
        prixVente: article.prixVente,
        prixTTC: article.prixTTC,
        tauxTVA: article.tauxTVA,
        stock: article.stock,
        stockMin: article.stockMin,
        stockMax: article.stockMax,
        poidsBrut: article.poidsBrut,
        poidsNet: article.poidsNet,
        status: article.status,
        horsStock: article.horsStock,
        compose: article.compose,
        articleSoutenu: article.articleSoutenu,
        fabrication: article.fabrication,
        tvaAchat: article.tvaAchat,
        tvaVente: article.tvaVente
      })
    }
  }, [article])

  // Calculate PrixTTC when prixVente or tauxTVA changes
  useEffect(() => {
    if (formData.prixVente && formData.tauxTVA) {
      const ttc = formData.prixVente * (1 + formData.tauxTVA / 100)

      setFormData(prev => ({ ...prev, prixTTC: Math.round(ttc * 100) / 100 }))
    }
  }, [formData.prixVente, formData.tauxTVA])

  // Form steps
  const steps = [
    {
      label: t('article.form.steps.basicInfo'),
      icon: 'tabler-info-circle'
    },
    {
      label: t('article.form.steps.classification'),
      icon: 'tabler-category'
    },
    {
      label: t('article.form.steps.pricing'),
      icon: 'tabler-currency-euro'
    },
    {
      label: t('article.form.steps.inventory'),
      icon: 'tabler-package'
    },
    {
      label: t('article.form.steps.options'),
      icon: 'tabler-settings'
    }
  ]

  // Handle form changes
  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))

    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.referenceInterne) {
      newErrors.referenceInterne = t('article.validation.referenceRequired')
    }

    if (!formData.designation) {
      newErrors.designation = t('article.validation.designationRequired')
    }

    if (!formData.codeBarres) {
      newErrors.codeBarres = t('article.validation.codeBarresRequired')
    }

    if (formData.prixVente <= 0) {
      newErrors.prixVente = t('article.validation.prixVenteRequired')
    }

    if (formData.stockMax < formData.stockMin) {
      newErrors.stockMax = t('article.validation.stockMaxInvalid')
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // Handle save
  const handleSave = () => {
    if (validateForm()) {
      // TODO: Implement save logic
      console.log('Saving article:', formData)
      onSave()
    }
  }

  // Handle next step
  const handleNext = () => {
    if (activeStep === 0) {
      // Validate basic info before proceeding
      const basicErrors: Record<string, string> = {}

      if (!formData.referenceInterne) basicErrors.referenceInterne = t('article.validation.referenceRequired')
      if (!formData.designation) basicErrors.designation = t('article.validation.designationRequired')
      if (!formData.codeBarres) basicErrors.codeBarres = t('article.validation.codeBarresRequired')

      setErrors(basicErrors)
      if (Object.keys(basicErrors).length > 0) return
    }

    setActiveStep(prev => Math.min(prev + 1, steps.length - 1))
  }

  // Handle previous step
  const handleBack = () => {
    setActiveStep(prev => Math.max(prev - 1, 0))
  }

  const generateBarcode = () => {
    // Generate 13-digit EAN-13 barcode
    const timestamp = Date.now().toString()

    const random = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')

    const baseCode = (timestamp.slice(-9) + random).slice(0, 12)

    // Calculate checksum digit for EAN-13
    let sum = 0

    for (let i = 0; i < 12; i++) {
      sum += parseInt(baseCode[i]) * (i % 2 === 0 ? 1 : 3)
    }

    const checksum = (10 - (sum % 10)) % 10

    return baseCode + checksum
  }

  // Render step content
  const renderStepContent = () => {
    switch (activeStep) {
      case 0: // Basic Information
        return (
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.codeBarres')}
                value={formData.codeBarres}
                placeholder={t('article.placeholders.codeBarres')}
                onChange={e => handleFormChange('codeBarres', e.target.value)}
                error={!!errors.codeBarres}
                helperText={errors.codeBarres || t('article.helpers.codeBarresAutoGenerated')}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='tabler-barcode' />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position='end'>
                      <Button
                        size='small'
                        variant='outlined'
                        onClick={() => handleFormChange('codeBarres', generateBarcode())}
                        startIcon={<i className='tabler-refresh' />}
                      >
                        {t('article.actions.generate')}
                      </Button>
                    </InputAdornment>
                  )
                }}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.referenceInterne')}
                value={formData.referenceInterne}
                placeholder={t('article.placeholders.referenceInterne')}
                onChange={e => handleFormChange('referenceInterne', e.target.value)}
                error={!!errors.referenceInterne}
                helperText={errors.referenceInterne}
                required
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.designation')}
                value={formData.designation}
                placeholder={t('article.placeholders.designation')}
                onChange={e => handleFormChange('designation', e.target.value)}
                error={!!errors.designation}
                helperText={errors.designation}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.marque')}
                value={formData.marque}
                placeholder={t('article.placeholders.marque')}
                onChange={e => handleFormChange('marque', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary'>
                  {t('article.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      color='success'
                    />
                  }
                  label={
                    <div className='flex items-center gap-2'>
                      <i className={`${formData.status === 'active' ? 'tabler-check' : 'tabler-x'} text-sm`} />
                      {formData.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                    </div>
                  }
                />
              </div>
            </Grid>
          </Grid>
        )

      case 1: // Classification
        return (
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>{t('article.fields.rayon')}</InputLabel>
                <Select
                  value={formData.rayon}
                  label={t('article.fields.rayon')}
                  onChange={e => handleFormChange('rayon', e.target.value)}
                >
                  <MenuItem value='Électronique'>{t('article.options.rayon.electronique')}</MenuItem>
                  <MenuItem value='Vêtements'>{t('article.options.rayon.vetements')}</MenuItem>
                  <MenuItem value='Alimentaire'>{t('article.options.rayon.alimentaire')}</MenuItem>
                  <MenuItem value='Cosmétiques'>{t('article.options.rayon.cosmetiques')}</MenuItem>
                  <MenuItem value='Meubles'>{t('article.options.rayon.meubles')}</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>{t('article.fields.famille')}</InputLabel>
                <Select
                  value={formData.famille}
                  label={t('article.fields.famille')}
                  onChange={e => handleFormChange('famille', e.target.value)}
                  disabled={!formData.rayon}
                >
                  {formData.rayon === 'Électronique' && [
                    <MenuItem key='telephones' value='Téléphones'>
                      {t('article.options.famille.electronique.telephones')}
                    </MenuItem>,
                    <MenuItem key='ordinateurs' value='Ordinateurs'>
                      {t('article.options.famille.electronique.ordinateurs')}
                    </MenuItem>,
                    <MenuItem key='accessoires' value='Accessoires'>
                      {t('article.options.famille.electronique.accessoires')}
                    </MenuItem>
                  ]}
                  {formData.rayon === 'Vêtements' && [
                    <MenuItem key='hauts' value='Hauts'>
                      {t('article.options.famille.vetements.hauts')}
                    </MenuItem>,
                    <MenuItem key='bas' value='Bas'>
                      {t('article.options.famille.vetements.bas')}
                    </MenuItem>,
                    <MenuItem key='chaussures' value='Chaussures'>
                      {t('article.options.famille.vetements.chaussures')}
                    </MenuItem>
                  ]}
                  {formData.rayon === 'Alimentaire' && [
                    <MenuItem key='laitiers' value='Produits Laitiers'>
                      {t('article.options.famille.alimentaire.laitiers')}
                    </MenuItem>,
                    <MenuItem key='viandes' value='Viandes'>
                      {t('article.options.famille.alimentaire.viandes')}
                    </MenuItem>,
                    <MenuItem key='legumes' value='Légumes'>
                      {t('article.options.famille.alimentaire.legumes')}
                    </MenuItem>
                  ]}
                  {formData.rayon === 'Cosmétiques' && [
                    <MenuItem key='soinsVisage' value='Soins Visage'>
                      {t('article.options.famille.cosmetiques.soinsVisage')}
                    </MenuItem>,
                    <MenuItem key='parfums' value='Parfums'>
                      {t('article.options.famille.cosmetiques.parfums')}
                    </MenuItem>,
                    <MenuItem key='maquillage' value='Maquillage'>
                      {t('article.options.famille.cosmetiques.maquillage')}
                    </MenuItem>
                  ]}
                  {formData.rayon === 'Meubles' && [
                    <MenuItem key='mobilierBureau' value='Mobilier Bureau'>
                      {t('article.options.famille.meubles.mobilierBureau')}
                    </MenuItem>,
                    <MenuItem key='salon' value='Salon'>
                      {t('article.options.famille.meubles.salon')}
                    </MenuItem>,
                    <MenuItem key='chambre' value='Chambre'>
                      {t('article.options.famille.meubles.chambre')}
                    </MenuItem>
                  ]}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>{t('article.fields.sousFamille')}</InputLabel>
                <Select
                  value={formData.sousFamille}
                  label={t('article.fields.sousFamille')}
                  onChange={e => handleFormChange('sousFamille', e.target.value)}
                  disabled={!formData.famille}
                >
                  {/* Sous-familles for Téléphones */}
                  {formData.famille === 'Téléphones' && [
                    <MenuItem key='smartphones' value='Smartphones'>
                      {t('article.options.sousFamille.telephones.smartphones')}
                    </MenuItem>,
                    <MenuItem key='fixes' value='Téléphones Fixes'>
                      {t('article.options.sousFamille.telephones.fixes')}
                    </MenuItem>,
                    <MenuItem key='accessoires-tel' value='Accessoires Téléphone'>
                      {t('article.options.sousFamille.telephones.accessoires')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Ordinateurs */}
                  {formData.famille === 'Ordinateurs' && [
                    <MenuItem key='portables' value='Ordinateurs Portables'>
                      {t('article.options.sousFamille.ordinateurs.portables')}
                    </MenuItem>,
                    <MenuItem key='bureautique' value='Ordinateurs Bureau'>
                      {t('article.options.sousFamille.ordinateurs.bureautique')}
                    </MenuItem>,
                    <MenuItem key='tablettes' value='Tablettes'>
                      {t('article.options.sousFamille.ordinateurs.tablettes')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Accessoires */}
                  {formData.famille === 'Accessoires' && [
                    <MenuItem key='cables' value='Câbles'>
                      {t('article.options.sousFamille.accessoires.cables')}
                    </MenuItem>,
                    <MenuItem key='chargeurs' value='Chargeurs'>
                      {t('article.options.sousFamille.accessoires.chargeurs')}
                    </MenuItem>,
                    <MenuItem key='etuis' value='Étuis'>
                      {t('article.options.sousFamille.accessoires.etuis')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Hauts */}
                  {formData.famille === 'Hauts' && [
                    <MenuItem key='tshirts' value='T-shirts'>
                      {t('article.options.sousFamille.hauts.tshirts')}
                    </MenuItem>,
                    <MenuItem key='chemises' value='Chemises'>
                      {t('article.options.sousFamille.hauts.chemises')}
                    </MenuItem>,
                    <MenuItem key='pulls' value='Pulls'>
                      {t('article.options.sousFamille.hauts.pulls')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Bas */}
                  {formData.famille === 'Bas' && [
                    <MenuItem key='jeans' value='Jeans'>
                      {t('article.options.sousFamille.bas.jeans')}
                    </MenuItem>,
                    <MenuItem key='pantalons' value='Pantalons'>
                      {t('article.options.sousFamille.bas.pantalons')}
                    </MenuItem>,
                    <MenuItem key='shorts' value='Shorts'>
                      {t('article.options.sousFamille.bas.shorts')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Chaussures */}
                  {formData.famille === 'Chaussures' && [
                    <MenuItem key='baskets' value='Baskets'>
                      {t('article.options.sousFamille.chaussures.baskets')}
                    </MenuItem>,
                    <MenuItem key='chaussures-ville' value='Chaussures de Ville'>
                      {t('article.options.sousFamille.chaussures.ville')}
                    </MenuItem>,
                    <MenuItem key='sandales' value='Sandales'>
                      {t('article.options.sousFamille.chaussures.sandales')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Produits Laitiers */}
                  {formData.famille === 'Produits Laitiers' && [
                    <MenuItem key='yaourts' value='Yaourts'>
                      {t('article.options.sousFamille.laitiers.yaourts')}
                    </MenuItem>,
                    <MenuItem key='fromages' value='Fromages'>
                      {t('article.options.sousFamille.laitiers.fromages')}
                    </MenuItem>,
                    <MenuItem key='lait' value='Lait'>
                      {t('article.options.sousFamille.laitiers.lait')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Viandes */}
                  {formData.famille === 'Viandes' && [
                    <MenuItem key='boeuf' value='Bœuf'>
                      {t('article.options.sousFamille.viandes.boeuf')}
                    </MenuItem>,
                    <MenuItem key='porc' value='Porc'>
                      {t('article.options.sousFamille.viandes.porc')}
                    </MenuItem>,
                    <MenuItem key='volaille' value='Volaille'>
                      {t('article.options.sousFamille.viandes.volaille')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Légumes */}
                  {formData.famille === 'Légumes' && [
                    <MenuItem key='legumes-frais' value='Légumes Frais'>
                      {t('article.options.sousFamille.legumes.frais')}
                    </MenuItem>,
                    <MenuItem key='legumes-surgelez' value='Légumes Surgelés'>
                      {t('article.options.sousFamille.legumes.surgeles')}
                    </MenuItem>,
                    <MenuItem key='conserves' value='Conserves'>
                      {t('article.options.sousFamille.legumes.conserves')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Soins Visage */}
                  {formData.famille === 'Soins Visage' && [
                    <MenuItem key='cremes' value='Crèmes'>
                      {t('article.options.sousFamille.soinsVisage.cremes')}
                    </MenuItem>,
                    <MenuItem key='serums' value='Sérums'>
                      {t('article.options.sousFamille.soinsVisage.serums')}
                    </MenuItem>,
                    <MenuItem key='nettoyants' value='Nettoyants'>
                      {t('article.options.sousFamille.soinsVisage.nettoyants')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Parfums */}
                  {formData.famille === 'Parfums' && [
                    <MenuItem key='parfums-femme' value='Parfums Femme'>
                      {t('article.options.sousFamille.parfums.femme')}
                    </MenuItem>,
                    <MenuItem key='parfums-homme' value='Parfums Homme'>
                      {t('article.options.sousFamille.parfums.homme')}
                    </MenuItem>,
                    <MenuItem key='parfums-mixte' value='Parfums Mixte'>
                      {t('article.options.sousFamille.parfums.mixte')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Maquillage */}
                  {formData.famille === 'Maquillage' && [
                    <MenuItem key='fond-teint' value='Fond de Teint'>
                      {t('article.options.sousFamille.maquillage.fondTeint')}
                    </MenuItem>,
                    <MenuItem key='rouge-levres' value='Rouge à Lèvres'>
                      {t('article.options.sousFamille.maquillage.rougeLevres')}
                    </MenuItem>,
                    <MenuItem key='mascara' value='Mascara'>
                      {t('article.options.sousFamille.maquillage.mascara')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Mobilier Bureau */}
                  {formData.famille === 'Mobilier Bureau' && [
                    <MenuItem key='chaises' value='Chaises'>
                      {t('article.options.sousFamille.mobilierBureau.chaises')}
                    </MenuItem>,
                    <MenuItem key='bureaux' value='Bureaux'>
                      {t('article.options.sousFamille.mobilierBureau.bureaux')}
                    </MenuItem>,
                    <MenuItem key='armoires' value='Armoires'>
                      {t('article.options.sousFamille.mobilierBureau.armoires')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Salon */}
                  {formData.famille === 'Salon' && [
                    <MenuItem key='canapes' value='Canapés'>
                      {t('article.options.sousFamille.salon.canapes')}
                    </MenuItem>,
                    <MenuItem key='fauteuils' value='Fauteuils'>
                      {t('article.options.sousFamille.salon.fauteuils')}
                    </MenuItem>,
                    <MenuItem key='tables-basses' value='Tables Basses'>
                      {t('article.options.sousFamille.salon.tablesBasses')}
                    </MenuItem>
                  ]}

                  {/* Sous-familles for Chambre */}
                  {formData.famille === 'Chambre' && [
                    <MenuItem key='lits' value='Lits'>
                      {t('article.options.sousFamille.chambre.lits')}
                    </MenuItem>,
                    <MenuItem key='commodes' value='Commodes'>
                      {t('article.options.sousFamille.chambre.commodes')}
                    </MenuItem>,
                    <MenuItem key='tables-chevet' value='Tables de Chevet'>
                      {t('article.options.sousFamille.chambre.tablesChevet')}
                    </MenuItem>
                  ]}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth>
                <InputLabel>{t('article.fields.gamme')}</InputLabel>
                <Select
                  value={formData.gamme}
                  label={t('article.fields.gamme')}
                  onChange={e => handleFormChange('gamme', e.target.value)}
                >
                  <MenuItem value='Économique'>{t('article.options.gamme.economique')}</MenuItem>
                  <MenuItem value='Standard'>{t('article.options.gamme.standard')}</MenuItem>
                  <MenuItem value='Premium'>{t('article.options.gamme.premium')}</MenuItem>
                  <MenuItem value='Luxe'>{t('article.options.gamme.luxe')}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        )

      case 2: // Pricing
        return (
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.prixAchat', 'prixAchat')}
                type='number'
                value={formData.prixAchat}
                onChange={e => handleFormChange('prixAchat', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'></InputAdornment>
                }}
                inputProps={{ step: '0.01', min: '0' }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.prixVente')}
                type='number'
                value={formData.prixVente}
                onChange={e => handleFormChange('prixVente', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'></InputAdornment>
                }}
                inputProps={{ step: '0.01', min: '0' }}
                error={!!errors.prixVente}
                helperText={errors.prixVente}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.tauxTVA')}
                type='number'
                value={formData.tauxTVA}
                onChange={e => handleFormChange('tauxTVA', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>%</InputAdornment>
                }}
                inputProps={{ step: '0.1', min: '0', max: '100' }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.prixTTC')}
                type='number'
                value={formData.prixTTC}
                InputProps={{
                  endAdornment: <InputAdornment position='end'></InputAdornment>,
                  readOnly: true
                }}
                helperText={t('article.helpers.prixTTCCalculated')}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex gap-4'>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.tvaAchat}
                      onChange={e => handleFormChange('tvaAchat', e.target.checked)}
                      color='primary'
                    />
                  }
                  label={t('article.fields.tvaAchat')}
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.tvaVente}
                      onChange={e => handleFormChange('tvaVente', e.target.checked)}
                      color='primary'
                    />
                  }
                  label={t('article.fields.tvaVente')}
                />
              </div>
            </Grid>
          </Grid>
        )

      case 3: // Inventory
        return (
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.stock')}
                type='number'
                value={formData.stock}
                onChange={e => handleFormChange('stock', parseInt(e.target.value) || 0)}
                inputProps={{ min: '0' }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.stockMin')}
                type='number'
                value={formData.stockMin}
                onChange={e => handleFormChange('stockMin', parseInt(e.target.value) || 0)}
                inputProps={{ min: '0' }}
                helperText={t('article.helpers.stockMin')}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.stockMax')}
                type='number'
                value={formData.stockMax}
                onChange={e => handleFormChange('stockMax', parseInt(e.target.value) || 0)}
                inputProps={{ min: '0' }}
                error={!!errors.stockMax}
                helperText={errors.stockMax || t('article.helpers.stockMax')}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.poidsBrut')}
                type='number'
                value={formData.poidsBrut}
                onChange={e => handleFormChange('poidsBrut', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>kg</InputAdornment>
                }}
                inputProps={{ step: '0.001', min: '0' }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('article.fields.poidsNet')}
                type='number'
                value={formData.poidsNet}
                onChange={e => handleFormChange('poidsNet', parseFloat(e.target.value) || 0)}
                InputProps={{
                  endAdornment: <InputAdornment position='end'>kg</InputAdornment>
                }}
                inputProps={{ step: '0.001', min: '0' }}
              />
            </Grid>
          </Grid>
        )

      case 4: // Options
        return (
          <Grid container spacing={4}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('article.form.sections.articleOptions')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.horsStock}
                    onChange={e => handleFormChange('horsStock', e.target.checked)}
                    color='warning'
                  />
                }
                label={
                  <div>
                    <Typography variant='body2'>{t('article.fields.horsStock')}</Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {t('article.helpers.horsStock')}
                    </Typography>
                  </div>
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.compose}
                    onChange={e => handleFormChange('compose', e.target.checked)}
                    color='info'
                  />
                }
                label={
                  <div>
                    <Typography variant='body2'>{t('article.fields.compose')}</Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {t('article.helpers.compose')}
                    </Typography>
                  </div>
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.articleSoutenu}
                    onChange={e => handleFormChange('articleSoutenu', e.target.checked)}
                    color='success'
                  />
                }
                label={
                  <div>
                    <Typography variant='body2'>{t('article.fields.articleSoutenu')}</Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {t('article.helpers.articleSoutenu')}
                    </Typography>
                  </div>
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.fabrication}
                    onChange={e => handleFormChange('fabrication', e.target.checked)}
                    color='primary'
                  />
                }
                label={
                  <div>
                    <Typography variant='body2'>{t('article.fields.fabrication')}</Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {t('article.helpers.fabrication')}
                    </Typography>
                  </div>
                }
              />
            </Grid>

            {/* Summary */}
            <Grid size={{ xs: 12 }}>
              <Card variant='outlined' className='mts-4'>
                <CardHeader title={t('article.form.summary.title')} />
                <CardContent>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant='body2' color='text.secondary'>
                        {t('article.fields.designation')}:
                      </Typography>
                      <Typography variant='body1' className='font-medium'>
                        {formData.designation || t('common.labels.notSpecified')}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant='body2' color='text.secondary'>
                        {t('article.fields.prixVente')}:
                      </Typography>
                      <Typography variant='body1' className='font-medium'>
                        {formData.prixVente.toFixed(2)} (TTC: {formData.prixTTC.toFixed(2)} €)
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant='body2' color='text.secondary'>
                        {t('article.fields.classification')}:
                      </Typography>
                      <Typography variant='body1'>
                        {[formData.rayon, formData.famille, formData.sousFamille].filter(Boolean).join(' → ') ||
                          t('common.labels.notSpecified')}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography variant='body2' color='text.secondary'>
                        {t('article.fields.options')}:
                      </Typography>
                      <Box className='flex gap-1 mts-1'>
                        {formData.horsStock && (
                          <Chip size='small' label={t('article.badges.horsStock')} color='warning' />
                        )}
                        {formData.compose && <Chip size='small' label={t('article.badges.compose')} color='info' />}
                        {formData.articleSoutenu && (
                          <Chip size='small' label={t('article.badges.soutenu')} color='success' />
                        )}
                        {formData.fabrication && (
                          <Chip size='small' label={t('article.badges.fabrication')} color='primary' />
                        )}
                        {!formData.horsStock &&
                          !formData.compose &&
                          !formData.articleSoutenu &&
                          !formData.fabrication && (
                            <Typography variant='caption' color='text.secondary'>
                              {t('common.labels.none')}
                            </Typography>
                          )}
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )

      default:
        return null
    }
  }

  return (
    <Card>
      <CardHeader
        title={
          <div className='flex items-center gap-2'>
            <i className={`${isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            {isEditing ? t('article.form.editTitle') : t('article.form.createTitle')}
          </div>
        }
        subheader={
          isEditing ? `${t('article.form.editSubtitle')} ${article?.designation}` : t('article.form.createSubtitle')
        }
      />

      <CardContent>
        {/* Stepper */}
        <Stepper activeStep={activeStep} className='mbe-6'>
          {steps.map((step, index) => (
            <Step key={index}>
              <StepLabel
                StepIconComponent={({ active, completed }) => (
                  <Box
                    className={`flex items-center justify-center w-8 h-8 rounded-full ${
                      active || completed ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    <i className={`${step.icon} text-sm`} />
                  </Box>
                )}
              >
                {step.label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Step Content */}
        {renderStepContent()}

        {/* Navigation Buttons */}
        <Box className='flex justify-between mts-6'>
          <Box>
            <Button variant='outlined' startIcon={<i className='tabler-x' />} onClick={onCancel}>
              {t('common.actions.cancel')}
            </Button>
          </Box>

          <Box className='flex gap-2'>
            {activeStep > 0 && (
              <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={handleBack}>
                {t('common.actions.previous')}
              </Button>
            )}

            {activeStep < steps.length - 1 ? (
              <Button variant='contained' endIcon={<i className='tabler-arrow-right' />} onClick={handleNext}>
                {t('common.actions.next')}
              </Button>
            ) : (
              <Button
                variant='contained'
                startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
                onClick={handleSave}
              >
                {isEditing ? t('common.actions.update') : t('common.actions.create')}
              </Button>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default ArticleForm
