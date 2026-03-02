'use server'

export async function fetchBoutiqueClients(idBtq: string) {
  // Nettoyage de l'ID pour l'URL
  const cleanId = idBtq ? idBtq.trim() : ''
  const url = `http://data.tictaac.pro/dataApp/${cleanId}/clients/clientsTictaac.json`

  try {
    const response = await fetch(url, { cache: 'no-store' })

    if (!response.ok) {
      console.error(`Erreur chargement clients: ${response.status}`)

      return []
    }

    const data = await response.json()

    // On retourne les données si c'est un tableau, sinon tableau vide
    return Array.isArray(data) ? data : []
  } catch (error) {
    console.error('Clients Action Error:', error)

    return []
  }
}
