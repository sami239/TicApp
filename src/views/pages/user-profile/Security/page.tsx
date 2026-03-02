'use client'

import { useState } from 'react'

import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'

import { useT } from '@/hooks/useTranslations'
import CustomTextField from '@core/components/mui/TextField'

const SecurityPage = () => {
  const t = useT()

  // State for form data
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const gérerChangementPassword = (field: string, value: string) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const réinitialiserPassword = () => {
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Password data submitted:', passwordData)

    // Handle password change logic here
    réinitialiserPassword()
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                {t('security.sections.password', 'Changer le mot de passe')}
              </Typography>
              <Typography variant='body2' color='text.secondary' className='mbe-6'>
                {t(
                  'security.description',
                  'Pour des raisons de sécurité, veuillez saisir votre mot de passe actuel pour confirmer les modifications.'
                )}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                type={showCurrentPassword ? 'text' : 'password'}
                label={t('security.fields.currentPassword', 'Mot de passe actuel')}
                value={passwordData.currentPassword}
                placeholder={t('security.placeholders.currentPassword', 'Saisissez votre mot de passe actuel')}
                onChange={e => gérerChangementPassword('currentPassword', e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        aria-label='toggle password visibility'
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        edge='end'
                      >
                        <i className={showCurrentPassword ? 'tabler-eye-off' : 'tabler-eye'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type={showNewPassword ? 'text' : 'password'}
                label={t('security.fields.newPassword', 'Nouveau mot de passe')}
                value={passwordData.newPassword}
                placeholder={t('security.placeholders.newPassword', 'Minimum 8 caractères')}
                onChange={e => gérerChangementPassword('newPassword', e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        aria-label='toggle password visibility'
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        edge='end'
                      >
                        <i className={showNewPassword ? 'tabler-eye-off' : 'tabler-eye'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type={showConfirmPassword ? 'text' : 'password'}
                label={t('security.fields.confirmPassword', 'Confirmer le mot de passe')}
                value={passwordData.confirmPassword}
                placeholder={t('security.placeholders.confirmPassword', 'Confirmez le nouveau mot de passe')}
                onChange={e => gérerChangementPassword('confirmPassword', e.target.value)}
                error={passwordData.confirmPassword !== '' && passwordData.newPassword !== passwordData.confirmPassword}
                helperText={
                  passwordData.confirmPassword !== '' && passwordData.newPassword !== passwordData.confirmPassword
                    ? t('security.errors.passwordMismatch', 'Les mots de passe ne correspondent pas')
                    : ''
                }
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        aria-label='toggle password visibility'
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge='end'
                      >
                        <i className={showConfirmPassword ? 'tabler-eye-off' : 'tabler-eye'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
              <Button
                variant='contained'
                type='submit'
                disabled={
                  !passwordData.currentPassword ||
                  !passwordData.newPassword ||
                  !passwordData.confirmPassword ||
                  passwordData.newPassword !== passwordData.confirmPassword
                }
              >
                {t('security.actions.changePassword', 'Changer le mot de passe')}
              </Button>
              <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserPassword}>
                {t('security.actions.reset', 'Annuler')}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default SecurityPage
