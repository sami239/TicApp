import { cookies } from 'next/headers'

import { redirect } from 'next/navigation'

import Typography from '@mui/material/Typography'

import ClientManager from '@views/clients/ClientManager'

const ClientsPage = async () => {
  const cookieStore = await cookies()
  const session = cookieStore.get('tic_session')

  if (!session) redirect('/login')

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <Typography variant='h4' sx={{ fontWeight: 700 }}>
          Répertoire Clients
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          Consultez la liste des clients et leur géolocalisation par boutique.
        </Typography>
      </div>
      <ClientManager />
    </div>
  )
}

export default ClientsPage
