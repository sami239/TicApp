'use client'

import { Button, Typography } from '@mui/material'

interface DocumentEmptyStateProps {
  documentType: {
    type: string
    title: string
    color: string
    icon: string
  }
  onCreateNew: () => void
}

export const DocumentEmptyState = ({ documentType, onCreateNew }: DocumentEmptyStateProps) => {
  return (
    <div className='flex flex-col items-center'>
      <Typography variant='h6' color='text.secondary' className='mb-2'>
        Aucun document trouvé
      </Typography>
      <Typography variant='body2' color='text.secondary' className='mb-4'>
        Créez votre premier document pour commencer
      </Typography>
      <Button
        variant='contained'
        color={documentType.color as any}
        onClick={onCreateNew}
        startIcon={<i className={documentType.icon} />}
      >
        Créer {documentType.title}
      </Button>
    </div>
  )
}
