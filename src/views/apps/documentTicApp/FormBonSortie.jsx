'use client'

import { useState, useEffect } from 'react'

import Cookies from 'js-cookie'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Autocomplete,
  Typography,
  Divider,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TableContainer,
  Paper,
  Box
} from '@mui/material'

// Icons
import { Trash2, Plus, Save, X } from 'lucide-react'

const DeliveryNoteForm = ({ id, onSave, onCancel }) => {
  const [meta, setMeta] = useState({ transporters: [], vehicles: [] })
  const [userBoutiques, setUserBoutiques] = useState([])

  const [formData, setFormData] = useState({
    numero: '',
    date: new Date().toISOString().split('T')[0],
    transporter: '',
    vehicle: '',
    depotSource: '',
    depotDestination: '',
    observation: '',
    items: [{ code: '', designation: '', qte: 1, pu_ttc: 0, remise: 0, total: 0 }]
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const session = Cookies.get('tic_session')

        if (session) {
          const parsed = JSON.parse(session)
          const boutiques = parsed?.agences?.flatMap(ag => ag.boutiques || []) || []

          setUserBoutiques(boutiques)
        }

        const metaRes = await fetch('http://localhost:5000/api/bonsortie/meta')
        const metaJson = await metaRes.json()

        setMeta({
          transporters: metaJson?.transporters || [],
          vehicles: metaJson?.vehicles || []
        })

        if (id) {
          const bonRes = await fetch(`http://localhost:5000/api/bonsortie/${id}`)
          const bonJson = await bonRes.json()

          setFormData(bonJson)
        } else {
          const numRes = await fetch('http://localhost:5000/api/bonsortie/next-number')
          const numJson = await numRes.json()

          setFormData(prev => ({ ...prev, numero: numJson.numero || '00001' }))
        }
      } catch (err) {
        console.error('Erreur de chargement:', err)
      }
    }

    fetchData()
  }, [id])

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { code: '', designation: '', qte: 1, pu_ttc: 0, remise: 0, total: 0 }]
    })
  }

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items]

    newItems[index][field] = value

    // Calcul de la ligne : (Qte * PU) - Remise
    if (['qte', 'pu_ttc', 'remise'].includes(field)) {
      const qte = parseFloat(newItems[index].qte) || 0
      const pu = parseFloat(newItems[index].pu_ttc) || 0
      const rem = parseFloat(newItems[index].remise) || 0

      newItems[index].total = qte * pu - rem
    }

    setFormData({ ...formData, items: newItems })
  }

  const calculateGrandTotal = () => {
    return formData.items.reduce((sum, item) => sum + (item.total || 0), 0)
  }

  const handleFormSubmit = async () => {
    try {
      await fetch('http://localhost:5000/api/bonsortie/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, totalTTC: calculateGrandTotal() })
      })
      onSave()
    } catch (err) {
      alert("Erreur lors de l'enregistrement")
    }
  }

  return (
    <Card>
      <CardContent>
        <Grid container spacing={5}>
          {/* --- ENTÊTE --- */}
          <Grid item xs={12} sm={2}>
            <TextField fullWidth disabled label='Numéro' value={formData.numero} />
          </Grid>
          <Grid item xs={12} sm={2}>
            <TextField
              fullWidth
              type='date'
              label='Date'
              value={formData.date}
              onChange={e => setFormData({ ...formData, date: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Autocomplete
              options={userBoutiques}
              getOptionLabel={option => option?.nom || ''}
              value={userBoutiques?.find(b => b.nom === formData.depotSource) || null}
              onChange={(e, val) => setFormData({ ...formData, depotSource: val?.nom || '' })}
              renderInput={params => <TextField {...params} label='Dépôt Source' />}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Autocomplete
              options={userBoutiques}
              getOptionLabel={option => option?.nom || ''}
              value={userBoutiques?.find(b => b.nom === formData.depotDestination) || null}
              onChange={(e, val) => setFormData({ ...formData, depotDestination: val?.nom || '' })}
              renderInput={params => <TextField {...params} label='Dépôt Destination' />}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Autocomplete
              freeSolo
              options={meta.vehicles.map(v => v.plate || v)}
              value={formData.vehicle}
              onInputChange={(e, val) => setFormData({ ...formData, vehicle: val })}
              renderInput={params => <TextField {...params} label='Véhicule' />}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Autocomplete
              freeSolo
              options={meta.transporters.map(t => t.name || t)}
              value={formData.transporter}
              onInputChange={(e, val) => setFormData({ ...formData, transporter: val })}
              renderInput={params => <TextField {...params} label='Transporteur' />}
            />
          </Grid>

          <Grid item xs={12}>
            <Divider className='mbs-2' />
          </Grid>

          {/* --- TABLEAU DES ARTICLES --- */}
          <Grid item xs={12}>
            <TableContainer component={Paper} variant='outlined'>
              <Table size='small'>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell width='12%'>Code</TableCell>
                    <TableCell width='30%'>Désignation</TableCell>
                    <TableCell width='10%'>Qté</TableCell>
                    <TableCell width='15%'>P.U TTC</TableCell>
                    <TableCell width='12%'>Remise</TableCell>
                    <TableCell width='15%'>Total</TableCell>
                    <TableCell width='6%'></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {formData.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <TextField
                          variant='standard'
                          fullWidth
                          value={item.code}
                          onChange={e => handleItemChange(index, 'code', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          variant='standard'
                          fullWidth
                          value={item.designation}
                          onChange={e => handleItemChange(index, 'designation', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          variant='standard'
                          type='number'
                          fullWidth
                          value={item.qte}
                          onChange={e => handleItemChange(index, 'qte', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          variant='standard'
                          type='number'
                          fullWidth
                          value={item.pu_ttc}
                          onChange={e => handleItemChange(index, 'pu_ttc', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          variant='standard'
                          type='number'
                          fullWidth
                          value={item.remise}
                          onChange={e => handleItemChange(index, 'remise', e.target.value)}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography className='font-bold'>{(item.total || 0).toFixed(3)}</Typography>
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size='small'
                          color='error'
                          onClick={() => {
                            const newItems = formData.items.filter((_, i) => i !== index)

                            setFormData({ ...formData, items: newItems })
                          }}
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Button size='small' startIcon={<Plus size={16} />} onClick={addItem} className='mbs-4'>
              Ajouter une ligne
            </Button>
          </Grid>

          {/* --- PIED DE PAGE --- */}
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label='Observations'
              placeholder='Notes internes ou instructions de livraison...'
              value={formData.observation}
              onChange={e => setFormData({ ...formData, observation: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box className='p-4 rounded bg-actionHover'>
              <Box className='flex justify-between mbe-2'>
                <Typography>Total Lignes:</Typography>
                <Typography className='font-bold'>{formData.items.length}</Typography>
              </Box>
              <Divider className='mbe-2' />
              <Box className='flex justify-between'>
                <Typography variant='h6'>TOTAL TTC:</Typography>
                <Typography variant='h6' color='primary' className='font-bold'>
                  {calculateGrandTotal().toFixed(3)} TND
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} className='flex justify-end gap-4'>
            <Button variant='outlined' color='secondary' startIcon={<X size={18} />} onClick={onCancel}>
              Annuler
            </Button>
            <Button variant='contained' startIcon={<Save size={18} />} onClick={handleFormSubmit}>
              Enregistrer le Bon
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default DeliveryNoteForm
