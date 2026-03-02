'use client'

// React Imports
import React, { useState, useEffect } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import MenuItem from '@mui/material/MenuItem'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import InputAdornment from '@mui/material/InputAdornment'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Types
import type { ExpenseType } from '../../app/[lang]/(dashboard)/(private)/dashboards/deponse/page'

interface ExpenseFormProps {
  expense?: ExpenseType | null
  isEditing: boolean
  onSave: (expenseData: Partial<ExpenseType>) => void
  onCancel: () => void
  t: (key: string, params?: Record<string, any>) => string
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ expense, isEditing, onSave, onCancel, t }) => {
  const [activeTab, setActiveTab] = useState(0)

  const [expenseTypes, setExpenseTypes] = useState([
    'Carburant',
    'Fournitures Bureau',
    'Repas Client',
    'Maintenance',
    'Transport',
    'Formation',
    'Communication',
    'Hébergement'
  ])

  const [newTypeDialog, setNewTypeDialog] = useState(false)
  const [newTypeName, setNewTypeName] = useState('')

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0]
  }

  const [formData, setFormData] = useState<Partial<ExpenseType>>({
    type: '',
    date: getTodayDate(), // Always default to today
    justification: '',
    observation: '',
    montantHT: 0,
    montantTAX: 0,
    montantTTC: 0,
    avecJustification: false,
    reglement: {
      type: 'ESPECE',
      caisse: false,
      date: getTodayDate(), // Always default to today
      montant: 0,
      observationReg: '',
      details: []
    },
    status: 'active'
  })

  // Initialize form data
  useEffect(() => {
    if (expense && isEditing) {
      setFormData(expense)
    } else {
      // Reset to defaults with today's date when creating new
      setFormData(prev => ({
        ...prev,
        date: getTodayDate(),
        reglement: {
          ...prev.reglement!,
          date: getTodayDate()
        }
      }))
    }
  }, [expense, isEditing])

  // Calculate TTC when HT or TAX changes
  useEffect(() => {
    const ht = formData.montantHT || 0
    const tax = formData.montantTAX || 0
    const ttc = ht + tax

    if (formData.montantTTC !== ttc) {
      setFormData(prev => ({
        ...prev,
        montantTTC: ttc,
        reglement: {
          ...prev.reglement!,
          montant: ttc
        }
      }))
    }
  }, [formData.montantHT, formData.montantTAX])

  const handleInputChange = (field: string, value: any) => {
    if (field.startsWith('reglement.')) {
      const reglementField = field.replace('reglement.', '')

      setFormData(prev => ({
        ...prev,
        reglement: {
          ...prev.reglement!,
          [reglementField]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue)
  }

  const handleAddNewType = () => {
    setNewTypeDialog(true)
  }

  const handleSaveNewType = () => {
    if (newTypeName.trim() && !expenseTypes.includes(newTypeName.trim())) {
      const updatedTypes = [...expenseTypes, newTypeName.trim()]

      setExpenseTypes(updatedTypes)
      setFormData(prev => ({ ...prev, type: newTypeName.trim() }))
      setNewTypeName('')
      setNewTypeDialog(false)
    }
  }

  const handleCancelNewType = () => {
    setNewTypeName('')
    setNewTypeDialog(false)
  }

  // Translation keys
  const translations = {
    'expense.form.edit.title': `Modifier la dépense`,
    'expense.form.create.title': 'Nouvelle Dépense',
    'expense.form.edit.subtitle': 'Modifiez les informations de la dépense',
    'expense.form.create.subtitle': 'Créez une nouvelle dépense',
    'expense.form.tabs.general': 'Informations Générales',
    'expense.form.tabs.payment': 'Règlement',
    'expense.form.tabs.details': 'Détails',
    'expense.fields.type': 'Type',
    'expense.fields.date': 'Date',
    'expense.fields.justification': 'Justification',
    'expense.fields.observation': 'Observation',
    'expense.fields.montantHT': 'Montant HT',
    'expense.fields.montantTAX': 'Montant TAX',
    'expense.fields.montantTTC': 'Montant TTC',
    'expense.fields.avecJustification': 'Avec justification',
    'expense.fields.reglement.type': 'Type de règlement',
    'expense.fields.reglement.caisse': 'Caisse',
    'expense.fields.reglement.date': 'Date de règlement',
    'expense.fields.reglement.montant': 'Montant',
    'expense.fields.reglement.observation': 'Observation règlement',
    'expense.placeholders.type': 'Sélectionnez le type de dépense',
    'expense.placeholders.justification': 'Motif de la dépense',
    'expense.placeholders.observation': 'Notes complémentaires...',
    'expense.reglement.espece': 'Espèces',
    'expense.reglement.carte': 'Carte bancaire',
    'expense.reglement.cheque': 'Chèque',
    'expense.reglement.virement': 'Virement',
    'expense.actions.addType': 'Ajouter un nouveau type',
    'expense.dialog.addType.title': 'Ajouter un nouveau type de dépense',
    'expense.dialog.addType.label': 'Nom du type de dépense',
    'expense.dialog.addType.placeholder': 'Ex: Assurance, Publicité, Juridique...',
    'expense.dialog.addType.error.duplicate': 'Ce type de dépense existe déjà'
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
    <>
      {/* Form Header */}
      <Card>
        <CardHeader
          title={
            <Typography variant='h5'>
              {isEditing ? translate('expense.form.edit.title') : translate('expense.form.create.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2'>
              {isEditing ? translate('expense.form.edit.subtitle') : translate('expense.form.create.subtitle')}
            </Typography>
          }
          action={
            <div className='flex gap-4'>
              <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={onCancel}>
                {t('common.actions.back')}
              </Button>
            </div>
          }
        />
      </Card>

      {/* Form Content */}
      <Card className='mts-6'>
        <form onSubmit={handleSubmit}>
          {/* Tabs Navigation */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={activeTab} onChange={handleTabChange} variant='fullWidth'>
              <Tab
                label={
                  <div className='flex items-center gap-2'>
                    <i className='tabler-info-circle' />
                    {translate('expense.form.tabs.general')}
                  </div>
                }
              />
              <Tab
                label={
                  <div className='flex items-center gap-2'>
                    <i className='tabler-credit-card' />
                    {translate('expense.form.tabs.payment')}
                  </div>
                }
              />
              <Tab
                label={
                  <div className='flex items-center gap-2'>
                    <i className='tabler-file-text' />
                    {translate('expense.form.tabs.details')}
                  </div>
                }
              />
            </Tabs>
          </Box>

          <CardContent>
            {/* General Information Tab */}
            {activeTab === 0 && (
              <Grid container spacing={6}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'stretch' }}>
                    <CustomTextField
                      fullWidth
                      select
                      label={translate('expense.fields.type')}
                      value={formData.type || ''}
                      onChange={e => handleInputChange('type', e.target.value)}
                      required
                    >
                      {expenseTypes.map(type => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                    <Button
                      variant='outlined'
                      size='small'
                      onClick={handleAddNewType}
                      sx={{ minWidth: 'auto', px: 3, height: 'auto', mt: 4.8 }}
                      title={translate('expense.actions.addType')}
                    >
                      <i className='tabler-plus text-sm' />
                    </Button>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='date'
                    label={translate('expense.fields.date')}
                    value={formData.date || getTodayDate()}
                    onChange={e => handleInputChange('date', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <CustomTextField
                    fullWidth
                    label={translate('expense.fields.justification')}
                    value={formData.justification || ''}
                    onChange={e => handleInputChange('justification', e.target.value)}
                    placeholder={translate('expense.placeholders.justification')}
                    required
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <CustomTextField
                    fullWidth
                    multiline
                    rows={3}
                    label={translate('expense.fields.observation')}
                    value={formData.observation || ''}
                    onChange={e => handleInputChange('observation', e.target.value)}
                    placeholder={translate('expense.placeholders.observation')}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={translate('expense.fields.montantHT')}
                    value={formData.montantHT || 0}
                    onChange={e => handleInputChange('montantHT', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01, min: 0 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>€</InputAdornment>
                    }}
                    required
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={translate('expense.fields.montantTAX')}
                    value={formData.montantTAX || 0}
                    onChange={e => handleInputChange('montantTAX', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01, min: 0 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>€</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={translate('expense.fields.montantTTC')}
                    value={formData.montantTTC || 0}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>€</InputAdornment>,
                      readOnly: true
                    }}
                    sx={{
                      '& .MuiInputBase-input': {
                        backgroundColor: 'action.hover'
                      }
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.avecJustification || false}
                        onChange={e => handleInputChange('avecJustification', e.target.checked)}
                      />
                    }
                    label={translate('expense.fields.avecJustification')}
                  />
                </Grid>
              </Grid>
            )}

            {/* Payment Information Tab */}
            {activeTab === 1 && (
              <Grid container spacing={6}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    select
                    label={translate('expense.fields.reglement.type')}
                    value={formData.reglement?.type || 'ESPECE'}
                    onChange={e => handleInputChange('reglement.type', e.target.value)}
                  >
                    <MenuItem value='ESPECE'>{translate('expense.reglement.espece')}</MenuItem>
                    <MenuItem value='CARTE'>{translate('expense.reglement.carte')}</MenuItem>
                    <MenuItem value='CHEQUE'>{translate('expense.reglement.cheque')}</MenuItem>
                    <MenuItem value='VIREMENT'>{translate('expense.reglement.virement')}</MenuItem>
                  </CustomTextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='date'
                    label={translate('expense.fields.reglement.date')}
                    value={formData.reglement?.date || getTodayDate()}
                    onChange={e => handleInputChange('reglement.date', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <CustomTextField
                    fullWidth
                    type='number'
                    label={translate('expense.fields.reglement.montant')}
                    value={formData.reglement?.montant || formData.montantTTC || 0}
                    onChange={e => handleInputChange('reglement.montant', parseFloat(e.target.value) || 0)}
                    inputProps={{ step: 0.01, min: 0 }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>€</InputAdornment>
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.reglement?.caisse || false}
                        onChange={e => handleInputChange('reglement.caisse', e.target.checked)}
                      />
                    }
                    label={translate('expense.fields.reglement.caisse')}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <CustomTextField
                    fullWidth
                    multiline
                    rows={3}
                    label={translate('expense.fields.reglement.observation')}
                    value={formData.reglement?.observationReg || ''}
                    onChange={e => handleInputChange('reglement.observationReg', e.target.value)}
                    placeholder='Notes sur le règlement...'
                  />
                </Grid>
              </Grid>
            )}

            {/* Details Tab */}
            {activeTab === 2 && (
              <Grid container spacing={6}>
                <Grid size={{ xs: 12 }}>
                  <Card variant='outlined'>
                    <CardHeader
                      title={
                        <Typography variant='h6' className='flex items-center gap-2'>
                          <i className='tabler-info-circle' />
                          Résumé de la dépense
                        </Typography>
                      }
                    />
                    <CardContent>
                      <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Box>
                            <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1 }}>
                              Type de dépense
                            </Typography>
                            <Typography variant='body1' sx={{ fontWeight: 500 }}>
                              {formData.type || 'Non spécifié'}
                            </Typography>
                          </Box>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                          <Box>
                            <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1 }}>
                              Date
                            </Typography>
                            <Typography variant='body1' sx={{ fontWeight: 500 }}>
                              {formData.date ? new Date(formData.date).toLocaleDateString('fr-FR') : 'Non spécifiée'}
                            </Typography>
                          </Box>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                          <Box>
                            <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1 }}>
                              Montant Total (TTC)
                            </Typography>
                            <Typography variant='h5' color='primary.main' sx={{ fontWeight: 600 }}>
                              {(formData.montantTTC || 0).toLocaleString()}€
                            </Typography>
                          </Box>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                          <Box>
                            <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1 }}>
                              Mode de règlement
                            </Typography>
                            <Typography variant='body1' sx={{ fontWeight: 500 }}>
                              {translate(`expense.reglement.${formData.reglement?.type?.toLowerCase() || 'espece'}`)}
                            </Typography>
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            )}
          </CardContent>

          {/* Form Actions */}
          <CardContent className='flex items-center justify-end gap-4 border-bs'>
            <Button variant='outlined' startIcon={<i className='tabler-x' />} onClick={onCancel}>
              {t('common.actions.cancel')}
            </Button>
            <Button
              type='submit'
              variant='contained'
              startIcon={<i className='tabler-device-floppy' />}
              disabled={!formData.type || !formData.justification || !formData.montantHT}
            >
              {isEditing ? t('common.actions.update') : t('common.actions.create')}
            </Button>
          </CardContent>
        </form>
      </Card>

      {/* New Type Dialog */}
      <Dialog open={newTypeDialog} onClose={handleCancelNewType} maxWidth='sm' fullWidth>
        <DialogTitle>
          <Typography variant='h6' className='flex items-center gap-2'>
            <i className='tabler-tag' />
            {translate('expense.dialog.addType.title')}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <CustomTextField
            fullWidth
            label={translate('expense.dialog.addType.label')}
            value={newTypeName}
            onChange={e => setNewTypeName(e.target.value)}
            placeholder={translate('expense.dialog.addType.placeholder')}
            autoFocus
            margin='normal'
            onKeyPress={e => {
              if (e.key === 'Enter') {
                handleSaveNewType()
              }
            }}
          />
          {newTypeName.trim() && expenseTypes.includes(newTypeName.trim()) && (
            <Typography variant='body2' color='error' sx={{ mt: 1 }}>
              {translate('expense.dialog.addType.error.duplicate')}
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={handleCancelNewType} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>
          <Button
            onClick={handleSaveNewType}
            variant='contained'
            startIcon={<i className='tabler-check' />}
            disabled={!newTypeName.trim() || expenseTypes.includes(newTypeName.trim())}
          >
            {t('common.actions.add') || 'Ajouter'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ExpenseForm
