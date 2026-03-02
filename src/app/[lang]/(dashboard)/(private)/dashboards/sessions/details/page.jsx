import SessionDetailsView from '@views/session/SessionDetailsView'

const SessionDetailsPage = async props => {
  // Récupération sécurisée pour Next.js 15
  const searchParams = await props.searchParams
  const sessionId = searchParams.id

  if (!sessionId) {
    return <div>Erreur : ID de session manquant dans l&apos;URL.</div>
  }

  // On passe l'ID au composant de vue (Client Component)
  return <SessionDetailsView sessionId={sessionId} />
}

export default SessionDetailsPage
