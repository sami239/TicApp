import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import Grid from '@mui/material/Grid2'
import Typography from '@mui/material/Typography'

import ObjectifManager from '@views/objectifs/ObjectifManager'

const ObjectifsPage = async () => {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('tic_session')

  if (!sessionCookie) {
    redirect('/login')
  }

  return (
    <Grid container spacing={6}>
      <Grid size={{ xs: 12 }}>
        <Typography variant='h4' sx={{ fontWeight: 'bold' }}>
          Récapitulatif des Objectifs
        </Typography>
        <Typography variant='body2' color='text.secondary' sx={{ mb: 4 }}>
          Performance en temps réel basée sur les objectifs mensuels.
        </Typography>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <ObjectifManager />
      </Grid>
    </Grid>
  )
}

export default ObjectifsPage
