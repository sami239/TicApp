'use server'

const DATA_URL = 'http://data.tictaac.pro/dataApp'
const API_URL = 'http://tirbiha.tn:3000/ProVentes'

export async function fetchStockData(idBtq) {
  const cleanId = idBtq?.trim() || ''

  if (!cleanId) return []

  try {
    // 1. Récupérer le stock initial (stockApp.json)
    const stockRes = await fetch(`${DATA_URL}/${cleanId}/articles/stockApp.json`, { cache: 'no-store' })

    if (!stockRes.ok) return []
    const initialStock = await stockRes.json()

    if (initialStock.length === 0) return []

    // Infos de session pour le filtrage
    const dateDebut = initialStock[0].date_debut_session
    const heureDebut = initialStock[0].heure_debut_session
    const dateTimeInit = new Date(`${dateDebut} ${heureDebut}`).getTime()

    // 2. Récupérer les ventes (ProVentes)
    const apiKey = 'Tictaac1234'
    const dateJour = new Date().toISOString().split('T')[0]
    const ventesUrl = `${API_URL}?id_btq=${cleanId}&dt1=${dateDebut}&dt2=${dateJour}&api-key=${apiKey}&type_doc=Vente`

    const ventesRes = await fetch(ventesUrl, { cache: 'no-store' })
    const ventesData = await ventesRes.json()

    // 3. Agrégation des ventes (Exactement comme le foreach PHP)
    const salesAggregation = {}

    if (ventesData.Docs && Array.isArray(ventesData.Docs)) {
      ventesData.Docs.forEach(doc => {
        const dateTimeVente = new Date(`${doc.date} ${doc.heure}`).getTime()

        // Condition PHP : if ($date_fin >= $date_init)
        if (dateTimeVente >= dateTimeInit) {
          let lignes = []

          try {
            lignes = typeof doc.json_data_ligne === 'string' ? JSON.parse(doc.json_data_ligne) : doc.json_data_ligne
          } catch (e) {
            lignes = []
          }

          lignes.forEach(item => {
            const ref = item.reference_article

            if (!salesAggregation[ref]) {
              salesAggregation[ref] = { qte: 0, totalTTC: 0 }
            }

            salesAggregation[ref].qte += parseFloat(item.l_quantite || 0)
            salesAggregation[ref].totalTTC += parseFloat(item.l_prix_v_total_ttc || 0)
          })
        }
      })
    }

    // 4. Fusion finale (Stock Initial -> Vendu -> Stock Actuel)
    return initialStock.map(item => {
      const sold = salesAggregation[item.ref] || { qte: 0, totalTTC: 0 }
      const stockInitial = parseFloat(item.stock || 0)
      const prixUnitaire = parseFloat(item.prix_sans_remise || 0)
      const qteVendue = sold.qte
      const stockActuel = stockInitial - qteVendue

      return {
        ref: item.ref,
        designation: item.designation,
        stockInitial: stockInitial,
        qteVendue: qteVendue,
        stockActuel: stockActuel,
        prixUnitaire: prixUnitaire,

        // Calculs des montants pour les colonnes et les cartes
        montantTotalStock: stockInitial * prixUnitaire,
        montantTotalVentes: sold.totalTTC, // On prend le montant réel de l'API vente
        montantFinale: stockActuel * prixUnitaire,
        dateSession: dateDebut,
        heureSession: heureDebut
      }
    })
  } catch (error) {
    console.error('Stock Sync Error:', error)

    return []
  }
}

export const fetchStockData1 = async idBtq => {
  try {
    const res = await fetch(`http://localhost:5000/api/stock/state/${idBtq}`, {
      cache: 'no-store'
    })

    if (!res.ok) return []

    return await res.json()
  } catch (err) {
    console.error('Action Error:', err)

    return []
  }
}

export const fetchSessionStock = async idBtq => {
  try {
    const res = await fetch(`http://localhost:5000/api/stock/session/${idBtq}`, { cache: 'no-store' })

    return await res.json()
  } catch (err) {
    return []
  }
}
