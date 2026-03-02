// components/depot/TictaacDialog.tsx
'use client'

import { useState } from 'react'

import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Box } from '@mui/material'

import type { TictaacCredentials } from '../../app/[lang]/(dashboard)/(private)/dashboards/depot/page'

interface TictaacDialogProps {
  open: boolean
  onClose: () => void
  onSend: (credentials: TictaacCredentials) => void
  t: (key: string) => string
}

const TictaacDialog = ({ open, onClose, onSend, t }: TictaacDialogProps) => {
  const [credentials, setCredentials] = useState<TictaacCredentials>({
    login: '',
    password: ''
  })

  const handleSend = () => {
    if (credentials.login && credentials.password) {
      onSend(credentials)
      setCredentials({ login: '', password: '' })
    }
  }

  const handleClose = () => {
    setCredentials({ login: '', password: '' })
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth='sm' fullWidth>
      <DialogTitle>{t('tictaac.title')}</DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 2 }}>
          <TextField
            fullWidth
            label={t('tictaac.login')}
            value={credentials.login}
            onChange={e => setCredentials({ ...credentials, login: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            type='password'
            label={t('tictaac.password')}
            value={credentials.password}
            onChange={e => setCredentials({ ...credentials, password: e.target.value })}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>{t('common.actions.cancel')}</Button>
        <Button
          variant='contained'
          onClick={handleSend}
          disabled={!credentials.login || !credentials.password}
          startIcon={<i className='tabler-send' />}
        >
          {t('common.actions.send')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default TictaacDialog
