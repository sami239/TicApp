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
import DeliveryNotesList from './listeBonSortie'
import DeliveryNoteForm from './FormBonSortie'
import DeliveryNoteView from './FicheBonSortie'
import DeliveryNoteStats from './statutBonSortie'

// Types
export type DeliveryNoteType = {
  id: string
  numeroBonSortie: string
  dateBonSortie: string
  dateLivraison: string
  clientId: string
  clientNom: string
  clientEmail: string
  clientAdresse: string
  clientTelephone: string
  adresseLivraison: string
  transporteur: string
  numeroCommande: string
  status: 'preparation' | 'pret' | 'expedie' | 'livre' | 'annule'
  priorite: 'normale' | 'urgente' | 'tres_urgente'
  typelivraison: 'standard' | 'express' | 'retrait_magasin'
  observations: string
  articles: DeliveryArticleType[]
  poidTotal: number
  nombreColis: number
  fraisTransport: number
  createdAt: string
  updatedAt: string
}

export type DeliveryArticleType = {
  id: string
  articleId: string
  designation: string
  reference: string
  quantiteDemandee: number
  quantiteLivree: number
  quantiteStock: number
  uniteMesure: string
  emplacement: string
  numeroLot: string
  datePeremption?: string
  observations?: string
}

// Breadcrumb item type
type BreadcrumbItem = {
  label: string
  active?: boolean
  action?: () => void
}

// Main Page Component
const DeliveryNotesMainPage = () => {
  const t = useT()

  // State for current view
  const [currentView, setCurrentView] = useState<
    'list' | 'create' | 'edit' | 'view' | 'stats' | 'import' | 'export' | 'search'
  >('list')

  const [selectedDeliveryNote, setSelectedDeliveryNote] = useState<DeliveryNoteType | null>(null)

  // Quick actions data
  const quickActions = [
    {
      icon: 'tabler-plus',
      title: t('deliveryNote.quickActions.create.title'),
      description: t('deliveryNote.quickActions.create.description'),
      color: 'primary' as const,
      action: () => setCurrentView('create')
    },
    {
      icon: 'tabler-truck',
      title: t('deliveryNote.quickActions.urgent.title'),
      description: t('deliveryNote.quickActions.urgent.description'),
      color: 'error' as const,
      action: () => setCurrentView('create')
    },
    {
      icon: 'tabler-file-import',
      title: t('deliveryNote.quickActions.import.title'),
      description: t('deliveryNote.quickActions.import.description'),
      color: 'info' as const,
      action: () => setCurrentView('import')
    },
    {
      icon: 'tabler-search',
      title: t('deliveryNote.quickActions.search.title'),
      description: t('deliveryNote.quickActions.search.description'),
      color: 'secondary' as const,
      action: () => setCurrentView('search')
    }
  ]

  // Navigation handlers
  const handleViewDeliveryNote = (deliveryNote: DeliveryNoteType) => {
    setSelectedDeliveryNote(deliveryNote)
    setCurrentView('view')
  }

  const handleEditDeliveryNote = (deliveryNote: DeliveryNoteType) => {
    setSelectedDeliveryNote(deliveryNote)
    setCurrentView('edit')
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedDeliveryNote(null)
  }

  const renderBreadcrumb = () => {
    const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
      list: [{ label: t('deliveryNote.breadcrumb.home'), active: true }],
      create: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('deliveryNote.breadcrumb.create'), active: true }
      ],
      edit: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('deliveryNote.breadcrumb.edit'), active: true }
      ],
      view: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: selectedDeliveryNote?.numeroBonSortie || t('common.actions.view'), active: true }
      ],
      stats: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('deliveryNote.breadcrumb.stats'), active: true }
      ],
      import: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('deliveryNote.breadcrumb.import'), active: true }
      ],
      export: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('deliveryNote.breadcrumb.export'), active: true }
      ],
      search: [
        { label: t('deliveryNote.breadcrumb.home'), action: () => setCurrentView('list') },
        { label: t('deliveryNote.breadcrumb.search'), active: true }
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
        return <DeliveryNoteForm onSave={handleBackToList} onCancel={handleBackToList} />

      case 'edit':
        return (
          <DeliveryNoteForm deliveryNote={selectedDeliveryNote} onSave={handleBackToList} onCancel={handleBackToList} />
        )

      case 'view':
        return selectedDeliveryNote ? (
          <DeliveryNoteView
            deliveryNote={selectedDeliveryNote}
            onBack={handleBackToList}
            onEdit={handleEditDeliveryNote}
          />
        ) : null

      case 'stats':
        return <DeliveryNoteStats onBack={handleBackToList} />

      default:
        return (
          <>
            {/* Dashboard Overview */}
            <Grid container spacing={6} className='mbe-6'>
              <Grid size={{ xs: 12 }}>
                <Card>
                  <CardHeader
                    title={t('deliveryNote.dashboard.title')}
                    subheader={t('deliveryNote.dashboard.subtitle')}
                    action={
                      <Button
                        variant='outlined'
                        startIcon={<i className='tabler-chart-bar' />}
                        onClick={() => setCurrentView('stats')}
                      >
                        {t('deliveryNote.dashboard.viewStats')}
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

            {/* Delivery Notes List */}
            <DeliveryNotesList
              onEditDeliveryNote={handleEditDeliveryNote}
              onViewDeliveryNote={handleViewDeliveryNote}
            />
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

export default DeliveryNotesMainPage
