'use client'

import { useEffect, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Avatar from '@mui/material/Avatar'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'

// Icon Imports
import { ChevronDown, Building2, Store, User, MapPin } from 'lucide-react'

const UserAgencyTree = ({ userData }: { userData: any }) => {
  const [agences, setAgences] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedAgences = localStorage.getItem('tic_agences_data')

    if (storedAgences) {
      try {
        setAgences(JSON.parse(storedAgences))
      } catch (e) {
        console.error('Erreur de lecture des données agences:', e)
      }
    }

    setLoading(false)
  }, [])

  if (loading) {
    return (
      <Card className='bs-full flex items-center justify-center p-10'>
        <CircularProgress />
      </Card>
    )
  }

  return (
    <Card className='bs-full'>
      <CardHeader
        title='Mon Réseau'
        avatar={
          <Avatar
            variant='rounded'
            sx={{
              width: 42,
              height: 42,
              bgcolor: 'primary.lightOpacity',
              color: 'primary.main'
            }}
          >
            <User size={24} />
          </Avatar>
        }
        subheader={`Bienvenue, ${userData?.name || 'Utilisateur'}`}
        titleTypographyProps={{ variant: 'h5' }}
      />
      <CardContent className='flex flex-col gap-4'>
        {agences.length > 0 ? (
          agences.map((agence: any, index: number) => {
            // Calculer le nombre total de boutiques dans ce groupe
            const totalCount = (agence.principale ? 1 : 0) + (agence.depots?.length || 0)

            return (
              <Accordion
                key={index}
                defaultExpanded={index === 0}
                disableGutters
                elevation={0}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '6px !important',
                  '&:before': { display: 'none' },
                  overflow: 'hidden'
                }}
              >
                <AccordionSummary
                  expandIcon={<ChevronDown size={20} />}
                  sx={{ '&:hover': { bgcolor: 'action.hover' } }}
                >
                  <div className='flex items-center gap-3'>
                    <div
                      className='flex p-2 rounded'
                      style={{ backgroundColor: 'rgba(var(--mui-palette-primary-mainChannel), 0.12)' }}
                    >
                      <Building2 size={20} className='text-primary' />
                    </div>
                    <div className='flex flex-col'>
                      <Typography className='font-medium' variant='h6' color='text.primary'>
                        {agence.nom_agence}
                      </Typography>
                      <Typography variant='caption'>{totalCount} point(s) de vente</Typography>
                    </div>
                  </div>
                </AccordionSummary>
                <AccordionDetails className='p-0'>
                  <List disablePadding>
                    {/* 1. AFFICHAGE DE LA BOUTIQUE PRINCIPALE (Si elle existe) */}
                    {agence.principale && (
                      <ListItem
                        divider
                        className='px-5 py-3 gap-3'
                        sx={{ bgcolor: 'action.selected', borderLeft: '4px solid', borderColor: 'primary.main' }}
                      >
                        <ListItemIcon sx={{ minWidth: 'unset' }}>
                          <Store size={18} className='text-primary' />
                        </ListItemIcon>
                        <ListItemText
                          primary={agence.principale.nom}
                          primaryTypographyProps={{ variant: 'body1', fontWeight: 700 }}
                          secondary={`ID: ${agence.principale.idBtq}`}
                        />
                        <Chip label='Principal' size='small' color='primary' sx={{ fontWeight: 600, height: 20 }} />
                      </ListItem>
                    )}

                    {/* 2. AFFICHAGE DES DÉPÔTS (Enfants ou Normaux) */}
                    {agence.depots?.map((depot: any, dIndex: number) => (
                      <ListItem
                        key={dIndex}
                        divider
                        className='px-5 py-3 gap-3'
                        sx={{ '&:hover': { bgcolor: 'action.hover' }, pl: agence.principale ? 8 : 5 }}
                      >
                        <ListItemIcon sx={{ minWidth: 'unset' }}>
                          <MapPin size={16} className='text-secondary' />
                        </ListItemIcon>
                        <ListItemText
                          primary={depot.nom}
                          primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                          secondary={`ID: ${depot.idBtq}`}
                        />
                        <Chip
                          label={depot.role === 'enfant' ? 'Dépôt' : 'Indépendant'}
                          size='small'
                          variant='outlined'
                          sx={{ height: 18, fontSize: '0.65rem' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </AccordionDetails>
              </Accordion>
            )
          })
        ) : (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography color='text.secondary'>Aucun réseau détecté.</Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

export default UserAgencyTree
