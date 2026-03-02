'use client'

import { TextField, MenuItem, Grid, Box } from '@mui/material'

interface DocumentFiltersProps {
  filterNumero: string
  setFilterNumero: (value: string) => void
  filterStatus: string
  setFilterStatus: (value: string) => void
  filterDepot: string
  setFilterDepot: (value: string) => void
  depots: { id: string; nom: string }[]
}

export const DocumentFilters = ({
  filterNumero,
  setFilterNumero,
  filterStatus,
  setFilterStatus,
  filterDepot,
  setFilterDepot,
  depots
}: DocumentFiltersProps) => {
  return (
    <Box className='mb-4'>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            size='small'
            label='Numéro'
            value={filterNumero}
            onChange={e => setFilterNumero(e.target.value)}
            placeholder='Rechercher...'
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            fullWidth
            size='small'
            label='Statut'
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
          >
            <MenuItem value=''>Tous</MenuItem>
            <MenuItem value='confirmé'>Confirmé</MenuItem>
            <MenuItem value='brouillon'>Brouillon</MenuItem>
            <MenuItem value='annulé'>Annulé</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            fullWidth
            size='small'
            label='Dépôt'
            value={filterDepot}
            onChange={e => setFilterDepot(e.target.value)}
          >
            <MenuItem value=''>Tous les dépôts</MenuItem>
            {depots.map(depot => (
              <MenuItem key={depot.id} value={depot.nom}>
                {depot.nom}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>
    </Box>
  )
}
