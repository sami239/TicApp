// components/depot/ReclamationSelector.tsx - Vuexy Template Compatible
'use client'

import { useState } from 'react'

import { Button, Box, Typography, Chip, Card, CardContent, CardHeader, Grid } from '@mui/material'

import type { ReclamationType } from './ReclamationModal'
import ReclamationModal from './ReclamationModal'

interface ReclamationSelectorProps {
  selectedReclamations: ReclamationType[]
  onSelectionChange: (reclamations: ReclamationType[]) => void
  availableReclamations?: ReclamationType[]
  t: (key: string) => string
}

const ReclamationSelector = ({
  selectedReclamations,
  onSelectionChange,
  availableReclamations,
  t
}: ReclamationSelectorProps) => {
  const [modalOpen, setModalOpen] = useState(false)

  const handleRemoveReclamation = (reclamationId: string) => {
    onSelectionChange(selectedReclamations.filter(r => r.id !== reclamationId))
  }

  return (
    <Box>
      {/* Vuexy Standard Card */}
      <Card sx={{ boxShadow: 1, '&:hover': { boxShadow: 2 } }}>
        <CardHeader
          title={
            <Typography variant='h6' component='h3'>
              Gestion des Réclamations
            </Typography>
          }
          subheader={
            <Typography variant='body2' color='text.secondary'>
              Sélectionnez et gérez les réclamations pour ce dépôt
            </Typography>
          }
          action={
            <Button
              variant='contained'
              startIcon={<i className='tabler-settings' />}
              onClick={() => setModalOpen(true)}
              sx={{ textTransform: 'none' }}
            >
              Gérer les réclamations
            </Button>
          }
        />

        <CardContent>
          {/* Status */}
          <Box sx={{ mb: 4 }}>
            <Typography variant='body2' color='text.secondary' sx={{ mb: 2 }}>
              Statut: {selectedReclamations.length} réclamation(s) sélectionnée(s)
            </Typography>
          </Box>

          {/* Selected Reclamations */}
          {selectedReclamations.length > 0 ? (
            <Grid container spacing={2}>
              {selectedReclamations.map(reclamation => (
                <Grid item key={reclamation.id}>
                  <Chip
                    label={`${reclamation.categorie} - ${reclamation.observation}`}
                    onDelete={() => handleRemoveReclamation(reclamation.id)}
                    color='primary'
                    variant='outlined'
                    sx={{
                      maxWidth: 300,
                      '& .MuiChip-label': {
                        textOverflow: 'ellipsis',
                        overflow: 'hidden'
                      }
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box
              sx={{
                textAlign: 'center',
                py: 6,
                color: 'text.secondary'
              }}
            >
              <i className='tabler-clipboard-off' style={{ fontSize: '48px', opacity: 0.5 }} />
              <Typography variant='body2' sx={{ mt: 2 }}>
                Aucune réclamation sélectionnée
              </Typography>
              <Typography variant='caption'>Cliquez sur &quot;Gérer les reclamations&quot; pour commencer</Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Modal */}
      <ReclamationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedReclamations={selectedReclamations}
        onSelectionChange={onSelectionChange}
        availableReclamations={availableReclamations}
        t={t}
      />
    </Box>
  )
}

export default ReclamationSelector
