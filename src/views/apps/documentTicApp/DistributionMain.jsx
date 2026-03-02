'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Box from '@mui/material/Box'

// Component Imports
import DeliveryNotesList from './listeBonSortie'
import DeliveryNoteForm from './FormBonSortie'
import DeliveryNoteView from './FicheBonSortie'

const DistributionMain = () => {
  // --- ÉTATS ---
  const [currentView, setCurrentView] = useState('list')
  const [selectedId, setSelectedId] = useState(null)

  // --- HANDLERS ---
  const handleCreate = () => {
    setSelectedId(null)
    setCurrentView('create')
  }

  const handleEdit = id => {
    setSelectedId(id)
    setCurrentView('edit')
  }

  const handleView = id => {
    setSelectedId(id)
    setCurrentView('view')
  }

  const handleBackToList = () => {
    setSelectedId(null)
    setCurrentView('list')
  }

  return (
    <Box>
      {currentView === 'list' && <DeliveryNotesList onEdit={handleEdit} onView={handleView} onCreate={handleCreate} />}

      {(currentView === 'create' || currentView === 'edit') && (
        <DeliveryNoteForm id={selectedId} onSave={handleBackToList} onCancel={handleBackToList} />
      )}

      {currentView === 'view' && <DeliveryNoteView id={selectedId} onBack={handleBackToList} onEdit={handleEdit} />}
    </Box>
  )
}

export default DistributionMain
