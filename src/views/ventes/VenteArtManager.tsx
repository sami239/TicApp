'use client'

import { useState, useEffect } from 'react'

import { Grid, Card, CardContent, Button, MenuItem, CircularProgress, Tabs, Tab, Box } from '@mui/material'

import CustomTextField from '@core/components/mui/TextField'
import { fetchVentesArticles } from '@/app/server/actions/ventesArt'

import VenteArtDataTable from './VenteArtDataTable'
import VenteFamDataTable from './VenteFamDataTable'

const VenteArtManager = () => {
  const [boutiques, setBoutiques] = useState<any[]>([])
  const [selectedBtq, setSelectedBtq] = useState('')
  const [dateStart, setDateStart] = useState(new Date().toISOString().split('T')[0])
  const [dateEnd, setDateEnd] = useState(new Date().toISOString().split('T')[0])

  const [activeTab, setActiveTab] = useState('articles')
  const [loading, setLoading] = useState(false)

  // États pour les données agrégées
  const [refSums, setRefSums] = useState<any[]>([])
  const [famSums, setFamSums] = useState<any[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('tic_agences_data')

    if (stored) {
      const agences = JSON.parse(stored)
      const allBtqs = agences.flatMap((ag: any) => ag.boutiques || [])

      setBoutiques(allBtqs)
      if (allBtqs.length > 0) setSelectedBtq(allBtqs[0].idBtq.trim())
    }
  }, [])

  const handleFilter = async () => {
    setLoading(true)
    const docs = await fetchVentesArticles(selectedBtq, dateStart, dateEnd)

    const articlesMap: any = {}
    const famillesMap: any = {}

    docs.forEach((doc: any) => {
      let lignes = []

      try {
        lignes = typeof doc.json_data_ligne === 'string' ? JSON.parse(doc.json_data_ligne) : doc.json_data_ligne
      } catch (e) {
        lignes = []
      }

      lignes.forEach((item: any) => {
        const ref = item.reference_article
        const fam = item.famille_article
        const qte = parseFloat(item.l_quantite) || 0
        const total = parseFloat(item.l_prix_v_total_ttc) || 0

        // Agrégation par Article
        if (articlesMap[ref]) {
          articlesMap[ref].qte += qte
          articlesMap[ref].total += total
        } else {
          articlesMap[ref] = {
            ref,
            designation: item.designation_article,
            famille: fam,
            qte,
            total
          }
        }

        // Agrégation par Famille
        if (famillesMap[fam]) {
          famillesMap[fam].qte += qte
          famillesMap[fam].total += total
        } else {
          famillesMap[fam] = { famille: fam, qte, total }
        }
      })
    })

    setRefSums(Object.values(articlesMap))
    setFamSums(Object.values(famillesMap))
    setLoading(false)
  }

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Grid container spacing={4} alignItems='flex-end'>
              <Grid item xs={12} md={4}>
                <CustomTextField
                  select
                  fullWidth
                  label='Boutique'
                  value={selectedBtq}
                  onChange={e => setSelectedBtq(e.target.value)}
                >
                  {boutiques.map(btq => (
                    <MenuItem key={btq.idBtq} value={btq.idBtq.trim()}>
                      {btq.nom}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField
                  fullWidth
                  type='date'
                  label='Du'
                  value={dateStart}
                  onChange={e => setDateStart(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomTextField
                  fullWidth
                  type='date'
                  label='Au'
                  value={dateEnd}
                  onChange={e => setDateEnd(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <Button fullWidth variant='contained' onClick={handleFilter} disabled={loading}>
                  {loading ? <CircularProgress size={20} color='inherit' /> : 'Filtrer'}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tab label='Par Article' value='articles' />
            <Tab label='Par Famille' value='familles' />
          </Tabs>
          <Box sx={{ p: 0 }}>
            {activeTab === 'articles' ? <VenteArtDataTable data={refSums} /> : <VenteFamDataTable data={famSums} />}
          </Box>
        </Card>
      </Grid>
    </Grid>
  )
}

export default VenteArtManager
