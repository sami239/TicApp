// components/depot/BasicInfoForm.tsx
'use client'

import { Grid, TextField, FormControl, InputLabel, Select, MenuItem, Typography } from '@mui/material'

interface BasicInfoFormProps {
  formData: {
    libelle?: string
    dossier?: string
    depotSource?: string
    clientEcart?: number
  }
  onDataChange: (data: Partial<BasicInfoFormProps['formData']>) => void
  t: (key: string) => string
}

const dossiersList = ['DOSS-001', 'DOSS-002', 'DOSS-003', 'DOSS-004', 'DOSS-005']

const BasicInfoForm = ({ formData, onDataChange, t }: BasicInfoFormProps) => {
  const handleChange = (field: string, value: string | number) => {
    onDataChange({ [field]: value })
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography variant="h6" sx={{ mb: 2, color: 'text.primary' }}>
          Informations Générales
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label={t('depot.libelle')}
          value={formData.libelle || ''}
          onChange={e => handleChange('libelle', e.target.value)}
          required
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControl fullWidth required>
          <InputLabel>{t('depot.dossier')}</InputLabel>
          <Select
            value={formData.dossier || ''}
            label={t('depot.dossier')}
            onChange={e => handleChange('dossier', e.target.value)}
          >
            {dossiersList.map(dossier => (
              <MenuItem key={dossier} value={dossier}>
                {dossier}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label={t('depot.depotSource')}
          value={formData.depotSource || ''}
          onChange={e => handleChange('depotSource', e.target.value)}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type="number"
          label={t('depot.clientEcart')}
          value={formData.clientEcart || 0}
          onChange={e => handleChange('clientEcart', Number(e.target.value))}
        />
      </Grid>
    </>
  )
}

export default BasicInfoForm
