'use client'

import { useState, useEffect } from 'react'

import { Grid, Card, CardContent, Button, MenuItem, CircularProgress, Alert, Typography } from '@mui/material'
import { RefreshCw } from 'lucide-react'

import CustomTextField from '@core/components/mui/TextField'
import { fetchStockData } from '@/app/server/actions/stock'
import StockDataTable from './StockDataTable'
import StockStatsCards from './StockStatsCards'

const StockManager = () => {
  const [mounted, setMounted] = useState(false)
  const [boutiques, setBoutiques] = useState([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [stock, setStock] = useState([])
  const [loading, setLoading] = useState(false)
  const [sessionInfo, setSessionInfo] = useState({ date: '', heure: '' })

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tic_agences_data')

    if (stored) {
      const agences = JSON.parse(stored)
      const allBtqs = agences.flatMap(ag => ag.boutiques || [])

      setBoutiques(allBtqs)

      if (allBtqs.length > 0) {
        const firstBtq = allBtqs[0].idBtq.trim()

        setSelectedBtq(firstBtq)
      }
    }
  }, [])

  const handleFilter = async () => {
    if (!selectedBtq) return
    setLoading(true)
    const data = await fetchStockData(selectedBtq)

    if (data && data.length > 0) {
      setStock(data)

      // On récupère les infos de session depuis le premier article si dispo
      setSessionInfo({
        date: data[0].dateSession || new Date().toLocaleDateString(),
        heure: data[0].heureSession || ''
      })
    } else {
      setStock([])
      setSessionInfo({ date: '', heure: '' })
    }

    setLoading(false)
  }

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Typography variant='h4' sx={{ mb: 2 }}>
          📊 État des Stocks
        </Typography>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} md={6}>
                <CustomTextField
                  select
                  fullWidth
                  label='Boutique / Dépôt'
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
                <Button
                  fullWidth
                  variant='contained'
                  onClick={handleFilter}
                  disabled={loading || !selectedBtq}
                  startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <RefreshCw size={18} />}
                >
                  Actualiser Stock
                </Button>
              </Grid>
            </Grid>
          </CardContent>
          {sessionInfo.date && (
            <Alert severity='info' icon={false} sx={{ borderRadius: 0, fontWeight: 500 }}>
              Inventaire basé sur la dernière session du <strong>{sessionInfo.date}</strong>
            </Alert>
          )}
        </Card>
      </Grid>

      {stock.length > 0 && (
        <Grid item xs={12}>
          <StockStatsCards data={stock} />
        </Grid>
      )}

      <Grid item xs={12}>
        <StockDataTable data={stock} />
      </Grid>
    </Grid>
  )
}

export default StockManager
