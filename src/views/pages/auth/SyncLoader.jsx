'use client'

import { useState, useEffect } from 'react'

import { Box, Typography, CircularProgress, Backdrop, LinearProgress, Paper, Zoom } from '@mui/material'

const SyncLoader = ({ open, message, isFinished, onComplete }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let timer

    if (open) {
      timer = setInterval(() => {
        setProgress(prev => {
          if (isFinished) {
            if (prev >= 100) {
              clearInterval(timer)
              setTimeout(onComplete, 500) // On laisse l'utilisateur voir le 100%

              return 100
            }

            return prev + 10 // Accélération vers la fin
          } else {
            if (prev >= 95) return 95

            return prev + Math.random() * 1.5
          }
        })
      }, 150)
    }

    return () => clearInterval(timer)
  }, [open, isFinished])

  return (
    <Backdrop
      sx={{
        zIndex: theme => theme.zIndex.drawer + 5,
        backdropFilter: 'blur(10px)',
        backgroundColor: 'rgba(var(--mui-palette-common-blackChannel), 0.85)'
      }}
      open={open}
    >
      <Zoom in={open}>
        <Paper
          elevation={24}
          sx={{
            p: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            borderRadius: 2,
            maxWidth: 450,
            width: '90%'
          }}
        >
          <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            <CircularProgress
              variant='determinate'
              value={progress}
              size={80}
              color={progress === 100 ? 'success' : 'primary'}
            />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Typography variant='caption' sx={{ fontWeight: 'bold' }}>{`${Math.round(progress)}%`}</Typography>
            </Box>
          </Box>

          <Box sx={{ textAlign: 'center', width: '100%' }}>
            <Typography variant='h5' sx={{ mb: 1, fontWeight: 700 }}>
              {progress === 100 ? 'Chargement terminé !' : 'Synchronisation Cloud'}
            </Typography>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 6, minHeight: '20px' }}>
              {message}
            </Typography>

            <LinearProgress
              variant='determinate'
              value={progress}
              color={progress === 100 ? 'success' : 'primary'}
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>
        </Paper>
      </Zoom>
    </Backdrop>
  )
}

export default SyncLoader
