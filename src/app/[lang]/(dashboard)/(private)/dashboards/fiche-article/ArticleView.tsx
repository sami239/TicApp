// components/ArticleView.tsx
'use client'

// React Imports
import { useMemo } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Avatar from '@mui/material/Avatar'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Types
import type { ArticleType } from './page'

// Props
interface ArticleViewProps {
  article: ArticleType
  onBack: () => void
  onEdit: (article: ArticleType) => void
}

const ArticleView = ({ article, onBack, onEdit }: ArticleViewProps) => {
  const t = useT()

  // Status color mapping using Vuexy colors
  const getStatusColor = (status: string) => {
    return status === 'active' ? 'success' : 'error'
  }

  // Stock status with Vuexy color scheme
  const stockStatus = useMemo(() => {
    if (article.horsStock) return { color: 'warning' as const, label: t('article.badges.horsStock') }
    if (article.stock <= article.stockMin) return { color: 'error' as const, label: t('article.alerts.lowStock') }

    return { color: 'success' as const, label: `${article.stock} ${t('article.fields.stock')}` }
  }, [article, t])

  // Options badges with Vuexy colors
  const optionsBadges = useMemo(() => {
    const badges = []

    if (article.horsStock) badges.push({ label: t('article.badges.horsStock'), color: 'warning' as const })
    if (article.compose) badges.push({ label: t('article.badges.compose'), color: 'info' as const })
    if (article.articleSoutenu) badges.push({ label: t('article.badges.soutenu'), color: 'success' as const })
    if (article.fabrication) badges.push({ label: t('article.badges.fabrication'), color: 'primary' as const })

    return badges
  }, [article, t])

  return (
    <Box>
      {/* Header with Actions - Vuexy styled */}
      <Card className='mbe-6 shadow-lg'>
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: 'primary.main', color: 'common.white', width: 56, height: 56 }}>
              <i className='tabler-package text-2xl' />
            </Avatar>
          }
          title={
            <Box>
              <Typography variant='h4' sx={{ color: 'text.primary', fontWeight: 600, mb: 0.5 }}>
                {article.designation}
              </Typography>
              <Typography variant='body1' sx={{ color: 'text.secondary' }}>
                {article.referenceInterne} • {article.marque}
              </Typography>
            </Box>
          }
          action={
            <Box className='flex gap-3'>
              <Button
                variant='contained'
                color='primary'
                size='large'
                startIcon={<i className='tabler-edit' />}
                onClick={() => onEdit(article)}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 3
                }}
              >
                {t('common.actions.edit')}
              </Button>
              <Button
                variant='outlined'
                color='secondary'
                size='large'
                startIcon={<i className='tabler-arrow-left' />}
                onClick={onBack}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 3
                }}
              >
                {t('common.actions.back')}
              </Button>
            </Box>
          }
          sx={{ pb: 3 }}
        />
      </Card>

      <Grid container spacing={6}>
        {/* Basic Information */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {t('article.form.steps.basicInfo')}
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.codeBarres')}
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 500 }}
                    >
                      {article.codeBarres}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.referenceInterne')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.referenceInterne}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.designation')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.designation}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.marque')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.marque}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.status')}
                    </Typography>
                    <Chip
                      size='medium'
                      label={article.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                      color={getStatusColor(article.status)}
                      variant='tonal'
                      sx={{ fontWeight: 500, borderRadius: 2 }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {t('article.form.summary.title')}
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Box className='flex flex-col gap-4'>
                {/* Stock Status */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: `${stockStatus.color}.lighter`,
                    border: 1,
                    borderColor: `${stockStatus.color}.light`
                  }}
                >
                  <Typography variant='h3' sx={{ fontWeight: 700, color: `${stockStatus.color}.main`, mb: 1 }}>
                    {article.stock}
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500, mb: 1 }}>
                    {t('article.fields.stock')}
                  </Typography>
                  <Chip
                    size='small'
                    label={stockStatus.label}
                    color={stockStatus.color}
                    sx={{ fontWeight: 500, borderRadius: 2 }}
                  />
                </Box>

                {/* Price */}
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'primary.lighter',
                    border: 1,
                    borderColor: 'primary.light'
                  }}
                >
                  <Typography variant='h5' sx={{ fontWeight: 600, color: 'primary.main', mb: 1 }}>
                    {article.prixVente.toFixed(2)}
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500, mb: 0.5 }}>
                    {t('article.fields.prixVente')}
                  </Typography>
                  <Typography variant='caption' sx={{ color: 'text.secondary' }}>
                    TTC: {article.prixTTC.toFixed(2)}
                  </Typography>
                </Box>

                {/* Options */}
                {optionsBadges.length > 0 && (
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 2, fontWeight: 500 }}>
                      {t('article.fields.options')}
                    </Typography>
                    <Box className='flex flex-wrap gap-2'>
                      {optionsBadges.map((badge, index) => (
                        <Chip
                          key={index}
                          size='small'
                          label={badge.label}
                          color={badge.color}
                          variant='tonal'
                          sx={{ fontWeight: 500, borderRadius: 2 }}
                        />
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Classification */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {t('article.form.steps.classification')}
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.rayon')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.rayon}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.famille')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.famille}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.sousFamille')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.sousFamille}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.gamme')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.gamme}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Pricing */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {t('article.form.steps.pricing')}
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.prixAchat')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.prixAchat.toFixed(2)}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.prixVente')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.prixVente.toFixed(2)}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.tauxTVA')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.tauxTVA}%
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.prixTTC')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'primary.main', fontWeight: 600 }}>
                      {article.prixTTC.toFixed(2)}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Divider sx={{ my: 2, borderColor: 'divider' }} />
                  <Box className='flex gap-4'>
                    <Box className='flex items-center gap-2'>
                      <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {t('article.fields.tvaAchat')}:
                      </Typography>
                      <Chip
                        size='small'
                        label={article.tvaAchat ? t('common.labels.yes') : t('common.labels.no')}
                        color={article.tvaAchat ? 'success' : 'default'}
                        variant='tonal'
                        sx={{ fontWeight: 500, borderRadius: 2 }}
                      />
                    </Box>
                    <Box className='flex items-center gap-2'>
                      <Typography variant='body2' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {t('article.fields.tvaVente')}:
                      </Typography>
                      <Chip
                        size='small'
                        label={article.tvaVente ? t('common.labels.yes') : t('common.labels.no')}
                        color={article.tvaVente ? 'success' : 'default'}
                        variant='tonal'
                        sx={{ fontWeight: 500, borderRadius: 2 }}
                      />
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Inventory */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {t('article.form.steps.inventory')}
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'info.lighter',
                      border: 1,
                      borderColor: 'info.light'
                    }}
                  >
                    <Typography variant='h6' sx={{ fontWeight: 600, color: 'info.main' }}>
                      {article.stock}
                    </Typography>
                    <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {t('article.fields.stock')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'warning.lighter',
                      border: 1,
                      borderColor: 'warning.light'
                    }}
                  >
                    <Typography variant='h6' sx={{ fontWeight: 600, color: 'warning.main' }}>
                      {article.stockMin}
                    </Typography>
                    <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {t('article.fields.stockMin')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box
                    sx={{
                      textAlign: 'center',
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'success.lighter',
                      border: 1,
                      borderColor: 'success.light'
                    }}
                  >
                    <Typography variant='h6' sx={{ fontWeight: 600, color: 'success.main' }}>
                      {article.stockMax}
                    </Typography>
                    <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {t('article.fields.stockMax')}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.poidsBrut')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.poidsBrut} kg
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      {t('article.fields.poidsNet')}
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {article.poidsNet} kg
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Metadata */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className='h-full shadow-md'>
            <CardHeader
              title={
                <Typography variant='h5' sx={{ color: 'text.primary', fontWeight: 600 }}>
                  Metadata
                </Typography>
              }
              sx={{ bgcolor: 'action.hover' }}
            />
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Date de création
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(article.createdAt).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      Dernière modification
                    </Typography>
                    <Typography variant='body1' sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {new Date(article.updatedAt).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Box>
                    <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1, fontWeight: 500 }}>
                      ID Article
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 500, fontSize: '0.9rem' }}
                    >
                      {article.id}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ArticleView
