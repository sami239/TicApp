// components/depot/EntrepotConfigForm.tsx
'use client'

import {
  Grid,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox
} from '@mui/material'

import type { ReclamationType } from './ReclamationModal'

interface EntrepotConfigFormProps {
  formData: {
    capaciteStockage?: number
    typeEntrepot?: string
    gestionTemperature?: boolean
    gestionHumidite?: boolean
  }
  selectedReclamations: ReclamationType[]
  onDataChange: (data: Partial<EntrepotConfigFormProps['formData']>) => void
  onReclamationChange: (reclamations: ReclamationType[]) => void
  t: (key: string) => string
}

const EntrepotConfigForm = ({
  formData,

  onDataChange
}: EntrepotConfigFormProps) => {
  const handleChange = (field: string, value: string | number | boolean) => {
    onDataChange({ [field]: value })
  }

  return (
    <>
      <Grid item xs={12}>
        <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
          Configuration Entrepôt
        </Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          type='number'
          label='Capacité de stockage (m³)'
          value={formData.capaciteStockage || ''}
          onChange={e => handleChange('capaciteStockage', Number(e.target.value))}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControl fullWidth>
          <InputLabel>Type d&apos;entrepôt</InputLabel>
          <Select
            value={formData.typeEntrepot || ''}
            label="Type d'entrepôt"
            onChange={e => handleChange('typeEntrepot', e.target.value)}
          >
            <MenuItem value='standard'>Standard</MenuItem>
            <MenuItem value='frigorifique'>Frigorifique</MenuItem>
            <MenuItem value='pharmaceutique'>Pharmaceutique</MenuItem>
            <MenuItem value='dangereux'>Matières dangereuses</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.gestionTemperature || false}
              onChange={e => handleChange('gestionTemperature', e.target.checked)}
            />
          }
          label='Gestion de la température'
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.gestionHumidite || false}
              onChange={e => handleChange('gestionHumidite', e.target.checked)}
            />
          }
          label="Gestion de l'humidité"
        />
      </Grid>
    </>
  )
}

export default EntrepotConfigForm
