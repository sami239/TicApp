'use client'

import { useState, useEffect } from 'react'

import { Grid, Card, CardContent, MenuItem, Button, CircularProgress, Alert } from '@mui/material'

import CustomTextField from '@core/components/mui/TextField'
import { fetchBoutiqueClients } from '@/app/server/actions/clients'
import ClientDataTable from './ClientDataTable'

const ClientManager = () => {
  // --- États ---
  const [mounted, setMounted] = useState(false)
  const [boutiques, setBoutiques] = useState([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  // 1. Charger les boutiques depuis localStorage après le montage
  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('tic_user_data')

    if (stored) {
      try {
        const userData = JSON.parse(stored)

        // ✅ CORRECTION : Initialisation simple du tableau
        const allBtns: ((prevState: never[]) => never[]) | { idBtq: any }[] = []

        if (userData.agences && Array.isArray(userData.agences)) {
          userData.agences.forEach((ag: { principale: { idBtq: any }; depots: any[] }) => {
            // Ajouter la boutique principale de l'agence
            if (ag.principale && ag.principale.idBtq) {
              allBtns.push(ag.principale)
            }

            // Ajouter tous les dépôts de l'agence
            if (ag.depots && Array.isArray(ag.depots)) {
              ag.depots.forEach(dep => {
                if (dep.idBtq) allBtns.push(dep)
              })
            }
          })
        }

        // ✅ FIX: Utilisation du bon nom de variable (allBtqs au lieu de allBtns)
        setBoutiques(allBtns)

        if (allBtns.length > 0) {
          // On sélectionne le dépôt actif ou le premier de la liste
          const activeBtq = localStorage.getItem('selected_idBtq') || allBtns[0].idBtq

          setSelectedBtq(String(activeBtq).trim())
        }
      } catch (e) {
        console.error('Erreur parsing tic_user_data', e)
      }
    }
  }, [])

  const handleFetchClients = async () => {
    if (!selectedBtq) return
    setLoading(true)

    try {
      const data = await fetchBoutiqueClients(selectedBtq)

      setClients(data || [])
      setHasLoaded(true)
    } catch (err) {
      console.error('Erreur récupération clients:', err)
    } finally {
      setLoading(false)
    }
  }

  // ✅ Empêcher l'erreur d'hydratation Next.js
  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} md={8}>
                <CustomTextField
                  select
                  fullWidth
                  label='Sélectionner une Boutique'
                  value={selectedBtq}
                  onChange={e => setSelectedBtq(e.target.value)}
                >
                  {boutiques.length === 0 && (
                    <MenuItem disabled value=''>
                      Aucune boutique trouvée
                    </MenuItem>
                  )}
                  {boutiques.map((btq, index) => (
                    <MenuItem key={`${btq.idBtq}-${index}`} value={btq.idBtq.trim()}>
                      {btq.nom} ({btq.idBtq.trim()})
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item xs={12} md={4}>
                <Button
                  fullWidth
                  variant='contained'
                  onClick={handleFetchClients}
                  disabled={loading || !selectedBtq}
                  startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <i className='tabler-search' />}
                >
                  Afficher les Clients
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {hasLoaded && (
        <Grid item xs={12}>
          {clients.length > 0 ? (
            <ClientDataTable data={clients} />
          ) : (
            <Alert severity='info' variant='tonal'>
              Aucun client trouvé pour cette boutique.
            </Alert>
          )}
        </Grid>
      )}
    </Grid>
  )
}

export default ClientManager
