'use server'

export async function fetchReglements(idBtq, dt1, dt2) {
  const apiKey = 'Tictaac1234'
  const cleanId = idBtq ? idBtq.trim() : ''
  const url = `http://tirbiha.tn:3000/Reglement?dt1=${dt1}&dt2=${dt2}&api-key=${apiKey}&id_boutique=${cleanId}`

  try {
    const response = await fetch(url, { cache: 'no-store' })

    if (!response.ok) return []

    const results = await response.json()

    // Sécurité si l'API renvoie un objet d'erreur
    if (!Array.isArray(results)) return []

    return results
  } catch (error) {
    console.error('Fetch Error Reglements:', error)

    return []
  }
}
