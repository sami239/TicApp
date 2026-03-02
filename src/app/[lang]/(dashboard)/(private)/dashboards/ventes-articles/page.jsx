import { cookies } from 'next/headers'

import { redirect } from 'next/navigation'

import Typography from '@mui/material/Typography'

import VenteArtManager from '@views/ventes/VenteArtManager'

const VenteArtPage = async () => {
  const cookieStore = await cookies()

  if (!cookieStore.get('tic_session')) redirect('/login')

  return (
    <div className='flex flex-col gap-6'>
      <Typography variant='h4'>Ventes par Article & Famille</Typography>
      <VenteArtManager />
    </div>
  )
}

export default VenteArtPage
