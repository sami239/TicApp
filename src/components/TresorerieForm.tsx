'use client'
import { useState } from 'react'
import {
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Grid,
  Button,
  Switch,
  FormControlLabel
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers'

export default function TresorerieForm({ data, comptes, lang, translations }) {
  const [formData, setFormData] = useState(
    data || {
      date: new Date(),
      type: 'cheque',
      categorie: 'vente',
      montant: 0,
      compteId: '',
      description: '',
      statut: 'validé'
    }
  )

  const t = translations.tresorerie.fields

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Grid container spacing={3} className='mt-2'>
      <Grid item xs={12} sm={6}>
        <DatePicker
          label={t.date}
          value={formData.date}
          onChange={date => handleChange('date', date)}
          renderInput={params => <TextField {...params} fullWidth />}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel>{t.type}</InputLabel>
          <Select value={formData.type} label={t.type} onChange={e => handleChange('type', e.target.value)}>
            <MenuItem value='cheque'>Chèque</MenuItem>
            <MenuItem value='virement'>Virement</MenuItem>
            <MenuItem value='espece'>Espèces</MenuItem>
            <MenuItem value='traite'>Traite</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel>{t.categorie}</InputLabel>
          <Select
            value={formData.categorie}
            label={t.categorie}
            onChange={e => handleChange('categorie', e.target.value)}
          >
            <MenuItem value='vente'>Vente</MenuItem>
            <MenuItem value='achat'>Achat</MenuItem>
            <MenuItem value='depense'>Dépense</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          label={t.montant}
          type='number'
          fullWidth
          value={formData.montant}
          onChange={e => handleChange('montant', parseFloat(e.target.value))}
        />
      </Grid>

      {/* Add other form fields */}

      <Grid item xs={12}>
        <Button variant='contained' color='primary'>
          {data ? 'Mettre à jour' : 'Créer'}
        </Button>
      </Grid>
    </Grid>
  )
}
