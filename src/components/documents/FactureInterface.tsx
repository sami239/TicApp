// components/documents/FactureInterface.tsx
'use client'

import UnifiedDocumentInterface from './UnifiedDocumentInterface'
import type { DocumentData, Client } from './UnifiedDocumentInterface'

interface FactureInterfaceProps {
  initialData?: DocumentData | null
  isEditing?: boolean
  onSave: (data: DocumentData) => void
  onCancel: () => void
  clients: Client[]
  depots: string[]
  t: (key: string) => string
}

const FactureInterface = (props: FactureInterfaceProps) => {
  return (
    <UnifiedDocumentInterface
      {...props}
      documentType="facture"
    />
  )
}

export default FactureInterface
