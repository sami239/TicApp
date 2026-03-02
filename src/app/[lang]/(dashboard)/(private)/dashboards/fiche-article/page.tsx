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

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Import Components
import ArticlesList from './listeArticle'
import ArticleForm from './FormArticle'
import ArticleView from './ArticleView'
import ArticleStats from './statutArticle'
import ArticleImport from './ImportationArticle'
import ArticleSearch from './rechercheArticle'

// Types
export type ArticleType = {
  id: string
  codeBarres: string
  referenceInterne: string
  designation: string
  rayon: string
  famille: string
  sousFamille: string
  gamme: string
  marque: string
  prixAchat: number
  prixVente: number
  prixTTC: number
  tauxTVA: number
  stock: number
  stockMin: number
  stockMax: number
  poidsBrut: number
  poidsNet: number
  status: 'active' | 'inactive'
  horsStock: boolean
  compose: boolean
  articleSoutenu: boolean
  fabrication: boolean
  tvaAchat: boolean
  tvaVente: boolean
  createdAt: string
  updatedAt: string
}

// Breadcrumb item type
type BreadcrumbItem = {
  label: string
  active?: boolean
  action?: () => void
}

// Main Page Component
const ArticlesMainPage = () => {
  const t = useT()

  // State for current view - Added 'view' to the union type
  const [currentView, setCurrentView] = useState<
    'list' | 'create' | 'edit' | 'view' | 'stats' | 'import' | 'export' | 'search'
  >('list')

  const [selectedArticle, setSelectedArticle] = useState<ArticleType | null>(null)

  // Quick actions data
  const quickActions = [
    {
      icon: 'tabler-plus',
      title: t('article.quickActions.create.title'),
      description: t('article.quickActions.create.description'),
      color: 'primary' as const,
      action: () => setCurrentView('create')
    },
    {
      icon: 'tabler-file-import',
      title: t('article.quickActions.import.title'),
      description: t('article.quickActions.import.description'),
      color: 'info' as const,
      action: () => setCurrentView('import')
    },
    {
      icon: 'tabler-search',
      title: t('article.quickActions.search.title'),
      description: t('article.quickActions.search.description'),
      color: 'secondary' as const,
      action: () => setCurrentView('search')
    }
  ]

  // Navigation handlers
  const handleViewArticle = (article: ArticleType) => {
    setSelectedArticle(article)
    setCurrentView('view')
  }

  const handleEditArticle = (article: ArticleType) => {
    setSelectedArticle(article)
    setCurrentView('edit')
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedArticle(null)
  }

  const renderBreadcrumb = () => {
    const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
      list: [{ label: t('article.breadcrumb.home'), active: true }],
      create: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('article.breadcrumb.create'), active: true }
      ],
      edit: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('article.breadcrumb.edit'), active: true }
      ],
      view: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: selectedArticle?.designation || t('common.actions.view'), active: true }
      ],
      stats: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('article.breadcrumb.stats'), active: true }
      ],
      import: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('article.breadcrumb.import'), active: true }
      ],
      export: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('article.breadcrumb.export'), active: true }
      ],
      search: [
        { label: t('article.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('article.breadcrumb.search'), active: true }
      ]
    }

    const items = breadcrumbMap[currentView] || []

    return (
      <Box className='flex items-center gap-2 mbe-6'>
        {items.map((item, index) => (
          <Box key={index} className='flex items-center gap-2'>
            {index > 0 && <i className='tabler-chevron-right text-sm text-gray-400' />}
            {item.active ? (
              <Typography variant='body2' color='primary' className='font-medium'>
                {item.label}
              </Typography>
            ) : (
              <Button
                variant='text'
                size='small'
                className='p-0 min-w-auto text-sm text-gray-600 hover:text-primary'
                onClick={item.action}
              >
                {item.label}
              </Button>
            )}
          </Box>
        ))}
      </Box>
    )
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'create':
        return <ArticleForm onSave={handleBackToList} onCancel={handleBackToList} />

      case 'edit':
        return <ArticleForm article={selectedArticle} onSave={handleBackToList} onCancel={handleBackToList} />

      case 'view':
        return selectedArticle ? (
          <ArticleView article={selectedArticle} onBack={handleBackToList} onEdit={handleEditArticle} />
        ) : null

      case 'stats':
        return <ArticleStats onBack={handleBackToList} />

      case 'import':
        return <ArticleImport onBack={handleBackToList} />

      case 'search':
        return (
          <ArticleSearch
            onBack={handleBackToList}
            onEditArticle={handleEditArticle}

            //onViewArticle={handleViewArticle}
          />
        )

      default:
        return (
          <>
            {/* Dashboard Overview */}
            <Grid container spacing={6} className='mbe-6'>
              <Grid size={{ xs: 12 }}>
                <Card>
                  <CardHeader
                    title={t('article.dashboard.title')}
                    subheader={t('article.dashboard.subtitle')}
                    action={
                      <Button
                        variant='outlined'
                        startIcon={<i className='tabler-chart-bar' />}
                        onClick={() => setCurrentView('stats')}
                      >
                        {t('article.dashboard.viewStats')}
                      </Button>
                    }
                  />
                  <CardContent>
                    <Grid container spacing={4}>
                      {quickActions.map((action, index) => (
                        <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                          <Card className='cursor-pointer hover:shadow-md transition-shadow' onClick={action.action}>
                            <CardContent className='text-center p-6'>
                              <Box className='flex flex-col items-center gap-3'>
                                <Box className={`p-3 rounded-full bg-${action.color}-50 text-${action.color}-600`}>
                                  <i className={`${action.icon} text-2xl`} />
                                </Box>
                                <Typography variant='h6' className='font-medium'>
                                  {action.title}
                                </Typography>
                                <Typography variant='body2' color='text.secondary' className='text-center'>
                                  {action.description}
                                </Typography>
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

            {/* Articles List */}
            <ArticlesList onEditArticle={handleEditArticle} onViewArticle={handleViewArticle} />
          </>
        )
    }
  }

  return (
    <Box className='p-6'>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        {currentView !== 'list' && (
          <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={handleBackToList}>
            {t('common.actions.back')}
          </Button>
        )}
      </Box>

      {/* Breadcrumb */}
      {renderBreadcrumb()}

      {/* Current View */}
      {renderCurrentView()}
    </Box>
  )
}

export default ArticlesMainPage
