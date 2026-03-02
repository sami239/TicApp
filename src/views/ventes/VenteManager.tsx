'use client'

import { useState, useEffect } from 'react'

import { Grid, Card, CardContent, Button, MenuItem, CircularProgress } from '@mui/material'

import CustomTextField from '@core/components/mui/TextField'
import { fetchVentesParDoc } from '@/app/server/actions/ventes'

import VenteStatsCards from './VenteStatsCards'
import VenteDataTable from './VenteDataTable'

const VenteManager = () => {
  const [boutiques, setBoutiques] = useState<any[]>([])
  const [selectedBtq, setSelectedBtq] = useState<any>(null)
  const [dateStart, setDateStart] = useState(new Date().toISOString().split('T')[0])
  const [dateEnd, setDateEnd] = useState(new Date().toISOString().split('T')[0])

  const [data, setData] = useState<{ docs: any[]; totalMois: number } | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('tic_user_data')

    if (stored) {
      try {
        const fullData = JSON.parse(stored)
        const agences = fullData.agences || []

        // Extraction de toutes les boutiques (Principales + Dépôts)
        const allBtqs = agences.reduce((acc, ag) => {
          const list = []

          // 1. Ajouter la boutique principale si elle existe
          if (ag.principale) {
            list.push({
              ...ag.principale,
              nom_agence: ag.nom_agence,
              is_principale: true
            })
          }

          // 2. Ajouter les dépôts (camions/enfants)
          if (ag.depots && Array.isArray(ag.depots)) {
            ag.depots.forEach(dep => {
              list.push({
                ...dep,
                nom_agence: ag.nom_agence,
                is_principale: false
              })
            })
          }

          return [...acc, ...list]
        }, [])

        setBoutiques(allBtqs)

        // 3. Sélectionner par défaut la boutique actuellement active (celle choisie au login)
        const activeBtqId = fullData.user_info?.selected_idBtq
        const currentBtq = allBtqs.find(b => b.idBtq === activeBtqId)

        if (currentBtq) {
          setSelectedBtq(currentBtq)
        } else if (allBtqs.length > 0) {
          setSelectedBtq(allBtqs[0])
        }
      } catch (e) {
        console.error('Erreur lors du parsing des boutiques:', e)
      }
    }
  }, [])

  const handleFilter = async () => {
    if (!selectedBtq) return
    setLoading(true)
    const res = await fetchVentesParDoc(selectedBtq.idBtq, dateStart, dateEnd)

    setData(res)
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
                  label='Responsable Boutique'
                  value={selectedBtq?.idBtq || ''}
                  onChange={e => {
                    const btq = boutiques.find(b => b.idBtq === e.target.value)

                    setSelectedBtq(btq)
                  }}
                >
                  {boutiques.map(btq => (
                    <MenuItem key={btq.idBtq} value={btq.idBtq}>
                      {btq.nom} ({btq.idBtq.trim()})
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

      {data && (
        <>
          <Grid item xs={12}>
            <VenteStatsCards totalRealise={data.totalMois} caObj={selectedBtq?.ca_obj} />
          </Grid>
          <Grid item xs={12}>
            <VenteDataTable data={data.docs} />
          </Grid>
        </>
      )}
    </Grid>
  )
}

export default VenteManager
