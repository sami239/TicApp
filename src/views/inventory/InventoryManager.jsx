'use client'

import { useState, useEffect, useCallback } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  Typography,
  MenuItem,
  CircularProgress,
  Button,
  Box,
  Alert,
  Snackbar // Ajout de Snackbar
} from '@mui/material'

// Icon Imports
import { RefreshCw } from 'lucide-react'

// Core & Actions
import CustomTextField from '@core/components/mui/TextField'
import { fetchInventoryData } from '@/app/server/actions/inventory'
import InventoryStats from './InventoryStats'
import InventoryTable from './InventoryTable'

const InventoryManager = () => {
  const [mounted, setMounted] = useState(false)
  const [boutiques, setBoutiques] = useState([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  // --- État pour le Toast (Notification) ---
  const [toast, setToast] = useState({
    open: false,
    message: '',
    severity: 'success' // success, error, warning, info
  })

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity })
  }

  const handleCloseToast = () => {
    setToast({ ...toast, open: false })
  }

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tic_agences_data')

    if (stored) {
      try {
        const agences = JSON.parse(stored)
        const all = agences.flatMap(ag => ag.boutiques || [])

        setBoutiques(all)
        if (all.length > 0) setSelectedBtq(all[0].idBtq.trim())
      } catch (e) {
        console.error('Error parsing boutiques', e)
      }
    }
  }, [])

  const loadData = useCallback(
    async idBtq => {
      if (!idBtq || loading) return
      setLoading(true)

      try {
        const result = await fetchInventoryData(idBtq)

        setData(Array.isArray(result) ? result : [])
      } catch (err) {
        setData([])
      } finally {
        setLoading(false)
      }
    },
    [loading]
  )

  useEffect(() => {
    if (selectedBtq && mounted) loadData(selectedBtq)
  }, [selectedBtq, mounted])

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant='h4'>🔧 Régularisation de Stock</Typography>
          <Typography variant='body2' color='text.secondary'>
            Ajustement manuel des quantités basées sur l&apos;inventaire physique.
          </Typography>
        </Box>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} md={6}>
                <CustomTextField
                  select
                  fullWidth
                  label='Dépôt à régulariser'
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
                  variant='contained'
                  fullWidth
                  onClick={() => loadData(selectedBtq)}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <RefreshCw size={20} />}
                >
                  Actualiser
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {loading && data.length === 0 ? (
        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
          <CircularProgress />
        </Grid>
      ) : (
        <>
          <Grid item xs={12}>
            <InventoryStats data={data} />
          </Grid>
          <Grid item xs={12}>
            {/* On passe showToast à la table */}
            <InventoryTable
              data={data}
              idBtq={selectedBtq}
              onRefresh={() => loadData(selectedBtq)}
              showToast={showToast}
            />
          </Grid>
        </>
      )}

      {/* --- COMPOSANT TOAST (SNACKBAR) --- */}
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseToast} severity={toast.severity} variant='filled' sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Grid>
  )
}

export default InventoryManager
