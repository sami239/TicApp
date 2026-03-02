// components/documents/TransfertInterface.tsx
'use client'

import UnifiedDocumentInterface from './UnifiedDocumentInterface'
import type { DocumentData, Client } from './UnifiedDocumentInterface'

interface TransfertInterfaceProps {
  initialData?: DocumentData | null
  isEditing?: boolean
  onSave: (data: DocumentData) => void
  onCancel: () => void
  clients: Client[]
  depots: string[]
  t: (key: string) => string
}

const TransfertInterface = (props: TransfertInterfaceProps) => {
  return <UnifiedDocumentInterface {...props} documentType='transfert' />
}

export default TransfertInterface
