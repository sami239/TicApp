'use client'

import { IconButton } from '@mui/material'

interface DocumentActionsProps {
  doc: any
  onEdit: (doc: any) => void
  onDelete: (docId: string) => void
}

export const DocumentActions = ({ doc, onEdit, onDelete }: DocumentActionsProps) => {
  return (
    <div className='flex space-x-1'>
      <IconButton size='small' onClick={() => onEdit(doc)} title='Modifier'>
        <i className='tabler-edit' />
      </IconButton>
      <IconButton
        size='small'
        color='error'
        onClick={() => {
          if (window.confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) {
            onDelete(doc.id)
          }
        }}
        title='Supprimer'
      >
        <i className='tabler-trash' />
      </IconButton>
    </div>
  )
}
