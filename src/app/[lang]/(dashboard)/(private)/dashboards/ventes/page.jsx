// MUI Imports
import { cookies } from 'next/headers'

import { redirect } from 'next/navigation'

import Typography from '@mui/material/Typography'

// Component Imports
import VenteManager from '@views/ventes/VenteManager'

// Next.js Imports

/**
 * Page : Ventes par Document
 * Ce composant serveur vérifie l'accès et affiche la structure de base.
 * Le reste de la logique (Filtres, API, LocalStorage) est géré par le VenteManager.
 */
const VentePage = async () => {
  // 1. Vérification de la session via le cookie (Next.js 15)
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('tic_session')

  // Redirection si l'utilisateur n'est pas connecté
  if (!sessionCookie) {
    redirect('/login')
  }

  return (
    <div className='flex flex-col gap-6'>
      {/* En-tête de la page */}
      <div>
        <Typography variant='h4' sx={{ fontWeight: 700 }}>
          Analyse des Ventes
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          Consultez le détail des ventes par document et suivez la progression par rapport aux objectifs.
        </Typography>
      </div>

      {/* Le Manager gère : 
          - La lecture des boutiques depuis le localStorage
          - La sélection du responsable
          - Les filtres de dates
          - L'appel à l'API ProVentes
      */}
      <VenteManager />
    </div>
  )
}

export default VentePage
