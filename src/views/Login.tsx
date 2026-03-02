'use client'

import { useState, useEffect, useCallback } from 'react'

import { useRouter, useParams } from 'next/navigation'

import useMediaQuery from '@mui/material/useMediaQuery'
import { styled, useTheme } from '@mui/material/styles'
import { Typography, IconButton, InputAdornment, Button, Alert, CircularProgress, Box, Avatar } from '@mui/material'
import classnames from 'classnames'
import Cookies from 'js-cookie'

import Logo from '@components/layout/shared/Logo'
import CustomTextField from '@core/components/mui/TextField'
import { useImageVariant } from '@core/hooks/useImageVariant'
import { useSettings } from '@core/hooks/useSettings'
import SyncLoader from '././pages/auth/SyncLoader'

const LoginIllustration = styled('img')(({ theme }) => ({
  zIndex: 2,
  blockSize: 'auto',
  maxBlockSize: 680,
  maxInlineSize: '100%',
  margin: theme.spacing(12),
  [theme.breakpoints.down(1536)]: { maxBlockSize: 550 },
  [theme.breakpoints.down('lg')]: { maxBlockSize: 450 }
}))

const MaskImg = styled('img')({
  blockSize: 'auto',
  maxBlockSize: 355,
  inlineSize: '100%',
  position: 'absolute',
  insetBlockEnd: 0,
  zIndex: -1
})

