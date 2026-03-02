// components/ArticleSearch.tsx
'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Slider from '@mui/material/Slider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import InputAdornment from '@mui/material/InputAdornment'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Types
import type { ArticleType } from './page'

// Props
interface ArticleSearchProps {
  onBack: () => void
  onEditArticle: (article: ArticleType) => void
}

const ArticleSearch = ({ onBack, onEditArticle }: ArticleSearchProps) => {
  const t = useT()

  // Search filters state
  const [filters, setFilters] = useState({
    searchTerm: '',
    codeBarres: '',
    referenceInterne: '',
    rayon: '',
    famille: '',
    marque: '',
    priceRange: [0, 1000],
    stockRange: [0, 500],
    status: [] as string[],
    options: [] as string[],
    dateRange: {
      from: '',
      to: ''
    }
  })

  // Search results state
  const [searchResults, setSearchResults] = useState<ArticleType[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [totalResults, setTotalResults] = useState(0)

  // Mock data for search
  const mockArticles: ArticleType[] = [
    {
      id: '1',
      codeBarres: '1234567890123',
      referenceInterne: 'REF001',
      designation: 'Smartphone Galaxy S24',
      rayon: 'Électronique',
      famille: 'Téléphones',
      sousFamille: 'Smartphones',
      gamme: 'Premium',
      marque: 'Samsung',
      prixAchat: 450.0,
      prixVente: 699.0,
      prixTTC: 838.8,
      tauxTVA: 20,
      stock: 25,
      stockMin: 5,
      stockMax: 100,
      poidsBrut: 0.18,
      poidsNet: 0.167,
      status: 'active',
      horsStock: false,
      compose: false,
      articleSoutenu: true,
      fabrication: false,
      tvaAchat: true,
      tvaVente: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-02-10'
    },
    {
      id: '2',
      codeBarres: '2345678901234',
      referenceInterne: 'REF002',
      designation: 'T-shirt Cotton Bio',
      rayon: 'Vêtements',
      famille: 'Hauts',
      sousFamille: 'T-shirts',
      gamme: 'Éco',
      marque: 'EcoWear',
      prixAchat: 8.5,
      prixVente: 19.9,
      prixTTC: 23.88,
      tauxTVA: 20,
      stock: 150,
      stockMin: 20,
      stockMax: 500,
      poidsBrut: 0.2,
      poidsNet: 0.18,
      status: 'active',
      horsStock: false,
      compose: false,
      articleSoutenu: false,
      fabrication: true,
      tvaAchat: true,
      tvaVente: true,
      createdAt: '2024-01-20',
      updatedAt: '2024-02-15'
    }
  ]

  // Handle filter changes
  const handleFilterChange = (field: string, value: any) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }

  // Handle checkbox changes for multi-select filters
  const handleMultiSelectChange = (field: string, value: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
    }))
  }

  // Perform search
  const performSearch = () => {
    setIsSearching(true)

    // Simulate API call
    setTimeout(() => {
      let results = [...mockArticles]

      // Apply filters
      if (filters.searchTerm) {
        results = results.filter(
          article =>
            article.designation.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
            article.referenceInterne.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
            article.marque.toLowerCase().includes(filters.searchTerm.toLowerCase())
        )
      }

      if (filters.codeBarres) {
        results = results.filter(article => article.codeBarres.includes(filters.codeBarres))
      }

      if (filters.rayon) {
        results = results.filter(article => article.rayon === filters.rayon)
      }

      if (filters.status.length > 0) {
        results = results.filter(article => filters.status.includes(article.status))
      }

      // Price range filter
      results = results.filter(
        article => article.prixVente >= filters.priceRange[0] && article.prixVente <= filters.priceRange[1]
      )

      // Stock range filter
      results = results.filter(
        article => article.stock >= filters.stockRange[0] && article.stock <= filters.stockRange[1]
      )

      setSearchResults(results)
      setTotalResults(results.length)
      setIsSearching(false)
    }, 1000)
  }

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      codeBarres: '',
      referenceInterne: '',
      rayon: '',
      famille: '',
      marque: '',
      priceRange: [0, 1000],
      stockRange: [0, 500],
      status: [],
      options: [],
      dateRange: { from: '', to: '' }
    })
    setSearchResults([])
    setTotalResults(0)
  }

  // Auto-search when filters change
  useEffect(() => {
    if (filters.searchTerm.length > 2 || filters.codeBarres || filters.referenceInterne) {
      const debounceTimer = setTimeout(() => {
        performSearch()
      }, 500)

      return () => clearTimeout(debounceTimer)
    }
  }, [filters.searchTerm, filters.codeBarres, filters.referenceInterne])

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Box>
          <Typography variant='h5' className='font-bold flex items-center gap-2'>
            <i className='tabler-search text-primary' />
            {t('article.search.title')}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {t('article.search.subtitle')}
          </Typography>
        </Box>
        <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={onBack}>
          {t('common.actions.back')}
        </Button>
      </Box>

      <Grid container spacing={6}>
        {/* Search Filters */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardHeader
              title={t('article.search.filters.title')}
              action={
                <Button size='small' onClick={clearFilters} startIcon={<i className='tabler-x' />}>
                  {t('common.actions.clear')}
                </Button>
              }
            />
            <CardContent>
              {/* Quick Search */}
              <Box className='mbe-4'>
                <CustomTextField
                  fullWidth
                  label={t('article.search.filters.quickSearch')}
                  value={filters.searchTerm}
                  onChange={e => handleFilterChange('searchTerm', e.target.value)}
                  placeholder={t('article.search.placeholders.quickSearch')}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <i className='tabler-search' />
                      </InputAdornment>
                    )
                  }}
                />
              </Box>

              {/* Advanced Filters */}
              <Accordion>
                <AccordionSummary expandIcon={<i className='tabler-chevron-down' />}>
                  <Typography variant='body2' className='font-medium'>
                    {t('article.search.filters.identification')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={3}>
                    <Grid size={12}>
                      <CustomTextField
                        fullWidth
                        size='small'
                        label={t('article.fields.codeBarres')}
                        value={filters.codeBarres}
                        onChange={e => handleFilterChange('codeBarres', e.target.value)}
                        placeholder={t('article.search.placeholders.codeBarres')}
                      />
                    </Grid>
                    <Grid size={12}>
                      <CustomTextField
                        fullWidth
                        size='small'
                        label={t('article.fields.referenceInterne')}
                        value={filters.referenceInterne}
                        onChange={e => handleFilterChange('referenceInterne', e.target.value)}
                        placeholder={t('article.search.placeholders.referenceInterne')}
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<i className='tabler-chevron-down' />}>
                  <Typography variant='body2' className='font-medium'>
                    {t('article.search.filters.classification')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={3}>
                    <Grid size={12}>
                      <FormControl fullWidth size='small'>
                        <InputLabel>{t('article.fields.rayon')}</InputLabel>
                        <Select
                          value={filters.rayon}
                          label={t('article.fields.rayon')}
                          onChange={e => handleFilterChange('rayon', e.target.value)}
                        >
                          <MenuItem value=''>{t('common.labels.all')}</MenuItem>
                          <MenuItem value='Électronique'>Électronique</MenuItem>
                          <MenuItem value='Vêtements'>Vêtements</MenuItem>
                          <MenuItem value='Alimentaire'>Alimentaire</MenuItem>
                          <MenuItem value='Cosmétiques'>Cosmétiques</MenuItem>
                          <MenuItem value='Meubles'>Meubles</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid size={12}>
                      <CustomTextField
                        fullWidth
                        size='small'
                        label={t('article.fields.famille')}
                        value={filters.famille}
                        onChange={e => handleFilterChange('famille', e.target.value)}
                      />
                    </Grid>
                    <Grid size={12}>
                      <CustomTextField
                        fullWidth
                        size='small'
                        label={t('article.fields.marque')}
                        value={filters.marque}
                        onChange={e => handleFilterChange('marque', e.target.value)}
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<i className='tabler-chevron-down' />}>
                  <Typography variant='body2' className='font-medium'>
                    {t('article.search.filters.pricing')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Box className='mbe-4'>
                    <Typography variant='body2' className='mbe-2'>
                      {t('article.search.filters.priceRange')}: {filters.priceRange[0]} - {filters.priceRange[1]}
                    </Typography>
                    <Slider
                      value={filters.priceRange}
                      onChange={(_, value) => handleFilterChange('priceRange', value)}
                      valueLabelDisplay='auto'
                      min={0}
                      max={1000}
                      step={10}
                    />
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<i className='tabler-chevron-down' />}>
                  <Typography variant='body2' className='font-medium'>
                    {t('article.search.filters.inventory')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Box className='mbe-4'>
                    <Typography variant='body2' className='mbe-2'>
                      {t('article.search.filters.stockRange')}: {filters.stockRange[0]} - {filters.stockRange[1]}
                    </Typography>
                    <Slider
                      value={filters.stockRange}
                      onChange={(_, value) => handleFilterChange('stockRange', value)}
                      valueLabelDisplay='auto'
                      min={0}
                      max={500}
                      step={5}
                    />
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<i className='tabler-chevron-down' />}>
                  <Typography variant='body2' className='font-medium'>
                    {t('article.search.filters.status')}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Box>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={filters.status.includes('active')}
                          onChange={e => handleMultiSelectChange('status', 'active', e.target.checked)}
                        />
                      }
                      label={t('common.status.active')}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={filters.status.includes('inactive')}
                          onChange={e => handleMultiSelectChange('status', 'inactive', e.target.checked)}
                        />
                      }
                      label={t('common.status.inactive')}
                    />
                  </Box>
                </AccordionDetails>
              </Accordion>

              {/* Search Button */}
              <Button
                variant='contained'
                fullWidth
                onClick={performSearch}
                startIcon={<i className='tabler-search' />}
                disabled={isSearching}
                className='mts-4'
              >
                {isSearching ? t('article.search.searching') : t('common.actions.search')}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Search Results */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardHeader
              title={
                <Box className='flex items-center gap-2'>
                  <i className='tabler-list' />
                  {t('article.search.results.title')}
                  {totalResults > 0 && (
                    <Chip size='small' label={`${totalResults} ${t('article.search.results.found')}`} />
                  )}
                </Box>
              }
              action={
                searchResults.length > 0 && (
                  <Button size='small' startIcon={<i className='tabler-download' />}>
                    {t('common.actions.export')}
                  </Button>
                )
              }
            />
            <CardContent>
              {isSearching ? (
                <Box className='text-center py-8'>
                  <i className='tabler-loader-2 text-4xl text-primary animate-spin mbe-4' />
                  <Typography variant='body1' color='text.secondary'>
                    {t('article.search.searching')}...
                  </Typography>
                </Box>
              ) : searchResults.length === 0 ? (
                <Box className='text-center py-8'>
                  <i className='tabler-search-off text-6xl text-gray-300 mbe-4' />
                  <Typography variant='h6' color='text.secondary' className='mbe-2'>
                    {totalResults === 0 && (filters.searchTerm || filters.codeBarres || filters.referenceInterne)
                      ? t('article.search.results.noResults')
                      : t('article.search.results.startSearching')}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    {t('article.search.results.searchHint')}
                  </Typography>
                </Box>
              ) : (
                <Grid container spacing={3}>
                  {searchResults.map(article => (
                    <Grid key={article.id} size={{ xs: 12 }}>
                      <Card variant='outlined' className='hover:shadow-md transition-shadow'>
                        <CardContent>
                          <Grid container spacing={3} alignItems='center'>
                            {/* Article Info */}
                            <Grid size={{ xs: 12, sm: 6 }}>
                              <Box>
                                <Typography variant='h6' className='font-medium mbe-1'>
                                  {article.designation}
                                </Typography>
                                <Typography variant='body2' color='text.secondary' className='mbe-2'>
                                  {article.referenceInterne} • {article.marque}
                                </Typography>
                                <Box className='flex gap-1 mbe-2'>
                                  <Typography variant='caption' className='bg-gray-100 px-2 py-1 rounded'>
                                    {article.codeBarres}
                                  </Typography>
                                </Box>
                                <Typography variant='body2' color='text.secondary'>
                                  {article.rayon} → {article.famille}
                                </Typography>
                              </Box>
                            </Grid>

                            {/* Pricing & Stock */}
                            <Grid size={{ xs: 12, sm: 3 }}>
                              <Box>
                                <Typography variant='body2' color='text.secondary'>
                                  {t('article.fields.prixVente')}
                                </Typography>
                                <Typography variant='h6' className='font-bold'>
                                  {article.prixVente.toFixed(2)}
                                </Typography>
                                <Typography variant='caption' color='text.secondary'>
                                  TTC: {article.prixTTC.toFixed(2)}
                                </Typography>
                              </Box>
                              <Box className='mts-2'>
                                <Typography variant='body2' color='text.secondary'>
                                  {t('article.fields.stock')}
                                </Typography>
                                <Typography
                                  variant='h6'
                                  className={`font-bold ${article.stock <= article.stockMin ? 'text-error' : ''}`}
                                >
                                  {article.stock}
                                  {article.stock <= article.stockMin && (
                                    <i className='tabler-alert-triangle text-error mls-1' />
                                  )}
                                </Typography>
                              </Box>
                            </Grid>

                            {/* Status & Actions */}
                            <Grid size={{ xs: 12, sm: 3 }}>
                              <Box className='flex flex-col gap-2'>
                                <Box className='flex gap-1'>
                                  <Chip
                                    size='small'
                                    label={
                                      article.status === 'active'
                                        ? t('common.status.active')
                                        : t('common.status.inactive')
                                    }
                                    color={article.status === 'active' ? 'success' : 'error'}
                                    variant='tonal'
                                  />
                                </Box>
                                <Box className='flex gap-1'>
                                  {article.horsStock && (
                                    <Chip
                                      size='small'
                                      label={t('article.badges.horsStock')}
                                      color='warning'
                                      variant='tonal'
                                    />
                                  )}
                                  {article.articleSoutenu && (
                                    <Chip
                                      size='small'
                                      label={t('article.badges.soutenu')}
                                      color='info'
                                      variant='tonal'
                                    />
                                  )}
                                  {article.compose && (
                                    <Chip
                                      size='small'
                                      label={t('article.badges.compose')}
                                      color='secondary'
                                      variant='tonal'
                                    />
                                  )}
                                </Box>
                                <Box className='flex gap-1 mts-2'>
                                  <IconButton
                                    size='small'
                                    color='primary'
                                    onClick={() => onEditArticle(article)}
                                    title={t('common.actions.edit')}
                                  >
                                    <i className='tabler-edit' />
                                  </IconButton>
                                  <IconButton size='small' title={t('common.actions.view')}>
                                    <i className='tabler-eye' />
                                  </IconButton>
                                  <IconButton size='small' title={t('common.actions.duplicate')}>
                                    <i className='tabler-copy' />
                                  </IconButton>
                                </Box>
                              </Box>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ArticleSearch
