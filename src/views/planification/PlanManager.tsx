"use client"

import { useState, useEffect } from 'react'

import { Grid, Card, CardContent, Button, MenuItem, CircularProgress, Alert } from '@mui/material'

import CustomTextField from '@core/components/mui/TextField'
import { getPlanificationData } from '@/app/server/actions/planification'

// Components du template
import PlanStats from './PlanStats'
import PlanDataTable from './PlanDataTable'

const PlanManager = () => {
  // States pour les filtres
  const [boutiques, setBoutiques] = useState<any[]>([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [dateStart, setDateStart] = useState(new Date().toISOString().split('T')[0])
  const [dateEnd, setDateEnd] = useState(new Date().toISOString().split('T')[0])

  // States pour les données
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  // 1. Charger les boutiques au démarrage depuis localStorage
  useEffect(() => {
    const stored = localStorage.getItem('tic_agences_data')

    if (stored) {
      try {
        const agences = JSON.parse(stored)
        const allBtqs = agences.flatMap((ag: any) => ag.boutiques || [])

        setBoutiques(allBtqs)
        if (allBtqs.length > 0) setSelectedBtq(allBtqs[0].idBtq.trim())
      } catch (e) {
        console.error('Erreur parsing localStorage', e)
      }
    }
  }, [])

  const handleFilter = async () => {
    setLoading(true)
    setHasSearched(true)

    const data = await getPlanificationData(selectedBtq, dateStart, dateEnd)

    // data est garanti d'être un tableau grâce à la sécurité dans l'action
    setResults(data)
    setLoading(false)
  }

  return (
    <Grid container spacing={6}>
      {/* SECTION FILTRES */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} md={4}>
                <CustomTextField
                  select
                  fullWidth
                  label='Responsable Boutique'
                  value={selectedBtq}
                  onChange={e => setSelectedBtq(e.target.value)}
                >
                  {boutiques.map(btq => (
                    <MenuItem key={btq.idBtq} value={btq.idBtq.trim()}>
                      {btq.nom} ({btq.idBtq.trim()})
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField
                  fullWidth
                  type='date'
                  label='Date Début'
                  value={dateStart}
                  onChange={e => setDateStart(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField
                  fullWidth
                  type='date'
                  label='Date Fin'
                  value={dateEnd}
                  onChange={e => setDateEnd(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  fullWidth
                  variant='contained'
                  onClick={handleFilter}
                  disabled={loading || !selectedBtq}
                  startIcon={loading ? <CircularProgress size={20} color='inherit' /> : null}
                >
                  {loading ? 'Recherche...' : 'Filtrer'}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* SECTION RÉSULTATS */}
      {results.length > 0 ? (
        <>
          <Grid item xs={12}>
            <PlanStats data={results} />
          </Grid>
          <Grid item xs={12}>
            <PlanDataTable data={results} />
          </Grid>
        </>
      ) : (
        hasSearched &&
        !loading && (
          <Grid item xs={12}>
            <Alert severity='info'>Aucune planification trouvée pour cette boutique sur la période sélectionnée.</Alert>
          </Grid>
        )
      )}
    </Grid>
  )
}

export default PlanManager
