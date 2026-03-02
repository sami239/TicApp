'use server'

export const fetchCatalog = async idBtq => {
  try {
    const res = await fetch(`http://localhost:5000/api/catalog/${idBtq}`, { cache: 'no-store' })

    return await res.json()
  } catch (err) {
    return []
  }
}

export const fetchFamilles = async idBtq => {
  const res = await fetch(`http://localhost:5000/api/catalog/familles/${idBtq}`, { cache: 'no-store' })

  if (!res.ok) return []

  return res.json()
}
