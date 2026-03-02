'use server'

export async function fetchVentesArticles(idBtq: string, dt1: string, dt2: string) {
  const apiKey = 'Tictaac1234'
  const url = `http://tirbiha.tn:3000/ProVentes?id_btq=${idBtq.trim()}&dt1=${dt1}&dt2=${dt2}&api-key=${apiKey}&type_doc=Vente`

  try {
    const response = await fetch(url, { cache: 'no-store' })

    if (!response.ok) return null
    const data = await response.json()

    return data.Docs || []
  } catch (error) {
    console.error('Ventes Articles Action Error:', error)

    return []
  }
}
