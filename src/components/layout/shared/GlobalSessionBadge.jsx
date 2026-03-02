'use client'

import { useEffect, useState } from 'react'

import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { Hash } from 'lucide-react'

const GlobalSessionBadge = () => {
  const [sessionData, setSessionData] = useState({ id: null, btq: null })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // 1. Récupération des infos depuis le localStorage (comme dans votre exemple)
    const activeSessionId = localStorage.getItem('active_session_id')
    const selectedBtq = localStorage.getItem('selected_idBtq')

    if (activeSessionId) {
      setSessionData({
        id: activeSessionId,
        btq: selectedBtq
      })
    }

    // Écouter les changements si l'utilisateur switch de boutique
    const handleStorageChange = () => {
      setSessionData({
        id: localStorage.getItem('active_session_id'),
        btq: localStorage.getItem('selected_idBtq')
      })
    }

    window.addEventListener('storage', handleStorageChange)

    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  if (!mounted || !sessionData.id) return null

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 4 }}>
      <Chip
        label={`SESSION Numero : ${sessionData.id}`}
        variant='tonal'
        color='primary'
        size='small'
        icon={<Hash size={14} />}
        sx={{ fontWeight: 'bold', borderRadius: '6px' }}
      />
      <Typography variant='caption' color='text.disabled' sx={{ display: { xs: 'none', sm: 'inline' } }}>
        Dépôt: {sessionData.btq}
      </Typography>
    </Box>
  )
}

export default GlobalSessionBadge
