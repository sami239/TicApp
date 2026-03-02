'use client'

import { useEffect, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'

// Icons Imports
import { Building2, ChevronDown, MapPin, Store } from 'lucide-react'

// Interface pour TypeScript
interface Props {
  agences?: any[]
}

const AgencyContext = ({ agences = [] }: Props) => {
  const [mounted, setMounted] = useState(false)
  const [activeBtq, setActiveBtq] = useState<any>(null)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [allSelectableBtqs, setAllSelectableBtqs] = useState<any[]>([])

  useEffect(() => {
    setMounted(true)

    // 1. Mise à plat de la nouvelle structure (Principale + Dépôts)
    const flatList: any[] = []

    agences.forEach((group: any) => {
      // Ajouter la principale
      if (group.principale) {
        flatList.push({
          ...group.principale,
          agence_nom: group.nom_agence
        })
      }

      // Ajouter les dépôts
      if (group.depots && group.depots.length > 0) {
        group.depots.forEach((dep: any) => {
          flatList.push({
            ...dep,
            agence_nom: group.nom_agence
          })
        })
      }
    })

    setAllSelectableBtqs(flatList)

    // 2. Identifier le dépôt actif via localStorage
    const selectedId = localStorage.getItem('selected_idBtq')
    const current = flatList.find((b: any) => String(b.idBtq) === String(selectedId)) || flatList[0]

    setActiveBtq(current)
  }, [agences])

  const handleSwitch = (btq: any) => {
    localStorage.setItem('selected_idBtq', btq.idBtq)
    setActiveBtq(btq)
    setAnchorEl(null)

    // On recharge pour que tous les composants (Context, Tree, API) se mettent à jour
    window.location.reload()
  }

  if (!mounted || !activeBtq) return null

  return (
    <Card
      sx={{
        mb: 6,
        border: '1px solid',
        borderColor: 'primary.main',
        bgcolor: 'primary.lightOpacity',
        borderRadius: '8px',
        boxShadow: '0 4px 18px 0 rgba(115, 103, 240, 0.12)'
      }}
    >
      <CardContent sx={{ py: '12px !important' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}>
          {/* Section Infos Gauche */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Avatar
              variant='rounded'
              sx={{
                bgcolor: 'primary.main',
                width: 48,
                height: 48,
                boxShadow: '0 2px 6px 0 rgba(115, 103, 240, 0.3)'
              }}
            >
              <Building2 size={24} color='white' />
            </Avatar>
            <Box>
              <Typography
                variant='caption'
                sx={{
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  color: 'primary.main',
                  letterSpacing: '1px'
                }}
              >
                Dépôt Actif
              </Typography>
              <Typography variant='h5' sx={{ fontWeight: 700, color: 'text.primary' }}>
                {activeBtq.nom}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <MapPin size={14} className='text-secondary' />
                <Typography variant='caption' sx={{ fontWeight: 500 }}>
                  {activeBtq.agence_nom}{' '}
                  <Box component='span' sx={{ color: 'text.disabled', ml: 1 }}>
                    (ID: {activeBtq.idBtq})
                  </Box>
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Bouton de changement Droite */}
          <Box>
            <Button
              variant='contained'
              color='primary'
              size='small'
              endIcon={<ChevronDown size={16} />}
              onClick={e => setAnchorEl(e.currentTarget)}
              startIcon={<Store size={18} />}
              sx={{
                borderRadius: '6px',
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: 'none'
              }}
            >
              Changer de point de vente
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              PaperProps={{
                sx: {
                  mt: 2,
                  minWidth: 220,
                  boxShadow: '0 4px 18px 0 rgba(15, 20, 34, 0.15)',
                  borderRadius: '8px'
                }
              }}
            >
              {allSelectableBtqs.map(btq => (
                <MenuItem
                  key={btq.idBtq}
                  onClick={() => handleSwitch(btq)}
                  selected={String(btq.idBtq) === String(activeBtq.idBtq)}
                  sx={{
                    py: 2,
                    mx: 1,
                    borderRadius: '6px',
                    '&.Mui-selected': { bgcolor: 'primary.lightOpacity', color: 'primary.main' }
                  }}
                >
                  <Box>
                    <Typography variant='body2' sx={{ fontWeight: 600 }}>
                      {btq.nom}
                    </Typography>
                    <Typography variant='caption' color='text.disabled'>
                      {btq.agence_nom}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default AgencyContext
