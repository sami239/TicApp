import { cookies } from 'next/headers'

import { redirect } from 'next/navigation'

import Typography from '@mui/material/Typography'

import AddPlanningManager from '@views/planification/AddPlanningManager'

const AjouterPlanningPage = async () => {
  const cookieStore = await cookies()

  if (!cookieStore.get('tic_session')) redirect('/login')

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <Typography variant='h4'>Gestion du Planning Hebdomadaire</Typography>
        <Typography variant='body2' color='text.secondary'>
          Affectez vos clients aux différents jours de passage (J1 à J7).
        </Typography>
      </div>
      <AddPlanningManager />
    </div>
  )
}

export default AjouterPlanningPage
