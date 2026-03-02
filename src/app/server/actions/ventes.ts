'use server'

export async function fetchVentesParDoc(idBtq: string, dt1: string, dt2: string) {
  const apiKey = 'Tictaac1234' // Ou récupéré depuis le cookie tic_session
  const url = `http://tirbiha.tn:3000/ProVentes?id_btq=${idBtq.trim()}&dt1=${dt1}&dt2=${dt2}&api-key=${apiKey}&type_doc=Vente`

  try {
    const response = await fetch(url, { cache: 'no-store' })

    if (!response.ok) return null

    const data = await response.json()

    // On s'assure de renvoyer une structure cohérente même si vide
    return {
      docs: data.Docs || [],
      totalMois: data.TotalMois || 0
    }
  } catch (error) {
    console.error('Ventes Action Error:', error)

    return null
  }
}
