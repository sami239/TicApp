'use client'

import { useEffect, useState } from 'react'

import { CircularProgress, Box, Alert, Typography } from '@mui/material'

import { fetchObjectifsPerformance } from '@/app/server/actions/objectifs'
import ObjectifCards from './ObjectifCards'

const ObjectifManager = () => {
  const [mergedData, setMergedData] = useState<any[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadAndFetch = async () => {
      try {
        const storedAgences = localStorage.getItem('tic_agences_data')

        if (!storedAgences) throw new Error('Session introuvable. Veuillez vous reconnecter.')

        const agences = JSON.parse(storedAgences)
        const boutiqueMap = new Map()

        agences
          .flatMap((ag: any) => ag.boutiques || [])
          .forEach((btq: any) => {
            const cleanId = String(btq.idBtq).trim()

            if (!boutiqueMap.has(cleanId)) {
              boutiqueMap.set(cleanId, { ...btq, idBtq: cleanId })
            }
          })

        const sessionBoutiques = Array.from(boutiqueMap.values())

        if (sessionBoutiques.length === 0) {
          setMergedData([])
          setLoading(false)

          return
        }

        const apiTotals = await fetchObjectifsPerformance(sessionBoutiques)

        const finalData = sessionBoutiques.map((btq: any) => {
          const perf = apiTotals.find((a: any) => String(a.idBtq).trim() === btq.idBtq)

          return {
            ...btq,
            total_ttc: perf ? parseFloat(perf.total_ttc) || 0 : 0
          }
        })

        setMergedData(finalData)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadAndFetch()
  }, [])

  if (loading)
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 20, gap: 2 }}>
        <CircularProgress />
        <Typography variant='caption'>Analyse des performances en cours...</Typography>
      </Box>
    )

  if (error)
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity='error' variant='filled'>
          {error}
        </Alert>
      </Box>
    )

  return <ObjectifCards data={mergedData || []} />
}

export default ObjectifManager
