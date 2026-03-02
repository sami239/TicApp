import { cookies } from 'next/headers'

import { redirect } from 'next/navigation'

import Typography from '@mui/material/Typography'

import ReglementManager from '@views/reglements/ReglementManager'

const ReglementsPage = async () => {
  const cookieStore = await cookies()

  if (!cookieStore.get('tic_session')) redirect('/login')

  return (
    <div className='flex flex-col gap-6'>
      <Typography variant='h4'>Suivi des Règlements</Typography>
      <ReglementManager />
    </div>
  )
}

export default ReglementsPage
