'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Chip,
  TextField,
  InputAdornment,
  CircularProgress,
  Avatar
} from '@mui/material'

// Icon Imports
import { Search, Package, Calendar, Clock } from 'lucide-react'

// Action Import
import { fetchSessionStock } from '@/app/server/actions/stock'

const StockSessionList = () => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [stockItems, setStockItems] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    setMounted(true)
    const idBtq = localStorage.getItem('selected_idBtq')

    if (idBtq) loadData(idBtq)
  }, [])

  const loadData = async idBtq => {
    setLoading(true)
    const data = await fetchSessionStock(idBtq)

    setStockItems(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  // Filtrage local
  const filteredItems = stockItems.filter(
    item =>
      item.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reference?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid
        item
        xs={12}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}
      >
        <Box>
          <Typography variant='h4'>📊 Stock de Session</Typography>
          <Typography variant='body2' color='text.secondary'>
            État des stocks importés lors de l&apos;ouverture de session
          </Typography>
        </Box>

        <TextField
          size='small'
          placeholder='Rechercher un article...'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <Search size={18} />
              </InputAdornment>
            )
          }}
        />
      </Grid>

      <Grid item xs={12}>
        <Card>
          <TableContainer component={Paper} elevation={0}>
            <Table size='small'>
              <TableHead sx={{ bgcolor: 'action.hover' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Article / Réf</TableCell>
                  <TableCell align='center' sx={{ fontWeight: 600 }}>
                    Session
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 600 }}>
                    Date / Heure Sync
                  </TableCell>
                  <TableCell align='right' sx={{ fontWeight: 600 }}>
                    Prix Base
                  </TableCell>
                  <TableCell align='center' sx={{ fontWeight: 600 }}>
                    Quantité Initial
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} align='center' sx={{ py: 10 }}>
                      <CircularProgress size={30} />
                    </TableCell>
                  </TableRow>
                ) : filteredItems.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align='center' sx={{ py: 10 }}>
                      Aucun article trouvé.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredItems.map(item => (
                    <TableRow key={item._id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                          <Avatar
                            variant='rounded'
                            sx={{ width: 32, height: 32, bgcolor: 'primary.lightOpacity', color: 'primary.main' }}
                          >
                            <Package size={18} />
                          </Avatar>
                          <Box>
                            <Typography variant='body2' sx={{ fontWeight: 600 }}>
                              {item.designation}
                            </Typography>
                            <Typography variant='caption' color='text.secondary'>
                              {item.reference}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>

                      <TableCell align='center'>
                        <Chip
                          label={`ID: ${item.session}`}
                          size='small'
                          variant='tonal'
                          color='secondary'
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>

                      <TableCell align='center'>
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                          <Typography
                            variant='body2'
                            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}
                          >
                            <Calendar size={14} /> {item.date_debut_session}
                          </Typography>
                          <Typography
                            variant='caption'
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: 1,
                              opacity: 0.6
                            }}
                          >
                            <Clock size={12} /> {item.heure_debut_session}
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell align='right'>
                        <Typography variant='subtitle2' sx={{ fontWeight: 700 }}>
                          {item.prix_sans_remise?.toFixed(3)} <small>TND</small>
                        </Typography>
                      </TableCell>

                      <TableCell align='center'>
                        <Box
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            bgcolor: 'success.lightOpacity',
                            color: 'success.main',
                            fontWeight: 800
                          }}
                        >
                          {item.stock}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Grid>
    </Grid>
  )
}

export default StockSessionList
