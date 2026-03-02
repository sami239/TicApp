'use client'

import { useEffect, useState } from 'react'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Divider,
  Box,
  Chip,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material'
import {
  User,
  Database,
  RefreshCw,
  ChevronDown,
  Building2,
  Truck,
  MapPin,
  Fingerprint,
  Phone,
  Globe,
  Briefcase
} from 'lucide-react'

const UnifiedDashboardView = ({ userData }: { userData: any }) => {
  const [mounted, setMounted] = useState(false)
  const [fullLocalStorageData, setFullLocalStorageData] = useState<any>(null)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tic_user_data')

    if (stored) setFullLocalStorageData(JSON.parse(stored))
  }, [])

  if (!mounted) return null

  const displayData = fullLocalStorageData || userData
  const profile = displayData?.profile_info

  return (
    <Grid container spacing={6}>
      {/* --- 1. EN-TÊTE RÉSUMÉ (PROFIL & UTILISATEUR) --- */}
      <Grid item xs={12}>
        <Card
          sx={{
            background: 'linear-gradient(135deg, #7367F0 0%, #a49cf5 100%)',
            color: 'white',
            boxShadow: '0 4px 20px 0 rgba(115, 103, 240, 0.4)'
          }}
        >
          <CardContent sx={{ py: '30px !important' }}>
            <Box display='flex' justifyContent='space-between' alignItems='center' flexWrap='wrap' gap={4}>
              <Box display='flex' alignItems='center' gap={4}>
                <Avatar
                  src={profile?.urllogo}
                  sx={{
                    width: 80,
                    height: 80,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    border: '3px solid rgba(255,255,255,0.3)'
                  }}
                >
                  <User size={40} />
                </Avatar>
                <Box>
                  <Typography variant='h4' color='inherit' fontWeight='800'>
                    {profile?.profile_name || 'Entreprise'}
                  </Typography>
                  <Typography variant='body1' sx={{ opacity: 0.9, display: 'flex', alignItems: 'center', gap: 1 }}>
                    Connecté en tant que : <strong>{displayData?.user_info?.username}</strong>
                  </Typography>
                  <Typography variant='caption' sx={{ opacity: 0.7, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <MapPin size={14} /> {displayData?.user_info?.selected_btq_name} (ID:{' '}
                    {displayData?.user_info?.selected_idBtq})
                  </Typography>
                </Box>
              </Box>

              <Box display='flex' flexDirection='column' alignItems='flex-end' gap={2}>
                <Box display='flex' gap={2}>
                  <Chip
                    label={displayData?.user_info?.selected_type?.toUpperCase()}
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 'bold' }}
                  />
                  <Chip
                    icon={<RefreshCw size={14} color='white' />}
                    label={`Sync: ${new Date(displayData?.sync_info?.synced_at).toLocaleTimeString()}`}
                    sx={{ bgcolor: 'rgba(40, 199, 111, 0.9)', color: 'white' }}
                  />
                </Box>
                <Typography variant='caption' sx={{ opacity: 0.8 }}>
                  Session Cloud : {displayData?.sync_info?.session_id}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* --- 2. DÉTAILS DU PROFIL (MF, CONTACT, ADRESSE) --- */}
      <Grid item xs={12}>
        <Grid container spacing={6}>
          {/* Carte Matricule Fiscal */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar variant='rounded' sx={{ bgcolor: 'error.lightOpacity', color: 'error.main' }}>
                  <Fingerprint size={24} />
                </Avatar>
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Matricule Fiscal
                  </Typography>
                  <Typography variant='h6' fontWeight='700'>
                    {profile?.mf || 'Non renseigné'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Carte Contact */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar variant='rounded' sx={{ bgcolor: 'success.lightOpacity', color: 'success.main' }}>
                  <Phone size={24} />
                </Avatar>
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Contact & Support
                  </Typography>
                  <Typography variant='h6' fontWeight='700'>
                    {profile?.contact || 'N/A'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Carte Ville/Localisation */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar variant='rounded' sx={{ bgcolor: 'info.lightOpacity', color: 'info.main' }}>
                  <Globe size={24} />
                </Avatar>
                <Box>
                  <Typography variant='caption' color='text.secondary'>
                    Localisation
                  </Typography>
                  <Typography variant='h6' fontWeight='700'>
                    {profile?.ville || 'N/A'}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>

      {/* --- 3. INFOS COMPLÉMENTAIRES PROFIL --- */}
      <Grid item xs={12} md={5}>
        <Card sx={{ height: '100%' }}>
          <CardHeader title='Informations Commerciales' avatar={<Briefcase size={20} />} />
          <Divider />
          <CardContent>
            <Box className='flex flex-col gap-4'>
              <Box display='flex' justifyContent='space-between'>
                <Typography color='text.secondary'>Activité :</Typography>
                <Typography fontWeight='600'>{profile?.activite || 'Général'}</Typography>
              </Box>
              <Box display='flex' justifyContent='space-between'>
                <Typography color='text.secondary'>Email :</Typography>
                <Typography fontWeight='600'>{profile?.email || 'N/A'}</Typography>
              </Box>
              <Box display='flex' justifyContent='space-between'>
                <Typography color='text.secondary'>Site Web :</Typography>
                <Typography color='primary'>{profile?.siteweb || 'N/A'}</Typography>
              </Box>
              <Divider />
              <Box>
                <Typography color='text.secondary' gutterBottom>
                  Adresse complète :
                </Typography>
                <Typography variant='body2'>{profile?.adresse || 'Aucune adresse enregistrée'}</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* --- 4. ARBORESCENCE DES AGENCES (MODIFIÉE) --- */}
      <Grid item xs={12} md={7}>
        <Card sx={{ height: '100%' }}>
          <CardHeader
            title='Structure du Réseau'
            subheader='Agences et dépôts rattachés'
            avatar={<Building2 size={20} />}
          />
          <Divider />
          <CardContent sx={{ maxHeight: '400px', overflowY: 'auto' }}>
            {displayData?.agences?.map((agence: any) => (
              <Accordion
                key={agence.id_agence}
                sx={{ mb: 2, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}
              >
                <AccordionSummary expandIcon={<ChevronDown />}>
                  <Typography fontWeight='600'>{agence.nom_agence}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ bgcolor: 'action.hover' }}>
                  {agence.principale && (
                    <Box
                      sx={{
                        p: 2,
                        mb: 2,
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        borderLeft: '4px solid #28c76f',
                        display: 'flex',
                        justifyContent: 'space-between'
                      }}
                    >
                      <Typography variant='body2' fontWeight='700'>
                        {agence.principale.nom}
                      </Typography>
                      <Chip label='Principal' size='small' color='success' variant='tonal' />
                    </Box>
                  )}
                  <Box className='flex flex-wrap gap-2'>
                    {agence.depots?.map((dep: any) => (
                      <Chip
                        key={dep.idBtq}
                        label={dep.nom}
                        size='small'
                        variant='outlined'
                        icon={<Truck size={14} />}
                      />
                    ))}
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </CardContent>
        </Card>
      </Grid>

      {/* --- 5. INSPECTEUR JSON (DÉBUG) --- */}
      <Grid item xs={12}>
        <Card>
          <Accordion>
            <AccordionSummary expandIcon={<ChevronDown />}>
              <Box display='flex' alignItems='center' gap={2}>
                <Database size={18} />
                <Typography fontWeight='600'>Données Brutes (Développement)</Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <Box
                component='pre'
                sx={{
                  p: 4,
                  bgcolor: '#1e1e1e',
                  color: '#4ec9b0',
                  borderRadius: 1,
                  overflow: 'auto',
                  fontSize: '0.85rem',
                  maxHeight: '300px'
                }}
              >
                {JSON.stringify(displayData, null, 2)}
              </Box>
            </AccordionDetails>
          </Accordion>
        </Card>
      </Grid>
    </Grid>
  )
}

export default UnifiedDashboardView
