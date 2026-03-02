'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'

// Icon Imports (Standard Vuexy Tabler Icons)
import { List, Plus, Settings, BarChart2 } from 'lucide-react'

// View Components Imports
import ArticleFlowAnalysis from '@views/bon-sortie/ArticleFlowAnalysis'

import BonSortieList from '@views/bon-sortie/BonSortieList'
import BonSortieCreate from '@views/bon-sortie/BonSortieCreate'
import LogisticsSettings from '@views/bon-sortie/LogisticsSettings'

const BonSortiePage = () => {
  // --- States ---
  const [activeTab, setActiveTab] = useState('list')
  const [editData, setEditData] = useState(null)
  const [idBtq, setIdBtq] = useState('')

  // Récupération de la boutique active
  useEffect(() => {
    const btq = localStorage.getItem('selected_idBtq')

    if (btq) setIdBtq(btq.trim())
  }, [])

  // --- Handlers ---
  const handleChange = (event, newValue) => {
    if (newValue !== 'create') setEditData(null)
    setActiveTab(newValue)
  }

  const handleEditTrigger = row => {
    setEditData(row)
    setActiveTab('create')
  }

  const handleActionSuccess = () => {
    setEditData(null)
    setActiveTab('list')
  }

  return (
    <TabContext value={activeTab}>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <TabList
            onChange={handleChange}
            variant='scrollable'
            scrollButtons='auto'
            sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}` }}
          >
            <Tab value='list' label='Liste des Bons' icon={<List size={18} />} iconPosition='start' />
            <Tab
              value='create'
              label={editData ? 'Modifier le Bon' : 'Nouveau Bon'}
              icon={<Plus size={18} />}
              iconPosition='start'
            />
            {/* NOUVEL ONGLET ANALYSE */}
            <Tab value='analysis' label='Analyse Flux Articles' icon={<BarChart2 size={18} />} iconPosition='start' />
            <Tab value='settings' label='Configuration Logistique' icon={<Settings size={18} />} iconPosition='start' />
          </TabList>
        </Grid>

        <Grid item xs={12}>
          <TabPanel value='list' sx={{ p: 0 }}>
            <BonSortieList onEdit={handleEditTrigger} idBtq={idBtq} />
          </TabPanel>

          <TabPanel value='create' sx={{ p: 0 }}>
            <BonSortieCreate editModeData={editData} onSuccess={handleActionSuccess} />
          </TabPanel>

          <TabPanel value='analysis' sx={{ p: 0 }}>
            <ArticleFlowAnalysis idBtq={idBtq} />
          </TabPanel>

          <TabPanel value='settings' sx={{ p: 0 }}>
            <LogisticsSettings />
          </TabPanel>
        </Grid>
      </Grid>
    </TabContext>
  )
}

export default BonSortiePage
