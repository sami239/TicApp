// components/depot/PricingConfigForm.tsx
'use client'

import { Grid, Typography, FormControlLabel, Switch, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material'

interface PricingConfigFormProps {
  formData: {
    prixBSBR?: boolean
    prixVente?: number
    tarif?: string
  }
  onDataChange: (data: Partial<PricingConfigFormProps['formData']>) => void
  t: (key: string) => string
}

const tarifsList = ['STANDARD', 'PREMIUM', 'VIP', 'DISCOUNT']

const PricingConfigForm = ({ formData, onDataChange, t }: PricingConfigFormProps) => {
  const handleChange = (field: string, value: string | number | boolean) => {
    onDataChange({ [field]: value })
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography variant="h6" sx={{ mb: 2, color: 'text.primary' }}>
          Configuration des Prix
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControlLabel
          control={
            <Switch
              checked={formData.prixBSBR || false}
              onChange={e => handleChange('prixBSBR', e.target.checked)}
            />
          }
          label={t('depot.prixBSBR')}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={t('depot.prixVente')}
          value={formData.prixVente || 0}
          onChange={e => handleChange('prixVente', Number(e.target.value))}
          InputProps={{ endAdornment: '€' }}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControl fullWidth required>
          <InputLabel>{t('depot.tarif')}</InputLabel>
          <Select
            value={formData.tarif || ''}
            label={t('depot.tarif')}
            onChange={e => handleChange('tarif', e.target.value)}
          >
            {tarifsList.map(tarif => (
              <MenuItem key={tarif} value={tarif}>
                {tarif}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
    </>
  )
}

export default PricingConfigForm
