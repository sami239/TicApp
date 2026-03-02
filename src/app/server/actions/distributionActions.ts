'use server'

export async function fetchBoutiqueClients(idBtq: string) {
  const cleanId = idBtq ? idBtq.trim() : ''
  const url = `http://data.tictaac.pro/dataApp/${cleanId}/clients/clientsTictaac.json`

  try {
    const response = await fetch(url, { cache: 'no-store' })

    if (!response.ok) return []
    const data = await response.json()

    return Array.isArray(data) ? data : []
  } catch (error) {
    console.error('Clients Action Error:', error)

    return []
  }
}
