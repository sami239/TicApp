'use client'

import { useRef, useState, useEffect } from 'react'

import { useParams, useRouter } from 'next/navigation'

import { styled } from '@mui/material/styles'
import {
  Badge,
  Avatar,
  Popper,
  Fade,
  Paper,
  ClickAwayListener,
  MenuList,
  Typography,
  Divider,
  MenuItem,
  Button,
  Chip,
  Box
} from '@mui/material'
import Cookies from 'js-cookie'

import { useSettings } from '@core/hooks/useSettings'
import { getLocalizedUrl } from '@/utils/i18n'

const BadgeContentSpan = styled('span')({
  width: 10,
  height: 10,
  borderRadius: '50%',
  cursor: 'pointer',
  backgroundColor: 'var(--mui-palette-success-main)',
  boxShadow: '0 0 0 2px var(--mui-palette-background-paper)'
})

const UserDropdown = () => {
  const [open, setOpen] = useState(false)
  const [userData, setUserData] = useState(null)
  const anchorRef = useRef(null)
  const router = useRouter()
  const { settings } = useSettings()
  const { lang: locale } = useParams()

  // --- RÉCUPÉRATION DES DONNÉES SÉCURISÉE ---
  useEffect(() => {
    const loadUserData = () => {
      // 1. On essaie d'abord le LocalStorage (Indispensable pour les gros profils comme Wajdi)
      const localData = localStorage.getItem('tic_user_data')

      if (localData) {
        try {
          setUserData(JSON.parse(localData))

          return // On a trouvé les données, on s'arrête là
        } catch (e) {
          console.error('Erreur parsing localStorage', e)
        }
      }

      // 2. Fallback sur le cookie si le localStorage est vide
      const sessionCookie = Cookies.get('tic_session')

      if (sessionCookie) {
        try {
          setUserData(JSON.parse(decodeURIComponent(sessionCookie)))
        } catch (e) {
          console.error('Erreur parsing cookie', e)
        }
      }
    }

    loadUserData()
  }, [])

  const handleDropdownOpen = () => setOpen(prev => !prev)

  const handleDropdownClose = (event, url) => {
    if (url) router.push(getLocalizedUrl(url, locale))
    if (anchorRef.current && anchorRef.current.contains(event?.target)) return
    setOpen(false)
  }

  const handleLogout = () => {
    Cookies.remove('tic_session')
    localStorage.removeItem('tic_user_data')
    localStorage.removeItem('selected_idBtq')
    localStorage.removeItem('active_session_id')
    localStorage.removeItem('tic_agences_data')
    router.push(getLocalizedUrl('/login', locale))
  }

  return (
    <>
      <Badge
        ref={anchorRef}
        overlap='circular'
        badgeContent={<BadgeContentSpan onClick={handleDropdownOpen} />}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        className='mis-2'
      >
        <Avatar
          ref={anchorRef}
          onClick={handleDropdownOpen}
          className='cursor-pointer bs-[38px] is-[38px]'
          src={userData?.user?.avatar || ''}
          alt={userData?.user?.name}
        />
      </Badge>
      <Popper
        open={open}
        transition
        disablePortal
        placement='bottom-end'
        anchorEl={anchorRef.current}
        className='min-is-[280px] !mbs-3 z-[1]'
      >
        {({ TransitionProps, placement }) => (
          <Fade {...TransitionProps} style={{ transformOrigin: placement === 'bottom-end' ? 'right top' : 'left top' }}>
            <Paper className={settings.skin === 'bordered' ? 'border shadow-none' : 'shadow-lg'}>
              <ClickAwayListener onClickAway={e => handleDropdownClose(e)}>
                <MenuList>
                  {/* IDENTITÉ */}
                  <div className='flex items-center plb-3 pli-6 gap-3'>
                    <Avatar src={userData?.user?.avatar || ''} />
                    <div className='flex items-start flex-col'>
                      <Typography className='font-bold' color='text.primary'>
                        {userData?.user?.name || 'Chargement...'}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        ID: {userData?.user?.id || 'N/A'}
                      </Typography>
                    </div>
                  </div>

                  <Divider />

                  {/* POINT DE VENTE (Détails Wajdi) */}
                  <Box sx={{ px: 5, py: 3 }}>
                    <Typography variant='overline' sx={{ fontWeight: 800, color: 'primary.main', lineHeight: 1 }}>
                      Point de Vente Actif
                    </Typography>
                    <Typography variant='body2' sx={{ fontWeight: 700, mt: 1 }}>
                      {userData?.user_info?.selected_btq_name || 'Aucun sélectionné'}
                    </Typography>
                    <Box display='flex' gap={2} mt={1.5}>
                      <Chip
                        label={`ID: ${userData?.user_info?.selected_idBtq}`}
                        size='small'
                        color='primary'
                        variant='tonal'
                      />
                      <Chip
                        label={userData?.user_info?.selected_type}
                        size='small'
                        variant='outlined'
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </Box>
                  </Box>

                  <Divider />

                  {/* MENU ITEMS */}
                  {/* --- OPTIONS DE MENU --- */}
                  <MenuItem className='mli-2 gap-3' onClick={e => handleDropdownClose(e, '/dashboards/crm')}>
                    <i className='tabler-layout-dashboard text-[22px]' />
                    <Typography color='text.primary'>Tableau de Bord</Typography>
                  </MenuItem>

                  <MenuItem className='mli-2 gap-3' onClick={e => handleDropdownClose(e, '/pages/user-profile')}>
                    <i className='tabler-user text-[22px]' />
                    <Typography color='text.primary'>Mon Profil</Typography>
                  </MenuItem>

                  <MenuItem className='mli-2 gap-3' onClick={e => handleDropdownClose(e, '/pages/account-settings')}>
                    <i className='tabler-settings text-[22px]' />
                    <Typography color='text.primary'>Paramètres</Typography>
                  </MenuItem>

                  {/* SYNCHRO INFO */}
                  {userData?.sync_info?.synced_at && (
                    <Box sx={{ px: 5, py: 2, bgcolor: 'action.hover', my: 1 }}>
                      <Typography variant='caption' display='flex' alignItems='center' gap={2}>
                        <i className='tabler-refresh text-[14px]' />
                        Dernière Sync: {new Date(userData.sync_info.synced_at).toLocaleTimeString()}
                      </Typography>
                    </Box>
                  )}

                  <Divider />

                  <div className='flex items-center plb-2 pli-3'>
                    <Button
                      fullWidth
                      variant='contained'
                      color='error'
                      size='small'
                      onClick={handleLogout}
                      startIcon={<i className='tabler-logout' />}
                    >
                      Déconnexion
                    </Button>
                  </div>
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Fade>
        )}
      </Popper>
    </>
  )
}

export default UserDropdown
