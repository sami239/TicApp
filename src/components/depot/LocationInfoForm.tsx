// components/depot/LocationInfoForm.tsx
'use client'

import { Grid, Typography, TextField } from '@mui/material'

interface LocationInfoFormProps {
  formData: {
    adresse?: string
  }
  onDataChange: (data: Partial<LocationInfoFormProps['formData']>) => void
  t: (key: string) => string
}

const LocationInfoForm = ({ formData, onDataChange, t }: LocationInfoFormProps) => {
  const handleChange = (field: string, value: string) => {
    onDataChange({ [field]: value })
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
          Informations de Localisation
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <TextField
          fullWidth
          multiline
          rows={3}
          label={t('depot.adresse')}
          value={formData.adresse || ''}
          onChange={e => handleChange('adresse', e.target.value)}
        />
      </Grid>
    </>
  )
}

export default LocationInfoForm
