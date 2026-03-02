'use client'

import { useState, useEffect, useCallback } from 'react'

import { useRouter } from 'next/navigation'

// MUI Imports
import {
  Grid,
  Tab,
  Card,
  Typography,
  Box,
  CircularProgress,
  Chip,
  Button,
  IconButton,
  Divider,
  Stack
} from '@mui/material'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'

// Icon Imports
import {
  LayoutDashboard,
  FileText,
  ShoppingBag,
  ArrowLeft,
  PackagePlus,
  RefreshCcw,
  Plus,
  Edit,
  User,
  MapPin,
  X
} from 'lucide-react'

// Sous-composants
import StockSessionTable from './StockSessionTable'
import SessionTransactions from './SessionTransactions'
import CloudSalesTable from './CloudSalesTable'
import BonSortieCreate from '../bon-sortie/BonSortieCreate'
import WinDevSyncManager from './WinDevSyncManager'

const SessionDetailsView = ({ sessionId }) => {
  // --- ÉTATS ---
  const [activeTab, setActiveTab] = useState('logistics')
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState({ session: null, bons: [], recap: null })
  const [editData, setEditData] = useState(null)
  const [creatingType, setCreatingType] = useState('Bon de Sortie')

  const router = useRouter()

  // 1. Charger les données de la session
  const fetchDetails = useCallback(async () => {
    if (!sessionId) return
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/details/${sessionId}`)
      const json = await res.json()

      if (json.success) {
        setData({ session: json.session, bons: json.bons, recap: json.recap })
      }
    } catch (err) {
      console.error('Erreur fetchDetails:', err)
    } finally {
      setLoading(false)
    }
  }, [sessionId])

  useEffect(() => {
    fetchDetails()
  }, [fetchDetails])

  // --- HANDLERS ---

  const handleTabChange = (event, newValue) => {
    if (newValue !== 'create') {
      setEditData(null)
    }

    setActiveTab(newValue)
  }

  const startCreate = type => {
    setEditData(null)
    setCreatingType(type)
    setActiveTab('create')
  }

  const handleStartEdit = bon => {
    setEditData(bon)
    setCreatingType(bon.type)
    setActiveTab('create')
  }

  const handleActionSuccess = () => {
    setEditData(null)
    setActiveTab('logistics')
    fetchDetails()
  }

  const handleActionFromChild = actionData => {
    setEditData(actionData)
    setCreatingType(actionData.type)
    setActiveTab('create')
  }

  if (loading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 20 }}>
        <CircularProgress />
      </Box>
    )

  const isSessionClosed = data.session?.status === 'Fermée'

  return (
    <TabContext value={activeTab}>
      <Grid container spacing={6}>
        {/* --- SECTION HEADER --- */}
        <Grid item xs={12}>
          <Card sx={{ p: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
            <Box display='flex' justifyContent='space-between' alignItems='center' flexWrap='wrap' gap={4}>
              <Stack direction='row' spacing={4} alignItems='center'>
                <Button
                  variant='tonal'
                  color='secondary'
                  onClick={() => router.back()}
                  startIcon={<ArrowLeft size={18} />}
                  size='small'
                >
                  Retour
                </Button>
                <Box>
                  <Typography variant='h4' fontWeight='800' color='primary'>
                    Session #{data.session?.numero}
                  </Typography>
                  <Stack direction='row' spacing={3} sx={{ mt: 1 }}>
                    <Box display='flex' alignItems='center' gap={1}>
                      <MapPin size={14} color='gray' />
                      <Typography variant='body2' fontWeight='600'>
                        Dépôt: {data.session?.idBtq}
                      </Typography>
                    </Box>
                    <Box display='flex' alignItems='center' gap={1}>
                      <User size={14} color='gray' />
                      <Typography variant='body2' fontWeight='600'>
                        Agent: {data.session?.caissier}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Stack>

              <Stack direction='row' spacing={3} alignItems='center'>
                {!isSessionClosed && data.session?.idBtq && <WinDevSyncManager idBtq={data.session.idBtq} />}
                <Chip
                  label={data.session?.status?.toUpperCase()}
                  color={isSessionClosed ? 'error' : 'success'}
                  variant='filled'
                  sx={{ fontWeight: '900', height: 40, px: 2 }}
                />
              </Stack>
            </Box>
          </Card>
        </Grid>

        {/* --- BARRE DES ONGLETS --- */}
        <Grid item xs={12}>
          <Box sx={{ bgcolor: 'background.paper', borderRadius: 1, border: '1px solid', borderColor: 'divider' }}>
            <TabList
              onChange={handleTabChange}
              variant='scrollable'
              scrollButtons='auto'
              sx={{ px: 2, '& .MuiTab-root': { py: 4 } }}
            >
              <Tab
                value='logistics'
                label={`Documents (${data.bons.length})`}
                icon={<FileText size={20} />}
                iconPosition='start'
              />

              {/* FIX : Onglet 'create' ajouté ici pour éviter l'erreur MUI */}
              {(activeTab === 'create' || editData) && (
                <Tab
                  value='create'
                  label={editData?._id ? 'Modifier Document' : 'Nouveau Bon'}
                  icon={editData?._id ? <Edit size={20} /> : <Plus size={20} />}
                  iconPosition='start'
                  sx={{ color: 'primary.main', fontWeight: 'bold' }}
                />
              )}

              <Tab value='inventory' label='État de Stock' icon={<LayoutDashboard size={20} />} iconPosition='start' />
              <Tab value='sales' label='Ventes Cloud' icon={<ShoppingBag size={20} />} iconPosition='start' />
            </TabList>
          </Box>
        </Grid>

        {/* --- CONTENU DES PANELS --- */}
        <Grid item xs={12}>
          {/* 1. Liste des documents */}
          <TabPanel value='logistics' sx={{ p: 0 }}>
            <Card sx={{ border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
              {!isSessionClosed && (
                <Box
                  sx={{
                    p: 4,
                    display: 'flex',
                    gap: 3,
                    bgcolor: 'action.hover',
                    borderBottom: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  <Button
                    variant='contained'
                    startIcon={<PackagePlus size={18} />}
                    onClick={() => startCreate('Bon de Sortie')}
                  >
                    Nouvelle Sortie (BS)
                  </Button>
                  <Button
                    variant='contained'
                    color='warning'
                    startIcon={<RefreshCcw size={18} />}
                    onClick={() => startCreate('Bon de Retour')}
                  >
                    Nouveau Retour (BR)
                  </Button>
                </Box>
              )}
              <SessionTransactions bons={data.bons} onEdit={handleStartEdit} isLocked={isSessionClosed} />
            </Card>
          </TabPanel>

          {/* 2. Création / Édition */}
          <TabPanel value='create' sx={{ p: 0 }}>
            <Card sx={{ border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
              <Box
                sx={{
                  p: 4,
                  bgcolor: 'action.hover',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <Typography variant='h6' fontWeight='700'>
                  {editData?._id ? `Édition : ${editData.numero}` : `Saisie ${creatingType}`}
                </Typography>
                <IconButton onClick={() => setActiveTab('logistics')}>
                  <X />
                </IconButton>
              </Box>
              <Divider />
              <Box sx={{ p: 6 }}>
                <BonSortieCreate
                  editModeData={editData}
                  onSuccess={handleActionSuccess}
                  overrideType={creatingType}
                  fixedSession={data.session}
                  sessionId={sessionId}
                />
              </Box>
            </Card>
          </TabPanel>

          {/* 3. Stock */}
          <TabPanel value='inventory' sx={{ p: 0 }}>
            <StockSessionTable
              specificSession={data.session}
              onAction={handleActionFromChild}
              onEdit={handleStartEdit}
              isLocked={isSessionClosed}
            />
          </TabPanel>

          {/* 4. Ventes Cloud */}
          <TabPanel value='sales' sx={{ p: 0 }}>
            <Card sx={{ border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
              <CloudSalesTable session={data.session} />
            </Card>
          </TabPanel>

          {/* 5. Configuration */}
        </Grid>
      </Grid>
    </TabContext>
  )
}

export default SessionDetailsView
