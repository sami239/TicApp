// components/ArticleStats.tsx
'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Props
interface ArticleStatsProps {
  onBack: () => void
}

const ArticleStats = ({ onBack }: ArticleStatsProps) => {
  const t = useT()

  // State for filters
  const [selectedPeriod, setSelectedPeriod] = useState('month')
  const [selectedRayon, setSelectedRayon] = useState('all')

  // Mock data for statistics
  const statsData = {
    overview: {
      totalArticles: 1248,
      activeArticles: 1156,
      inactiveArticles: 92,
      lowStockArticles: 34,
      outOfStockArticles: 12,
      totalValue: 485670.5,
      averagePrice: 42.85
    },
    byRayon: [
      { name: 'Électronique', count: 312, value: 185420.3, percentage: 25.0 },
      { name: 'Vêtements', count: 289, value: 95230.15, percentage: 23.2 },
      { name: 'Alimentaire', count: 234, value: 125680.45, percentage: 18.8 },
      { name: 'Cosmétiques', count: 198, value: 45890.25, percentage: 15.9 },
      { name: 'Meubles', count: 145, value: 89750.6, percentage: 11.6 },
      { name: 'Autres', count: 70, value: 23400.75, percentage: 5.6 }
    ],
    topPerformers: [
      { designation: 'Smartphone Galaxy S24', sales: 156, revenue: 108844.0 },
      { designation: 'T-shirt Cotton Bio', sales: 234, revenue: 4657.6 },
      { designation: 'Crème Anti-Âge Premium', sales: 89, revenue: 5331.1 },
      { designation: 'Yaourt Nature Bio 125g', sales: 445, revenue: 396.05 },
      { designation: 'Chaise Bureau Ergonomique', sales: 23, revenue: 5747.7 }
    ],
    alerts: [
      { type: 'lowStock', count: 34, severity: 'warning' },
      { type: 'outOfStock', count: 12, severity: 'error' },
      { type: 'overStock', count: 8, severity: 'info' },
      { type: 'inactive', count: 92, severity: 'default' }
    ]
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Box>
          <Typography variant='h5' className='font-bold flex items-center gap-2'>
            <i className='tabler-chart-bar text-primary' />
            {t('article.stats.title')}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {t('article.stats.subtitle')}
          </Typography>
        </Box>
        <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={onBack}>
          {t('common.actions.back')}
        </Button>
      </Box>

      {/* Filters */}
      <Card className='mbe-6'>
        <CardContent>
          <Grid container spacing={4} alignItems='center'>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t('article.stats.filters.period')}</InputLabel>
                <Select
                  value={selectedPeriod}
                  label={t('article.stats.filters.period')}
                  onChange={e => setSelectedPeriod(e.target.value)}
                >
                  <MenuItem value='week'>{t('article.stats.periods.week')}</MenuItem>
                  <MenuItem value='month'>{t('article.stats.periods.month')}</MenuItem>
                  <MenuItem value='quarter'>{t('article.stats.periods.quarter')}</MenuItem>
                  <MenuItem value='year'>{t('article.stats.periods.year')}</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth size='small'>
                <InputLabel>{t('article.stats.filters.rayon')}</InputLabel>
                <Select
                  value={selectedRayon}
                  label={t('article.stats.filters.rayon')}
                  onChange={e => setSelectedRayon(e.target.value)}
                >
                  <MenuItem value='all'>{t('common.labels.all')}</MenuItem>
                  <MenuItem value='electronique'>Électronique</MenuItem>
                  <MenuItem value='vetements'>Vêtements</MenuItem>
                  <MenuItem value='alimentaire'>Alimentaire</MenuItem>
                  <MenuItem value='cosmetiques'>Cosmétiques</MenuItem>
                  <MenuItem value='meubles'>Meubles</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button variant='contained' startIcon={<i className='tabler-refresh' />} fullWidth>
                {t('common.actions.refresh')}
              </Button>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Button variant='outlined' startIcon={<i className='tabler-download' />} fullWidth>
                {t('common.actions.export')}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={6}>
        {/* Overview Cards */}
        <Grid size={{ xs: 12 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Box className='flex flex-col items-center gap-3'>
                    <Box className='p-3 rounded-full bg-primary-50 text-primary-600'>
                      <i className='tabler-package text-2xl' />
                    </Box>
                    <Typography variant='h4' className='font-bold'>
                      {statsData.overview.totalArticles.toLocaleString()}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.stats.metrics.totalArticles')}
                    </Typography>
                    <Box className='flex items-center gap-2'>
                      <Chip
                        size='small'
                        label={`${statsData.overview.activeArticles} ${t('common.status.active')}`}
                        color='success'
                        variant='tonal'
                      />
                      <Chip
                        size='small'
                        label={`${statsData.overview.inactiveArticles} ${t('common.status.inactive')}`}
                        color='error'
                        variant='tonal'
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Box className='flex flex-col items-center gap-3'>
                    <Box className='p-3 rounded-full bg-success-50 text-success-600'>
                      <i className='tabler-currency-euro text-2xl' />
                    </Box>
                    <Typography variant='h4' className='font-bold'>
                      {statsData.overview.totalValue.toLocaleString()} €
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.stats.metrics.totalValue')}
                    </Typography>
                    <Typography variant='caption' color='text.secondary'>
                      {t('article.stats.metrics.averagePrice')}: {statsData.overview.averagePrice.toFixed(2)} €
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Box className='flex flex-col items-center gap-3'>
                    <Box className='p-3 rounded-full bg-warning-50 text-warning-600'>
                      <i className='tabler-alert-triangle text-2xl' />
                    </Box>
                    <Typography variant='h4' className='font-bold'>
                      {statsData.overview.lowStockArticles}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.stats.metrics.lowStock')}
                    </Typography>
                    <LinearProgress
                      variant='determinate'
                      value={(statsData.overview.lowStockArticles / statsData.overview.totalArticles) * 100}
                      color='warning'
                      className='w-full'
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent className='text-center'>
                  <Box className='flex flex-col items-center gap-3'>
                    <Box className='p-3 rounded-full bg-error-50 text-error-600'>
                      <i className='tabler-x-circle text-2xl' />
                    </Box>
                    <Typography variant='h4' className='font-bold'>
                      {statsData.overview.outOfStockArticles}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.stats.metrics.outOfStock')}
                    </Typography>
                    <LinearProgress
                      variant='determinate'
                      value={(statsData.overview.outOfStockArticles / statsData.overview.totalArticles) * 100}
                      color='error'
                      className='w-full'
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Distribution by Rayon */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardHeader
              title={t('article.stats.sections.distributionByRayon')}
              action={
                <Button size='small' endIcon={<i className='tabler-external-link' />}>
                  {t('common.actions.viewDetails')}
                </Button>
              }
            />
            <CardContent>
              {statsData.byRayon.map((rayon, index) => (
                <Box key={index} className='mbe-4'>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Typography variant='body2' className='font-medium'>
                      {rayon.name}
                    </Typography>
                    <Box className='flex items-center gap-2'>
                      <Typography variant='body2' color='text.secondary'>
                        {rayon.count} articles
                      </Typography>
                      <Typography variant='body2' className='font-medium'>
                        {rayon.value.toLocaleString()} €
                      </Typography>
                    </Box>
                  </Box>
                  <LinearProgress variant='determinate' value={rayon.percentage} className='h-2 rounded' />
                  <Typography variant='caption' color='text.secondary'>
                    {rayon.percentage}% du total
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Alerts */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardHeader title={t('article.stats.sections.alerts')} />
            <CardContent>
              {statsData.alerts.map((alert, index) => (
                <Box key={index} className='flex items-center justify-between p-3 mb-2 rounded border'>
                  <Box className='flex items-center gap-3'>
                    <i
                      className={`tabler-${
                        alert.type === 'lowStock'
                          ? 'alert-triangle'
                          : alert.type === 'outOfStock'
                            ? 'x-circle'
                            : alert.type === 'overStock'
                              ? 'trending-up'
                              : 'eye-off'
                      } text-${
                        alert.severity === 'error'
                          ? 'error'
                          : alert.severity === 'warning'
                            ? 'warning'
                            : alert.severity === 'info'
                              ? 'info'
                              : 'gray-500'
                      }-600`}
                    />
                    <Typography variant='body2'>{t(`article.stats.alerts.${alert.type}`)}</Typography>
                  </Box>
                  <Chip
                    size='small'
                    label={alert.count}
                    color={alert.severity === 'default' ? undefined : (alert.severity as any)}
                    variant={alert.severity === 'default' ? 'outlined' : 'tonal'}
                  />
                </Box>
              ))}
              <Button variant='outlined' fullWidth className='mts-3'>
                {t('common.actions.viewAll')}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performers */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardHeader
              title={t('article.stats.sections.topPerformers')}
              action={
                <Button size='small' endIcon={<i className='tabler-external-link' />}>
                  {t('common.actions.viewDetails')}
                </Button>
              }
            />
            <CardContent>
              <Grid container spacing={3}>
                {statsData.topPerformers.map((article, index) => (
                  <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card variant='outlined'>
                      <CardContent>
                        <Box className='flex items-start justify-between mbe-2'>
                          <Typography variant='body2' className='font-medium' noWrap>
                            {article.designation}
                          </Typography>
                          <Chip size='small' label={`#${index + 1}`} color='primary' variant='tonal' />
                        </Box>
                        <Box className='flex justify-between items-center'>
                          <Box>
                            <Typography variant='caption' color='text.secondary'>
                              {t('article.stats.metrics.sales')}
                            </Typography>
                            <Typography variant='h6' className='font-bold'>
                              {article.sales}
                            </Typography>
                          </Box>
                          <Box className='text-right'>
                            <Typography variant='caption' color='text.secondary'>
                              {t('article.stats.metrics.revenue')}
                            </Typography>
                            <Typography variant='h6' className='font-bold text-success-600'>
                              {article.revenue.toLocaleString()} €
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ArticleStats


