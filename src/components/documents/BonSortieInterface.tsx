// components/documents/BonSortieInterface.tsx
'use client'

import UnifiedDocumentInterface from './UnifiedDocumentInterface'
import type { DocumentData, Client } from './UnifiedDocumentInterface'

interface BonSortieInterfaceProps {
  initialData?: DocumentData | null
  isEditing?: boolean
  onSave: (data: DocumentData) => void
  onCancel: () => void
  clients: Client[]
  depots: string[]
  t: (key: string) => string
}

const BonSortieInterface = (props: BonSortieInterfaceProps) => {
  return <UnifiedDocumentInterface {...props} documentType='bon_sortie' />
}

export default BonSortieInterface
