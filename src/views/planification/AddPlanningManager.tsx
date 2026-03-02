'use client'

import { useState, useEffect, useCallback } from 'react'

import {
  Grid,
  Card,
  Typography,
  Box,
  Avatar,
  Divider,
  MenuItem,
  IconButton,
  Chip,
  CircularProgress,
  Backdrop,
  CardContent
} from '@mui/material'

import CustomTextField from '@core/components/mui/TextField'
import { fetchPlanningDashboard, autoSavePlanning } from '@/app/server/actions/planification'

const daysMap = [
  { label: 'LUNDI', short: 'L', color: 'error' },
  { label: 'MARDI', short: 'M', color: 'success' },
  { label: 'MERCREDI', short: 'M', color: 'primary' },
  { label: 'JEUDI', short: 'J', color: 'info' },
  { label: 'VENDREDI', short: 'V', color: 'warning' },
  { label: 'SAMEDI', short: 'S', color: 'secondary' },
  { label: 'DIMANCHE', short: 'D', color: 'dark' }
]

const AddPlanningManager = () => {
  // --- States ---
  const [mounted, setMounted] = useState(false) // ✅ Pour fixer l'erreur d'hydratation
  const [boutiques, setBoutiques] = useState<any[]>([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [activeDay, setActiveDay] = useState(1)
  const [loading, setLoading] = useState(true)

  const [summary, setSummary] = useState<any[]>([])
  const [allClients, setAllClients] = useState<any[]>([])
  const [currentDayList, setCurrentDayList] = useState<any[]>([])
  const [totalCount, setTotalCount] = useState(0)

  const [selectedSector, setSelectedSector] = useState('')
  const [selectedClientId, setSelectedClientId] = useState('')

  const getClientId = (c: any) => String(c.code_client || c.contact1 || c.refClient || '').trim()

  // --- 1. Initialisation (Client Side Only) ---
  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tic_user_data')

    if (stored) {
      try {
        const userData = JSON.parse(stored)

        // ✅ CORRECTION : Extraction correcte des boutiques (Principale + Dépôts)
        // userData n'est pas un tableau, c'est un objet qui contient une propriété "agences"
        const allBtqs: any[] = []

        if (userData.agences) {
          userData.agences.forEach((ag: any) => {
            if (ag.principale) allBtqs.push(ag.principale)
            if (ag.depots) allBtqs.push(...ag.depots)
          })
        }

        setBoutiques(allBtqs)

        if (allBtqs.length > 0) {
          setSelectedBtq(allBtqs[0].idBtq.trim())
        }
      } catch (e) {
        console.error('Erreur parsing tic_user_data', e)
      }
    }
  }, [])

  // --- 2. Chargement des données ---
  const loadData = useCallback(async () => {
    if (!selectedBtq) return
    setLoading(true)

    try {
      const data = await fetchPlanningDashboard(selectedBtq, activeDay)

      if (data) {
        setSummary(data.summary || [])
        setTotalCount(data.totalCount || 0)
        setAllClients(data.allClients || [])
        setCurrentDayList(data.currentDayClients || [])
      }
    } finally {
      setLoading(false)
    }
  }, [selectedBtq, activeDay])

  useEffect(() => {
    if (mounted && selectedBtq) loadData()
  }, [mounted, selectedBtq, activeDay, loadData])

  // --- 3. Sauvegarde automatique ---
  const triggerSave = async (newList: any[]) => {
    setLoading(true)
    const success = await autoSavePlanning(selectedBtq, activeDay, newList)

    if (success) {
      const data = await fetchPlanningDashboard(selectedBtq, activeDay)

      if (data) setSummary(data.summary || [])
    }

    setLoading(false)
  }

  // --- Handlers ---
  const handleAddSector = (sector: string) => {
    if (!sector) return
    const sectorClients = allClients.filter(c => c.Ville === sector)
    const existingIds = new Set(currentDayList.map(c => getClientId(c)))

    const toAdd = sectorClients.filter(c => {
      const id = getClientId(c)

      return id && !existingIds.has(id)
    })

    if (toAdd.length > 0) {
      const newList = [...currentDayList, ...toAdd]

      setCurrentDayList(newList)
      triggerSave(newList)
    }

    setSelectedSector('')
  }

  const handleAddSingle = (id: string) => {
    if (!id) return

    if (currentDayList.find(c => getClientId(c) === id)) {
      alert('Ce client est déjà dans la liste.')

      return
    }

    const client = allClients.find(c => getClientId(c) === id)

    if (client) {
      const newList = [...currentDayList, client]

      setCurrentDayList(newList)
      triggerSave(newList)
    }

    setSelectedClientId('')
  }

  const handleRemove = (client: any) => {
    const idToRemove = getClientId(client)

    if (!idToRemove) return
    const newList = currentDayList.filter(item => getClientId(item) !== idToRemove)

    setCurrentDayList(newList)
    triggerSave(newList)
  }

  const sectors = Array.from(new Set(allClients.map(c => c.Ville).filter(Boolean)))

  // ✅ Empêcher le rendu flash/erreur avant le montage client
  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Backdrop open={loading} sx={{ zIndex: theme => theme.zIndex.drawer + 1, color: '#fff' }}>
        <CircularProgress color='inherit' />
      </Backdrop>

      <Grid item xs={12} md={4} lg={3}>
        <Card sx={{ p: 0 }}>
          <Box className='p-5 flex flex-col gap-4'>
            <Typography variant='h6' fontWeight={700}>
              TOURNEE PAR JOUR
            </Typography>
            <CustomTextField select fullWidth value={selectedBtq} onChange={e => setSelectedBtq(e.target.value)}>
              {boutiques.map((b, i) => (
                <MenuItem key={i} value={b.idBtq.trim()}>
                  {b.nom}
                </MenuItem>
              ))}
            </CustomTextField>
          </Box>
          <Divider />
          {daysMap.map((day, i) => {
            const count = summary.find(s => s.day === i + 1)?.count || 0
            const active = activeDay === i + 1

            return (
              <Box
                key={i}
                onClick={() => setActiveDay(i + 1)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  p: 4,
                  cursor: 'pointer',
                  bgcolor: active ? 'action.selected' : 'transparent',

                  '&:hover': { bgcolor: 'action.hover' }
                }}
              >
                <Avatar
                  variant='rounded'
                  sx={{ bgcolor: `${day.color}.main`, color: '#fff', mr: 3, width: 32, height: 32 }}
                >
                  {day.short}
                </Avatar>
                <Typography sx={{ flexGrow: 1, fontWeight: 500, fontSize: '0.85rem' }}>{day.label}</Typography>
                <Chip
                  label={`${count} / ${totalCount}`}
                  size='small'
                  variant='tonal'
                  color={active ? (day.color as any) : 'default'}
                />
              </Box>
            )
          })}
        </Card>
      </Grid>

      <Grid item xs={12} md={8} lg={9}>
        <Card>
          <Box className='p-5 border-be'>
            <Typography variant='h5' fontWeight={700}>
              PLANIFICATIONS
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              Tournée du {daysMap[activeDay - 1].label}
            </Typography>
          </Box>
          <CardContent>
            <Grid container spacing={4} sx={{ mb: 6, p: 4, bgcolor: 'action.hover', borderRadius: 1 }}>
              <Grid item xs={12} sm={6}>
                <CustomTextField
                  select
                  fullWidth
                  label='AJOUTER PAR SECTEUR'
                  value={selectedSector}
                  onChange={e => handleAddSector(e.target.value)}
                >
                  <MenuItem value=''>Choisir un secteur...</MenuItem>
                  {sectors.map((s: any, idx) => (
                    <MenuItem key={idx} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <CustomTextField
                  select
                  fullWidth
                  label='AJOUTER UN CLIENT'
                  value={selectedClientId}
                  onChange={e => handleAddSingle(e.target.value)}
                >
                  <MenuItem value=''>Choisir un client...</MenuItem>
                  {allClients
                    .filter(c => !currentDayList.find(curr => getClientId(curr) === getClientId(c)))
                    .map((c: any, idx) => (
                      <MenuItem key={idx} value={getClientId(c)}>
                        {c.nom}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Grid>
            </Grid>

            <Box className='overflow-x-auto' sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--mui-palette-action-hover)', textAlign: 'left' }}>
                    <th style={{ padding: '12px', fontSize: '0.75rem', fontWeight: 600 }}>ID</th>
                    <th style={{ padding: '12px', fontSize: '0.75rem', fontWeight: 600 }}>NOM CLIENT</th>
                    <th style={{ padding: '12px', fontSize: '0.75rem', fontWeight: 600 }}>SECTEUR</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDayList.map((client, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--mui-palette-divider)' }}>
                      <td style={{ padding: '12px', fontSize: '0.85rem' }}>{getClientId(client)}</td>
                      <td style={{ padding: '12px', fontSize: '0.85rem', fontWeight: 600 }}>{client.nom}</td>
                      <td style={{ padding: '12px' }}>
                        <Chip label={client.Ville || 'N/A'} size='small' variant='outlined' />
                      </td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>
                        <IconButton size='small' color='error' onClick={() => handleRemove(client)}>
                          <i className='tabler-trash' />
                        </IconButton>
                      </td>
                    </tr>
                  ))}
                  {currentDayList.length === 0 && !loading && (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: '40px' }}>
                        Aucun client planifié.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default AddPlanningManager