const LoginV2 = ({ mode }: { mode: any }) => {
  const [mounted, setMounted] = useState(false)
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const [syncing, setSyncing] = useState(false)
  const [syncComplete, setSyncComplete] = useState(false)
  const [syncMessage, setSyncMessage] = useState('')
  const [isSelectingBtq, setIsSelectingBtq] = useState(false)
  const [agencyBoutiques, setAgencyBoutiques] = useState<any[]>([])
  const [fullLoginResponse, setFullLoginResponse] = useState<any>(null)

  const router = useRouter()
  const params = useParams()
  const { settings } = useSettings()
  const theme = useTheme()
  const hidden = useMediaQuery(theme.breakpoints.down('md'))
  const lang = params.lang || 'en'

  useEffect(() => {
    setMounted(true)
  }, [])

  const authBackground = useImageVariant(mode, '/images/pages/auth-mask-light.png', '/images/pages/auth-mask-dark.png')

  const characterIllustration = useImageVariant(
    mode,
    '/images/illustrations/auth/v2-login-light.png',
    '/images/illustrations/auth/v2-login-dark.png'
  )

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const response = await fetch('https://tictaac.pro/Api_Login_ticapp/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })

      const data = await response.json()

      if (data.status === true) {
        // Save the full response data
        setFullLoginResponse(data)
        const groups = data.agences || []

        // Filter only real agencies (excluding independent group where id_agence === '0')
        const realAgencies = groups.filter((g: any) => g.id_agence !== '0')

        // Find the independent group if it exists
        const independentGroup = groups.find((g: any) => g.id_agence === '0')
        const independentDepots = independentGroup ? independentGroup.depots : []

        // LOGIC 1: If there's ONLY ONE agency, login directly
        if (realAgencies.length === 1) {
          const onlyBtqId = realAgencies[0].principale.idBtq

          startImportation(onlyBtqId, data)

          return
        }

        // LOGIC 2: If there are multiple agencies, show only agencies
        if (realAgencies.length > 1) {
          // Store only agencies for UI display
          setAgencyBoutiques(realAgencies)
          setIsSelectingBtq(true)
          setLoading(false)

          return
        }

        // LOGIC 3: If there are NO agencies but only independent depots
        if (realAgencies.length === 0 && independentDepots.length > 0) {
          // If only ONE independent depot, login directly
          if (independentDepots.length === 1) {
            const onlyBtqId = independentDepots[0].idBtq

            startImportation(onlyBtqId, data)

            return
          }

          // If multiple independent depots, show only independent depots
          setAgencyBoutiques([independentGroup]) // Pass as array with one group
          setIsSelectingBtq(true)
          setLoading(false)

          return
        }

        // Fallback: No agencies or depots found
        setError('Aucun dépôt disponible')
        setLoading(false)
      } else {
        setError(data.message || 'Identifiants incorrects')
        setLoading(false)
      }
    } catch (err) {
      setError('Erreur serveur de connexion')
      setLoading(false)
    }
  }

  // --- Dans votre composant LoginV2.tsx, fonction startImportation ---

  const startImportation = async (idBtq: string, loginData: any) => {
    setIsSelectingBtq(false)
    setSyncing(true)
    setSyncComplete(false)
    setSyncMessage('Synchronisation du profil et du catalogue...')

    try {
      const response = await fetch('http://localhost:5000/api/sync/import-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idBtq })
      })

      const result = await response.json()

      if (result.success) {
        // On prépare l'objet final avec les infos de profil
        const sessionData = {
          ...loginData,
          user_info: {
            username: username,
            selected_idBtq: idBtq,
            selected_btq_name: getSelectedBtqName(idBtq, loginData.agences),
            selected_type: getSelectedBtqType(idBtq, loginData.agences)
          },

          // ✅ AJOUT DES DONNÉES DE PROFIL (Matricule Fiscal, etc.)
          profile_info: result.config,

          sync_info: {
            session_id: result.sessionID,
            synced_at: new Date().toISOString()
          }
        }

        // SAUVEGARDE DANS LE LOCALSTORAGE
        localStorage.setItem('tic_agences_data', JSON.stringify(loginData.agences))
        localStorage.setItem('selected_idBtq', idBtq)
        localStorage.setItem('active_session_id', String(result.sessionID))

        // L'objet complet contenant sync_info et profile_info
        localStorage.setItem('tic_user_data', JSON.stringify(sessionData))

        // Cookie pour le SSR
        Cookies.set('tic_session', JSON.stringify(sessionData), {
          expires: 1,
          path: '/',
          sameSite: 'lax'
        })

        setSyncComplete(true)
      } else {
        throw new Error(result.message)
      }
    } catch (err: any) {
      setSyncing(false)
      setError('Erreur de synchronisation : ' + err.message)
    }
  }

  // Helper function to get selected boutique name
  const getSelectedBtqName = (idBtq: string, agences: any[]) => {
    for (const group of agences) {
      if (group.id_agence !== '0' && group.principale && group.principale.idBtq === idBtq) {
        return group.principale.nom || group.nom_agence
      }

      if (group.id_agence === '0' && group.depots) {
        const foundDepot = group.depots.find((dep: any) => dep.idBtq === idBtq)

        if (foundDepot) {
          return foundDepot.nom
        }
      }
    }

    return ''
  }

  // Helper function to get selected boutique type
  const getSelectedBtqType = (idBtq: string, agences: any[]) => {
    for (const group of agences) {
      if (group.id_agence !== '0' && group.principale && group.principale.idBtq === idBtq) {
        return 'agency'
      }

      if (group.id_agence === '0' && group.depots) {
        const foundDepot = group.depots.find((dep: any) => dep.idBtq === idBtq)

        if (foundDepot) {
          return 'independent'
        }
      }
    }

    return 'unknown'
  }

  const handleSyncFinished = useCallback(() => {
    router.push(`/${lang}/dashboards/crm`)
  }, [lang, router])

  if (!mounted) return null

  return (
    <div className='flex bs-full justify-center'>
      <SyncLoader open={syncing} message={syncMessage} isFinished={syncComplete} onComplete={handleSyncFinished} />

      <div
        className={classnames(
          'flex bs-full items-center justify-center flex-1 min-bs-[100dvh] relative p-6 max-md:hidden',
          { 'border-ie': settings.skin === 'bordered' }
        )}
      >
        <LoginIllustration src={characterIllustration} alt='illustration' />
        {!hidden && (
          <MaskImg
            alt='mask'
            src={authBackground}
            className={classnames({ 'scale-x-[-1]': theme.direction === 'rtl' })}
          />
        )}
      </div>

      <div className='flex justify-center items-center bs-full bg-backgroundPaper !min-is-full p-6 md:!min-is-[unset] md:p-12 md:is-[480px]'>
        <div className='flex flex-col gap-6 is-full sm:max-is-[400px]'>
          <Logo />

          {isSelectingBtq ? (
            <>
              <Box sx={{ mb: 2 }}>
                <Typography variant='h4' sx={{ mb: 1, fontWeight: 700 }}>
                  {agencyBoutiques[0]?.id_agence === '0' ? 'Dépôts Indépendants 🚚' : 'Agences disponibles 🏢'}
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                  Sélectionnez un point de vente
                </Typography>
              </Box>

              <Box className='flex flex-col gap-3 max-bs-[450px] overflow-y-auto pr-1'>
                {agencyBoutiques.map(group => (
                  <Box key={group.id_agence}>
                    {/* CASE: REAL AGENCIES */}
                    {group.id_agence !== '0' && group.principale ? (
                      <Button
                        fullWidth
                        variant='outlined'
                        onClick={() => startImportation(group.principale.idBtq, fullLoginResponse)}
                        sx={{
                          justifyContent: 'flex-start',
                          py: 3,
                          textAlign: 'left',
                          mb: 1,
                          border: '1px solid #7367F0'
                        }}
                        startIcon={
                          <Avatar sx={{ bgcolor: 'primary.main', color: 'white', width: 40, height: 40 }}>
                            <i className='tabler-building-store' />
                          </Avatar>
                        }
                      >
                        <Box>
                          <Typography
                            variant='body2'
                            fontWeight='700'
                            sx={{ textTransform: 'none', color: 'text.primary' }}
                          >
                            {group.nom_agence}
                          </Typography>
                          <Typography variant='caption' sx={{ textTransform: 'none', color: 'primary.main' }}>
                            Dépôt Principal
                          </Typography>
                        </Box>
                      </Button>
                    ) : (
                      group.id_agence === '0' && (
                        <Box className='flex flex-col gap-2'>
                          {group.depots.map((dep: any) => (
                            <Button
                              key={dep.idBtq}
                              fullWidth
                              variant='outlined'
                              color='secondary'
                              onClick={() => startImportation(dep.idBtq, fullLoginResponse)}
                              sx={{
                                justifyContent: 'flex-start',
                                py: 2.5,
                                textAlign: 'left',
                                borderColor: '#dbdade'
                              }}
                              startIcon={
                                <Avatar
                                  sx={{
                                    bgcolor: 'secondary.lightOpacity',
                                    color: 'secondary.main',
                                    width: 32,
                                    height: 32
                                  }}
                                >
                                  <i className='tabler-truck' />
                                </Avatar>
                              }
                            >
                              <Typography
                                variant='body2'
                                fontWeight='600'
                                sx={{ textTransform: 'none', color: 'text.primary' }}
                              >
                                {dep.nom}
                              </Typography>
                            </Button>
                          ))}
                        </Box>
                      )
                    )}
                  </Box>
                ))}
              </Box>

              <Button fullWidth color='secondary' sx={{ mt: 2 }} onClick={() => setIsSelectingBtq(false)}>
                Annuler
              </Button>
            </>
          ) : (
            <>
              <Box>
                <Typography variant='h4' sx={{ mb: 1, fontWeight: 700 }}>
                  Bienvenue ! 👋🏻
                </Typography>
              </Box>
              {error && (
                <Alert severity='error' sx={{ borderRadius: '8px' }}>
                  {error}
                </Alert>
              )}
              <form noValidate autoComplete='off' onSubmit={handleLogin} className='flex flex-col gap-5'>
                <CustomTextField
                  autoFocus
                  fullWidth
                  label='Utilisateur'
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
                <CustomTextField
                  fullWidth
                  label='Mot de passe'
                  type={isPasswordShown ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton edge='end' onClick={() => setIsPasswordShown(!isPasswordShown)}>
                            <i className={isPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                />
                <Button
                  fullWidth
                  variant='contained'
                  type='submit'
                  disabled={loading}
                  sx={{ py: 2.5, bgcolor: '#7367F0' }}
                >
                  {loading ? <CircularProgress size={24} color='inherit' /> : 'Se connecter'}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default LoginV2
