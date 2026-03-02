// src/app/[lang]/(dashboard)/distribution/page.jsx

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import DistributionManager from '@/views/distribution/DistributionManager'

const DistributionPage = async () => {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('tic_session')

  if (!sessionCookie) {
    redirect('/login')
  }

  try {
    const userData = JSON.parse(sessionCookie.value)

    if (!userData) {
      redirect('/login')
    }
  } catch (e) {
    redirect('/login')
  }

  return (
    <div className='container mx-auto py-6'>
      <DistributionManager />
    </div>
  )
}

export default DistributionPage
