'use client'

import { useState, useEffect, useCallback } from 'react'

import { Box, Typography, Button, Card, Tabs, Tab, CardContent, CircularProgress, Alert } from '@mui/material'

import StatsHeader from './StatsHeader'
import SalesTab from './SalesTab'
import SalesRegroupmentTab from './SalesRegroupmentTab'
import StockDepotTab from './StockDepotTab'
import SessionsTab from './SessionsTab'

const SessionGlobalPage = () => {
  // --- États ---
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState(0)

  // --- Helpers ---
  const formatMoney = val => new Intl.NumberFormat('fr-TN', { style: 'currency', currency: 'TND' }).format(val || 0)

  // --- Récupération des données ---
  const fetchData = useCallback(async () => {
    const stored = localStorage.getItem('tic_user_data')

    if (!stored) return setError('Utilisateur non connecté')

    try {
      const userData = JSON.parse(stored)
      const idGlobal = userData.sync_info?.session_id

      if (!idGlobal) {
        setError("Identifiant d'agence introuvable")
        setLoading(false)

        return
      }

      setLoading(true)
      const res = await fetch(`http://localhost:5000/api/session/session-global-summary/${idGlobal}`)
      const json = await res.json()

      if (json.success) {
        setData(json)
      } else {
        setError(json.message)
      }
    } catch (err) {
      setError('Erreur de connexion serveur')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // --- Rendu Chargement / Erreur ---
  if (loading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    )

  if (error)
    return (
      <Box sx={{ p: 6 }}>
        <Alert
          severity='error'
          variant='tonal'
          action={
            <Button color='inherit' onClick={fetchData}>
              Réessayer
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    )

  return (
    <Box sx={{ p: 6 }}>
      {/* HEADER : Titre et bouton rafraîchir */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
        <Box>
          <Typography variant='h4' sx={{ fontWeight: 600 }}>
            Supervision Agence #{data?.idGlobal}
          </Typography>
          <Typography color='text.secondary'>Rapport consolidé des ventes et du stock dépôt</Typography>
        </Box>
        <Button variant='tonal' color='secondary' startIcon={<i className='tabler-refresh' />} onClick={fetchData}>
          Actualiser
        </Button>
      </Box>

      {/* COMPOSANT : Cartes KPIs */}
      <StatsHeader stats={data.statsVentes} formatMoney={formatMoney} />

      {/* SECTION : Onglets de détails */}
      <Card sx={{ mt: 6 }}>
        <Tabs
          value={activeTab}
          onChange={(e, v) => setActiveTab(v)}
          sx={{ borderBottom: 1, borderColor: 'divider', px: 4 }}
        >
          <Tab label='Journal Ventes' icon={<i className='tabler-file-invoice' />} iconPosition='start' />
          <Tab label='Regroupement Ventes' icon={<i className='tabler-chart-bar' />} iconPosition='start' />
          <Tab label='Inventaire Dépôt' icon={<i className='tabler-building-warehouse' />} iconPosition='start' />
          <Tab label='Sessions Actives' icon={<i className='tabler-users' />} iconPosition='start' />
        </Tabs>

        <CardContent sx={{ p: 0 }}>
          {/* 0. Liste de tous les tickets individuels */}
          {activeTab === 0 && <SalesTab ventes={data.ventes} formatMoney={formatMoney} />}

          {/* 1. Résumé visuel par Article et par Famille (Comme sur votre image) */}
          {activeTab === 1 && (
            <SalesRegroupmentTab refSums={data.refSums} famSums={data.famSums} formatMoney={formatMoney} />
          )}

          {/* 2. État du stock au magasin central */}
          {activeTab === 2 && <StockDepotTab stockReport={data.stockReport} />}

          {/* 3. Liste des vendeurs et véhicules */}
          {activeTab === 3 && <SessionsTab sessions={data.sessions} />}
        </CardContent>
      </Card>
    </Box>
  )
}

export default SessionGlobalPage
