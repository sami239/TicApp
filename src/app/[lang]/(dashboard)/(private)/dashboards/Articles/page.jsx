'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  
  TextField,
  InputAdornment,
  CircularProgress,
  Divider,
  Tooltip
} from '@mui/material'

// Icon Imports
import { Search, Tag, Barcode, Package } from 'lucide-react'

// Action Import
import { fetchCatalog } from '@/app/server/actions/catalog'

const CatalogView = () => {
  // --- States ---
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [articles, setArticles] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  // --- Initialisation ---
  useEffect(() => {
    setMounted(true)
    const idBtq = localStorage.getItem('selected_idBtq')

    if (idBtq) loadArticles(idBtq)
  }, [])

  const loadArticles = async idBtq => {
    setLoading(true)

    try {
      const data = await fetchCatalog(idBtq)

      setArticles(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Erreur chargement catalogue:', error)
    } finally {
      setLoading(false)
    }
  }

  // --- Filtrage (Désignation, Référence ou Code-barres) ---
  const filteredArticles = articles.filter(art => {
    const search = searchTerm.toLowerCase()

    return (
      art.designation?.toLowerCase().includes(search) ||
      art.reference?.toLowerCase().includes(search) ||
      (art.barcodes && art.barcodes.some(cb => cb.includes(search)))
    )
  })

  if (!mounted) return null

  return (
    <Grid container spacing={6}>
      {/* HEADER SECTION */}
      <Grid
        item
        xs={12}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}
      >
        <Box>
          <Typography variant='h4'>📦 Catalogue Articles</Typography>
          <Typography variant='body2' color='text.secondary'>
            Consultez les produits et le stock réel synchronisé (Cloud + Local)
          </Typography>
        </Box>

        <TextField
          size='small'
          placeholder='Nom, Référence ou Code-barres...'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          sx={{ minWidth: 350, bgcolor: 'background.paper' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <Search size={18} />
              </InputAdornment>
            )
          }}
        />
      </Grid>

      {/* ARTICLES GRID */}
      {loading ? (
        <Grid item xs={12} sx={{ textAlign: 'center', py: 20 }}>
          <CircularProgress size={40} />
          <Typography sx={{ mt: 4 }} color='text.secondary'>
            Chargement du catalogue...
          </Typography>
        </Grid>
      ) : filteredArticles.length === 0 ? (
        <Grid item xs={12} sx={{ textAlign: 'center', py: 20 }}>
          <Box sx={{ opacity: 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Package size={60} />
            <Typography variant='h6' sx={{ mt: 2 }}>
              Aucun article trouvé.
            </Typography>
          </Box>
        </Grid>
      ) : (
        filteredArticles.map(art => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={art._id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(var(--mui-palette-common-blackChannel), 0.15)',
                  transform: 'translateY(-5px)',
                  borderColor: 'primary.main'
                },
                border: '1px solid',
                borderColor: 'divider'
              }}
            >
              {/* Badge Stock Réel */}
             

              {/* Image de l'article avec Fallback */}
              <Box sx={{ p: 4, bgcolor: 'action.hover', display: 'flex', justifyContent: 'center' }}>
                <CardMedia
                  component='img'
                  height='160'
                  image={art.photo_url_web || '/images/pages/PasImage.png'}
                  alt={art.designation}
                  onError={e => {
                    e.target.src = '/images/pages/PasImage.png'
                  }}
                  sx={{ objectFit: 'contain' }}
                />
              </Box>

              <Divider />

              <CardContent sx={{ flexGrow: 1, p: 5 }}>
                <Typography
                  variant='caption'
                  color='primary'
                  sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}
                >
                  {art.famille || 'Général'}
                </Typography>

                <Typography
                  variant='h6'
                  sx={{
                    my: 2,
                    fontWeight: 600,
                    lineHeight: 1.3,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    minHeight: '2.8rem'
                  }}
                >
                  {art.designation}
                </Typography>

                {/* Info Métadonnées : Référence et Code-barres */}
                <Grid container spacing={2} sx={{ mb: 4 }}>
                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Tag size={14} className='text-secondary' />
                      <Typography variant='caption' sx={{ fontWeight: 500 }}>
                        {art.reference}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Barcode size={14} className='text-secondary' />
                      <Typography variant='caption' sx={{ fontFamily: 'monospace' }}>
                        {art.barcodes?.[0] || 'N/A'}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: 'auto' }}>
                  <Box>
                    <Typography variant='caption' display='block' color='text.disabled' sx={{ mb: 0.5 }}>
                      Prix Public
                    </Typography>
                    <Typography variant='h5' color='primary' sx={{ fontWeight: 800 }}>
                      {art.prix_vente_1?.toFixed(3)} <small style={{ fontSize: '0.6em' }}>TND</small>
                    </Typography>
                  </Box>

                  {art.prix_vente_2 > 0 && (
                    <Tooltip title='Prix Revendeur / Gros'>
                      <Box sx={{ textAlign: 'right', cursor: 'help' }}>
                        <Typography variant='caption' display='block' color='text.disabled' sx={{ mb: 0.5 }}>
                          Prix 2
                        </Typography>
                        <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                          {art.prix_vente_2?.toFixed(3)}
                        </Typography>
                      </Box>
                    </Tooltip>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))
      )}
    </Grid>
  )
}

export default CatalogView
