'use server'

const BASE_URL = 'http://data.tictaac.pro/dataApp'
const SAVE_URL = 'http://data.tictaac.pro/SetDataApp/SetPlanificationApp'

async function getJson(url) {
  try {
    const res = await fetch(url, { cache: 'no-store' })

    if (!res.ok) return []
    const data = await res.json()

    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export async function fetchPlanningDashboard(idBtq, activeDay) {
  const cleanId = idBtq?.trim() || ''

  if (!cleanId) return null

  const urlFull = `${BASE_URL}/${cleanId}/clients/clientsTictaac.json`
  const urlDay = `${BASE_URL}/${cleanId}/clients/J${activeDay}.json`

  const [allClients, currentDayClients, ...summaries] = await Promise.all([
    getJson(urlFull),
    getJson(urlDay),
    ...[1, 2, 3, 4, 5, 6, 7].map(d => getJson(`${BASE_URL}/${cleanId}/clients/J${d}.json`))
  ])

  return {
    allClients,
    currentDayClients,
    summary: summaries.map((data, i) => ({ day: i + 1, count: data.length })),
    totalCount: allClients.length
  }
}

export async function autoSavePlanning(idBtq, day, clientsArray) {
  const payload = {
    idDepot: idBtq.trim(),
    jours: 'J' + day,
    json_data: JSON.stringify(clientsArray)
  }

  try {
    const res = await fetch(SAVE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store'
    })

    return res.ok
  } catch {
    return false
  }
}

export async function getPlanificationData(idBtq, dt1, dt2) {
  const apiKey = 'Tictaac1234'
  const cleanId = idBtq ? idBtq.trim() : ''

  const url = `http://tirbiha.tn:3000/Plan?dt1=${dt1}&dt2=${dt2}&api-key=${apiKey}&idDepot=${cleanId}`

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      method: 'GET'
    })

    if (!response.ok) return []

    const results = await response.json()

    if (!Array.isArray(results)) {
      console.warn("L'API Planification a renvoyé une erreur ou un objet vide:", results)

      return []
    }

    return results
  } catch (error) {
    console.error('Fetch Error Planification (Tirbiha):', error)

    return []
  }
}
