// components/depot/CashierSelector.tsx
'use client'

import { Grid, Typography, Autocomplete, TextField, Checkbox, ListItemText, Box, Chip } from '@mui/material'

export interface CaissierType {
  id: string
  prenom: string
  nom: string
  poste: string
  status: string
}

interface CashierSelectorProps {
  selectedCaissiers: CaissierType[]
  availableCaissiers: CaissierType[]
  onSelectionChange: (event: any, newValue: CaissierType[]) => void
  onRemoveCaissier: (caissierId: string) => void
  t: (key: string, params?: any) => string
}

const CashierSelector = ({
  selectedCaissiers,
  availableCaissiers,
  onSelectionChange,
  onRemoveCaissier,
  t
}: CashierSelectorProps) => {
  return (
    <>
      <Grid item xs={12}>
        <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
          {t('caissier.management')}
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <Autocomplete
          multiple
          options={availableCaissiers.filter(c => c.status === 'active')}
          getOptionLabel={option => `${option.prenom} ${option.nom} - ${option.poste}`}
          value={selectedCaissiers}
          onChange={onSelectionChange}
          renderInput={params => (
            <TextField {...params} label={t('caissier.selectCaissiers')} placeholder={t('caissier.chooseCaissiers')} />
          )}
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <Checkbox style={{ marginRight: 8 }} checked={selected} />
              <ListItemText primary={`${option.prenom} ${option.nom}`} secondary={option.poste} />
            </li>
          )}
        />
      </Grid>

      {/* Selected Cashiers Display */}
      {selectedCaissiers.length > 0 && (
        <Grid item xs={12}>
          <Typography variant='subtitle2' sx={{ mb: 1 }}>
            {t('caissier.selectedCount', { count: selectedCaissiers.length })}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {selectedCaissiers.map(caissier => (
              <Chip
                key={caissier.id}
                label={`${caissier.prenom} ${caissier.nom} - ${caissier.poste}`}
                onDelete={() => onRemoveCaissier(caissier.id)}
                color='primary'
                variant='outlined'
              />
            ))}
          </Box>
        </Grid>
      )}
    </>
  )
}

export default CashierSelector
