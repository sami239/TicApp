'use server'

export async function fetchObjectifsPerformance(boutiques: any[]) {
  const apiKey = 'Tictaac1234'
  const url = `http://tirbiha.tn:3000/ProObjectifs?api-key=${apiKey}`

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(boutiques),
      cache: 'no-store'
    })

    if (!response.ok) return []

    const data = await response.json()

    // Sécurité : toujours renvoyer un tableau
    return Array.isArray(data) ? data : []
  } catch (error) {
    console.error('Action Error (Objectifs):', error)

    return []
  }
}
