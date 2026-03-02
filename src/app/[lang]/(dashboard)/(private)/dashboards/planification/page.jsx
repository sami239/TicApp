import { Typography } from '@mui/material'

import PlanManager from '@views/planification/PlanManager'

export default async function PlanificationPage() {
  return (
    <div className='flex flex-col gap-6'>
      <Typography variant='h4'>Planification des Visites</Typography>
      <PlanManager />
    </div>
  )
}
