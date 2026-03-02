'use server'

export const fetchInventoryData = async idBtq => {
  try {
    const res = await fetch(`http://localhost:5000/api/inventory/depot/${idBtq}`, { cache: 'no-store' })

    return await res.json()
  } catch (err) {
    return []
  }
}

export const adjustStock = async payload => {
  try {
    const res = await fetch(`http://localhost:5000/api/inventory/adjust`, {
      // PAS DE FAUTE ICI ?
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store'
    })

    if (!res.ok) {
      return { success: false, error: `Erreur HTTP: ${res.status}` }
    }

    return await res.json()
  } catch (err) {
    return { success: false, error: 'Connexion impossible au serveur' }
  }
}
