'use client'

import { useState, useEffect, useCallback, Fragment } from 'react'

import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Collapse,
  Avatar
} from '@mui/material'
import {
  ShoppingBag,
  Ticket,
  ChevronDown,
  ChevronUp,
  MapPin,
  Layers,
  DollarSign,
  List as ListIcon,
  Info
} from 'lucide-react'

const CloudSalesTable = ({ session }) => {
  const [loading, setLoading] = useState(true)
  const [expandedRow, setExpandedRow] = useState(null)
  const [salesData, setSalesData] = useState({ refSums: [], famSums: [], rawDocs: [], rawCount: 0 })

  const fetchSales = useCallback(async () => {
    // On ajoute session._id dans la vérification de sécurité
    if (!session?.idBtq || !session?.date_ouverture || !session?._id) return

    setLoading(true)

    try {
      // On ajoute &sessionId=${session._id} à la fin de l'URL
      const url = `http://localhost:5000/api/session/sales-analysis?idBtq=${session.idBtq}&startDate=${session.date_ouverture}&sessionId=${session._id}`

      const res = await fetch(url)
      const data = await res.json()

      if (data.success) {
        setSalesData({
          refSums: data.refSums || [],
          famSums: data.famSums || [],
          rawDocs: data.rawDocs || [],
          rawCount: data.rawCount || 0
        })
      } else {
        // Optionnel : gérer le cas où success est false (ex: message d'erreur du backend)
        console.error('Erreur API:', data.message)
      }
    } catch (err) {
      console.error('Erreur récupération ventes cloud:', err)
    } finally {
      setLoading(false)
    }
  }, [session])

  useEffect(() => {
    fetchSales()
  }, [fetchSales])

  const formatMoney = val => parseFloat(val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'

  if (loading)
    return (
      <Box sx={{ display: 'flex', flexWrap: 'column', justifyContent: 'center', py: 20, gap: 2 }}>
        <CircularProgress size={40} />
        <Typography color='text.secondary'>Chargement des données cloud...</Typography>
      </Box>
    )

  const totalRevenue = salesData.refSums.reduce((acc, curr) => acc + curr.COL_TOTAL_SUM, 0)
  const averageTicket = salesData.rawCount > 0 ? totalRevenue / salesData.rawCount : 0

  return (
    <Box sx={{ p: 4 }}>
      {/* --- 1. KPI CARDS (RÉSUMÉ FLASH) --- */}
      <Grid container spacing={6} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: 'primary.lightOpacity', border: '1px solid', borderColor: 'primary.main' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar variant='rounded' sx={{ bgcolor: 'primary.main', color: 'white' }}>
                <DollarSign />
              </Avatar>
              <Box>
                <Typography variant='caption' fontWeight={700}>
                  TOTAL VENTES
                </Typography>
                <Typography variant='h5' fontWeight={800} color='primary'>
                  {formatMoney(totalRevenue)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: 'success.lightOpacity', border: '1px solid', borderColor: 'success.main' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar variant='rounded' sx={{ bgcolor: 'success.main', color: 'white' }}>
                <Ticket />
              </Avatar>
              <Box>
                <Typography variant='caption' fontWeight={700}>
                  BONS ÉMIS
                </Typography>
                <Typography variant='h5' fontWeight={800}>
                  {salesData.rawCount} Ventes
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: 'info.lightOpacity', border: '1px solid', borderColor: 'info.main' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar variant='rounded' sx={{ bgcolor: 'info.main', color: 'white' }}>
                <ShoppingBag />
              </Avatar>
              <Box>
                <Typography variant='caption' fontWeight={700}>
                  PANIER MOYEN
                </Typography>
                <Typography variant='h5' fontWeight={800}>
                  {formatMoney(averageTicket)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={6}>
        {/* --- 4. LISTE DÉTAILLÉE DES DOCUMENTS (FULL WIDTH) --- */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant='h6' sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Ticket size={20} /> Journal des Tickets Cloud
              </Typography>
              <TableContainer component={Paper} variant='outlined'>
                <Table size='small'>
                  <TableHead sx={{ bgcolor: 'action.hover' }}>
                    <TableRow>
                      <TableCell sx={{ width: 50 }} />
                      <TableCell sx={{ fontWeight: 'bold' }}>TICKET / HEURE</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>CLIENT</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>CAISSIER</TableCell>
                      <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                        MONTANT
                      </TableCell>
                      <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                        RESTE (CRÉDIT)
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {salesData.rawDocs.map(doc => {
                      // ✅ LOGIQUE DE SÉCURITÉ POUR LES ARTICLES
                      // On utilise 'items' s'il existe, sinon on essaie de parser 'json_data_ligne'
                      const articleList =
                        doc.items && doc.items.length > 0
                          ? doc.items
                          : typeof doc.json_data_ligne === 'string'
                            ? JSON.parse(doc.json_data_ligne)
                            : []

                      return (
                        <Fragment key={doc._id}>
                          <TableRow hover>
                            <TableCell>
                              <IconButton
                                size='small'
                                onClick={() => setExpandedRow(expandedRow === doc._id ? null : doc._id)}
                              >
                                {expandedRow === doc._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                              </IconButton>
                            </TableCell>
                            <TableCell>
                              <Typography variant='body2' fontWeight='bold'>
                                #{doc.id_doc}
                              </Typography>
                              <Typography variant='caption' color='text.secondary'>
                                {doc.heure}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant='body2'>{doc.client}</Typography>
                              <Typography variant='caption' color='text.secondary'>
                                {doc.secteur}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant='body2'>{doc.idutilisateur}</Typography>
                            </TableCell>
                            <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                              {formatMoney(doc.total_ttc)}
                            </TableCell>
                            <TableCell align='right'>
                              {doc.total_reste > 0 ? (
                                <Chip label={formatMoney(doc.total_reste)} size='small' color='error' variant='tonal' />
                              ) : (
                                <Chip label='PAYÉ' size='small' color='success' variant='tonal' />
                              )}
                            </TableCell>
                          </TableRow>

                          {/* Ligne de détail extensible */}
                          <TableRow>
                            <TableCell colSpan={6} sx={{ p: 0, borderBottom: expandedRow === doc._id ? 1 : 0 }}>
                              <Collapse in={expandedRow === doc._id} timeout='auto' unmountOnExit>
                                <Box sx={{ p: 4, bgcolor: 'action.hover' }}>
                                  <Grid container spacing={4}>
                                    <Grid item xs={12} md={6}>
                                      <Typography variant='subtitle2' gutterBottom>
                                        <Info size={14} /> Détails Articles
                                      </Typography>
                                      <Box
                                        sx={{
                                          bgcolor: 'background.paper',
                                          p: 2,
                                          borderRadius: 1,
                                          border: '1px solid',
                                          borderColor: 'divider'
                                        }}
                                      >
                                        {articleList.map((it, i) => (
                                          <Box key={i} display='flex' justifyContent='space-between' sx={{ mb: 1 }}>
                                            <Typography variant='caption'>
                                              {/* ✅ On gère les deux formats de noms de champs possibles */}•{' '}
                                              {it.designation_article || it.designation} (x{it.l_quantite || it.qte})
                                            </Typography>
                                            <Typography variant='caption' fontWeight='bold'>
                                              {formatMoney(it.l_prix_v_total_ttc || it.total_ttc)}
                                            </Typography>
                                          </Box>
                                        ))}
                                      </Box>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                      <Typography variant='subtitle2' gutterBottom>
                                        <MapPin size={14} /> Infos Techniques
                                      </Typography>
                                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                                        <Box>
                                          <Typography variant='caption' color='text.disabled'>
                                            Distance
                                          </Typography>
                                          <Typography variant='body2'>{doc.distance || 'N/A'}</Typography>
                                        </Box>
                                        <Box>
                                          <Typography variant='caption' color='text.disabled'>
                                            Durée Vente
                                          </Typography>
                                          <Typography variant='body2'>{doc.duree_de_vente || 'N/A'}</Typography>
                                        </Box>
                                        <Box>
                                          <Typography variant='caption' color='text.disabled'>
                                            Client App ID
                                          </Typography>
                                          <Typography variant='body2'>{doc.id_clt_app || 'N/A'}</Typography>
                                        </Box>
                                        <Box>
                                          <Typography variant='caption' color='text.disabled'>
                                            Source App
                                          </Typography>
                                          <Typography variant='body2' sx={{ fontSize: '10px' }}>
                                            {doc.source}
                                          </Typography>
                                        </Box>
                                      </Box>
                                    </Grid>
                                  </Grid>
                                </Box>
                              </Collapse>
                            </TableCell>
                          </TableRow>
                        </Fragment>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
        {/* --- 2. RÉSUMÉ PAR ARTICLE (GAUCHE) --- */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant='h6' sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <ListIcon size={20} /> Ventes par Article
              </Typography>
              <TableContainer sx={{ maxHeight: 400 }}>
                <Table stickyHeader size='small'>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 'bold' }}>ARTICLE</TableCell>
                      <TableCell align='center' sx={{ fontWeight: 'bold' }}>
                        QTÉ
                      </TableCell>
                      <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                        TOTAL TTC
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {salesData.refSums.map((item, index) => (
                      <TableRow key={index} hover>
                        <TableCell>
                          <Typography variant='body2' fontWeight={600}>
                            {item.COL_DESIGNATION}
                          </Typography>
                          <Typography variant='caption' color='text.disabled'>
                            {item.COL_REF}
                          </Typography>
                        </TableCell>
                        <TableCell align='center'>
                          <Chip label={item.COL_QTE_SUM} size='small' color='info' variant='tonal' />
                        </TableCell>
                        <TableCell align='right' sx={{ fontWeight: 'bold' }}>
                          {formatMoney(item.COL_TOTAL_SUM)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* --- 3. RÉSUMÉ PAR FAMILLE (DROITE) --- */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant='h6' sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Layers size={20} /> Ventes par Famille
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {salesData.famSums.map((fam, idx) => (
                  <Box
                    key={idx}
                    sx={{ p: 3, borderRadius: 1, border: '1px solid', borderColor: 'divider', bgcolor: 'action.hover' }}
                  >
                    <Box display='flex' justifyContent='space-between' alignItems='center'>
                      <Typography variant='body2' fontWeight='bold'>
                        {fam.COL_FAMILLE}
                      </Typography>
                      <Typography variant='body2' color='primary' fontWeight='800'>
                        {formatMoney(fam.COL_TOTAL_SUM)}
                      </Typography>
                    </Box>
                    <Typography variant='caption'>{fam.COL_QTE_SUM} articles vendus</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default CloudSalesTable
