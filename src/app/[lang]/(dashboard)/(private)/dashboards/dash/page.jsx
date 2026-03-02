'use client'

import { useState, useEffect } from 'react'

import { Grid, Card, Box, Typography, TextField, Button, CircularProgress } from '@mui/material'
import { RefreshCw } from 'lucide-react'

import SalesCard from './components/SalesCard'
import StockValueCard from './components/StockValueCard'
import ExpensesCard from './components/ExpensesCard'
import BenefitsCard from './components/BenefitsCard'
import AccountsCard from './components/AccountsCard'
import IndirectsCard from './components/IndirectsCard'

export default function SupervisorDashboard() {
  const [dates, setDates] = useState({
    start: new Date().toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  })

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchDashboardData = async () => {
    setLoading(true)
    const stored = JSON.parse(localStorage.getItem('tic_user_data') || '{}')
    const idGlobal = stored.sync_info?.session_id

    const res = await fetch(
      `http://localhost:5000/api/session/supervisor-dashboard/${idGlobal}?startDate=${dates.start}&endDate=${dates.end}`
    )

    const json = await res.json()

    setData(json)
    setLoading(false)
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  return (
    <Box sx={{ p: 6 }}>
      <Card sx={{ mb: 6, p: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
        <Typography variant='h5' fontWeight='800'>
          Superviseur : Vue Générale
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <TextField
          type='date'
          size='small'
          label='Début'
          value={dates.start}
          onChange={e => setDates({ ...dates, start: e.target.value })}
        />
        <TextField
          type='date'
          size='small'
          label='Fin'
          value={dates.end}
          onChange={e => setDates({ ...dates, end: e.target.value })}
        />
        <Button
          variant='contained'
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : <RefreshCw size={18} />}
          onClick={fetchDashboardData}
        >
          Actualiser
        </Button>
      </Card>

      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <SalesCard data={data?.ventes} />
        </Grid>
        <Grid item xs={12} md={6}>
          <StockValueCard data={data?.stock} />
        </Grid>
        <Grid item xs={12} md={4}>
          <IndirectsCard data={data?.indirects} />
        </Grid>
        <Grid item xs={12} md={4}>
          <BenefitsCard data={data?.benefices} />
        </Grid>
        <Grid item xs={12} md={4}>
          <ExpensesCard data={data?.depenses} />
        </Grid>
        <Grid item xs={12}>
          <AccountsCard accounts={data?.comptes} />
        </Grid>
      </Grid>
    </Box>
  )
}
