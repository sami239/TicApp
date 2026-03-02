// components/documents/index.ts
// Centralized exports for document management components

export { default as UnifiedDocumentInterface } from './UnifiedDocumentInterface'
export { default as FactureInterface } from './FactureInterface'
export { default as BonSortieInterface } from './BonSortieInterface'
export { default as TransfertInterface } from './TransfertInterface'

// Export types
export type { DocumentType, DocumentData, DocumentItem, Client } from './UnifiedDocumentInterface'

// Export configuration helper
export { getDocumentConfig } from './UnifiedDocumentInterface'
