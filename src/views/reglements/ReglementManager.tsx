'use client'

import { useState, useEffect } from 'react'

import { Grid, Card, CardContent, Button, MenuItem, CircularProgress } from '@mui/material'

import CustomTextField from '@core/components/mui/TextField'
import { fetchReglements } from '@/app/server/actions/reglements'

import ReglementStats from './ReglementStats'
import ReglementDataTable from './ReglementDataTable'

const ReglementManager = () => {
  const [boutiques, setBoutiques] = useState<any[]>([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [dateStart, setDateStart] = useState(new Date().toISOString().split('T')[0])
  const [dateEnd, setDateEnd] = useState(new Date().toISOString().split('T')[0])

  const [results, setResults] = useState<any[]>([])
  const [groupedData, setGroupedData] = useState<any>({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('tic_agences_data')

    if (stored) {
      const agences = JSON.parse(stored)
      const allBtqs = agences.flatMap((ag: any) => ag.boutiques || [])

      setBoutiques(allBtqs)
      if (allBtqs.length > 0) setSelectedBtq(allBtqs[0].idBtq.trim())
    }
  }, [])

  const handleFilter = async () => {
    setLoading(true)
    const data = await fetchReglements(selectedBtq, dateStart, dateEnd)

    // Logique PHP : Groupement par type
    const grouped: any = {}

    data.forEach((row: any) => {
      const type = row.type || 'Inconnu'
      const montant = parseFloat(row.montant) || 0

      grouped[type] = (grouped[type] || 0) + montant
    })

    setGroupedData(grouped)
    setResults(data)
    setLoading(false)
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} md={4}>
                <CustomTextField
                  select
                  fullWidth
                  label='Boutique'
                  value={selectedBtq}
                  onChange={e => setSelectedBtq(e.target.value)}
                >
                  {boutiques.map(btq => (
                    <MenuItem key={btq.idBtq} value={btq.idBtq.trim()}>
                      {btq.nom}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField
                  fullWidth
                  type='date'
                  label='Du'
                  value={dateStart}
                  onChange={e => setDateStart(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField
                  fullWidth
                  type='date'
                  label='Au'
                  value={dateEnd}
                  onChange={e => setDateEnd(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button fullWidth variant='contained' onClick={handleFilter} disabled={loading}>
                  {loading ? <CircularProgress size={20} color='inherit' /> : 'Filtrer'}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {results.length > 0 && (
        <>
          <Grid item xs={12}>
            <ReglementStats groupedData={groupedData} />
          </Grid>
          <Grid item xs={12}>
            <ReglementDataTable data={results} />
          </Grid>
        </>
      )}
    </Grid>
  )
}

export default ReglementManager
