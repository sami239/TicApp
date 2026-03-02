import React from 'react'

import { Card, CardHeader, CardContent, Typography, Grid, Button, Box } from '@mui/material'

import type { SessionType, DocumentType } from '../../types/transaction.types'

interface DocumentTypeCardsProps {
  session: SessionType
  totals: {
    sortie: number
    retour: number
    vente: number
    inventaire: number
    ecart: number
    total: number
  }
  onOpenDocumentList: (type: DocumentType) => void
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    minimumFractionDigits: 3
  }).format(amount)
}

const formatNumber = (num: number) => {
  return num.toFixed(2)
}

const getDocumentConfig = (type: DocumentType) => {
  const configs = {
    bon_sortie: {
      title: 'Bon de Sortie',
      icon: 'tabler-truck-delivery',
      color: 'success',
      borderColor: 'success.main',
      bgColor: 'success.50'
    },
    bon_retour: {
      title: 'Bon de Retour',
      icon: 'tabler-truck-return',
      color: 'warning',
      borderColor: 'warning.main',
      bgColor: 'warning.50'
    },
    vente: {
      title: 'Vente',
      icon: 'tabler-shopping-cart',
      color: 'primary',
      borderColor: 'primary.main',
      bgColor: 'primary.50'
    },
    inventaire: {
      title: 'Inventaire',
      icon: 'tabler-clipboard-list',
      color: 'info',
      borderColor: 'info.main',
      bgColor: 'info.50'
    }
  }

  return configs[type]
}

export const DocumentTypeCards: React.FC<DocumentTypeCardsProps> = ({ session, totals, onOpenDocumentList }) => {
  const documentTypes: DocumentType[] = ['bon_sortie', 'bon_retour', 'vente', 'inventaire']

  const getDocumentData = (type: DocumentType) => {
    switch (type) {
      case 'bon_sortie':
        return { total: session.totalBS, quantity: totals.sortie }
      case 'bon_retour':
        return { total: session.totalBR, quantity: totals.retour }
      case 'vente':
        return { total: session.totalVente, quantity: totals.vente }
      case 'inventaire':
        return { total: session.totalInventaire, quantity: totals.inventaire }
      default:
        return { total: 0, quantity: 0 }
    }
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardHeader title='Documents et Actions' subheader='Cliquez sur une carte pour créer un document' />
      <CardContent>
        <Grid container spacing={3}>
          {documentTypes.map(type => {
            const config = getDocumentConfig(type)
            const data = getDocumentData(type)

            return (
              <Grid item xs={12} sm={6} md={3} key={type}>
                <Card
                  sx={{
                    cursor: 'pointer',
                    borderLeft: '4px solid',
                    borderLeftColor: config.borderColor,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      boxShadow: 3,
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.2s ease-in-out'
                  }}
                  onClick={() => onOpenDocumentList(type)}
                >
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          p: 1.5,
                          mr: 2,
                          borderRadius: '50%',
                          bgcolor: config.bgColor,
                          color: `${config.color}.600`
                        }}
                      >
                        <i className={`${config.icon} text-xl`} />
                      </Box>
                      <Typography variant='h6'>{config.title}</Typography>
                    </Box>
                    <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
                      Total: {formatCurrency(data.total)}
                    </Typography>
                    <Typography variant='caption' color={`${config.color}.main`} sx={{ mb: 2 }}>
                      Quantité: {formatNumber(data.quantity)}
                    </Typography>
                    <Button
                      variant='contained'
                      color={config.color as any}
                      size='small'
                      fullWidth
                      startIcon={<i className='tabler-eye' />}
                      onClick={e => {
                        e.stopPropagation()
                        onOpenDocumentList(type)
                      }}
                    >
                      Voir {config.title.split(' ')[0]}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      </CardContent>
    </Card>
  )
}
