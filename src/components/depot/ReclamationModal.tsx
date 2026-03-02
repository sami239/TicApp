// components/depot/ReclamationModal.tsx - Vuexy Template Compatible
'use client'

import { useState, useEffect } from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Grid,
  TextField,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Typography,
  Card,
  CardContent,
  useTheme
} from '@mui/material'

export interface ReclamationType {
  id: string
  categorie: string
  observation: string
}

interface ReclamationModalProps {
  open: boolean
  onClose: () => void
  selectedReclamations: ReclamationType[]
  onSelectionChange: (reclamations: ReclamationType[]) => void
  availableReclamations?: ReclamationType[]
  t: (key: string) => string
}

const defaultReclamations: ReclamationType[] = [
  { id: '1', categorie: 'Technique', observation: 'Problème moteur' },
  { id: '2', categorie: 'Service', observation: 'Retard livraison' },
  { id: '3', categorie: 'Qualité', observation: 'Produit défectueux' },
  { id: '4', categorie: 'Commercial', observation: 'Erreur de facturation' },
  { id: '5', categorie: 'Logistique', observation: 'Problème de transport' }
]

const ReclamationModal = ({
  open,
  onClose,
  selectedReclamations,
  onSelectionChange,
  availableReclamations = defaultReclamations
}: ReclamationModalProps) => {
  const theme = useTheme()
  const [localSelected, setLocalSelected] = useState<ReclamationType[]>(selectedReclamations)
  const [newReclamation, setNewReclamation] = useState({ categorie: '', observation: '' })
  const [showAddForm, setShowAddForm] = useState(false)
  const [reclamationsList, setReclamationsList] = useState<ReclamationType[]>(availableReclamations)

  useEffect(() => {
    setLocalSelected(selectedReclamations)
  }, [selectedReclamations])

  useEffect(() => {
    setReclamationsList(availableReclamations)
  }, [availableReclamations])

  const handleToggleReclamation = (reclamation: ReclamationType) => {
    const isSelected = localSelected.some(r => r.id === reclamation.id)

    if (isSelected) {
      setLocalSelected(prev => prev.filter(r => r.id !== reclamation.id))
    } else {
      setLocalSelected(prev => [...prev, reclamation])
    }
  }

  const handleSelectAll = () => {
    if (localSelected.length === reclamationsList.length) {
      setLocalSelected([])
    } else {
      setLocalSelected([...reclamationsList])
    }
  }

  const handleAddNew = () => {
    if (newReclamation.categorie.trim() && newReclamation.observation.trim()) {
      const newRec: ReclamationType = {
        id: Date.now().toString(),
        categorie: newReclamation.categorie,
        observation: newReclamation.observation
      }

      setReclamationsList(prev => [...prev, newRec])
      setLocalSelected(prev => [...prev, newRec])
      setNewReclamation({ categorie: '', observation: '' })
      setShowAddForm(false)
    }
  }

  const handleSave = () => {
    onSelectionChange(localSelected)
    onClose()
  }

  const handleCancel = () => {
    setLocalSelected(selectedReclamations)
    setShowAddForm(false)
    setNewReclamation({ categorie: '', observation: '' })
    onClose()
  }

  const resetAddForm = () => {
    setShowAddForm(false)
    setNewReclamation({ categorie: '', observation: '' })
  }

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      maxWidth='md'
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 1,
          '& .MuiDialogContent-root': {
            paddingTop: `${theme.spacing(2)} !important`
          }
        }
      }}
    >
      {/* Vuexy Standard Dialog Title */}
      <DialogTitle sx={{ p: 6, pb: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant='h4' component='h2'>
            Gérer les Réclamations
          </Typography>
          <IconButton
            onClick={handleCancel}
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' }
            }}
          >
            <i className='tabler-x' />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 6, pt: 4 }}>
        {/* Action buttons - Vuexy style */}
        <Box sx={{ display: 'flex', gap: 2, mb: 4, alignItems: 'center' }}>
          <Button
            variant='contained'
            startIcon={<i className='tabler-plus' />}
            onClick={() => setShowAddForm(true)}
            sx={{ textTransform: 'none' }}
          >
            Ajouter une réclamation
          </Button>
          <Button variant='outlined' onClick={handleSelectAll} sx={{ textTransform: 'none' }}>
            {localSelected.length === reclamationsList.length ? 'Tout désélectionner' : 'Tout sélectionner'}
          </Button>
          <Typography variant='body2' color='text.secondary' sx={{ ml: 'auto' }}>
            {localSelected.length} sélectionnée(s)
          </Typography>
        </Box>

        {/* Add Form - Vuexy Card Style */}
        {showAddForm && (
          <Card
            sx={{
              mb: 4,
              boxShadow: 1,
              '&:hover': { boxShadow: 2 }
            }}
          >
            <CardContent>
              <Typography variant='h6' sx={{ mb: 4 }}>
                Ajouter une nouvelle réclamation
              </Typography>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Catégorie'
                    placeholder='Ex: Technique, Service...'
                    value={newReclamation.categorie}
                    onChange={e => setNewReclamation({ ...newReclamation, categorie: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Observation'
                    placeholder='Description de la réclamation'
                    value={newReclamation.observation}
                    onChange={e => setNewReclamation({ ...newReclamation, observation: e.target.value })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                    <Button variant='outlined' onClick={resetAddForm} sx={{ textTransform: 'none' }}>
                      Annuler
                    </Button>
                    <Button
                      variant='contained'
                      onClick={handleAddNew}
                      disabled={!newReclamation.categorie.trim() || !newReclamation.observation.trim()}
                      sx={{ textTransform: 'none' }}
                    >
                      Ajouter
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Table - Vuexy Style */}
        <Card sx={{ boxShadow: 1 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 48 }}>
                    <Checkbox
                      checked={localSelected.length === reclamationsList.length && reclamationsList.length > 0}
                      indeterminate={localSelected.length > 0 && localSelected.length < reclamationsList.length}
                      onChange={handleSelectAll}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Checkbox size='small' disabled sx={{ p: 0, color: 'text.secondary' }} />
                      <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                        Catégorie
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Checkbox size='small' disabled sx={{ p: 0, color: 'text.secondary' }} />
                      <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                        Observation
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {reclamationsList.map(reclamation => {
                  const isSelected = localSelected.some(r => r.id === reclamation.id)

                  return (
                    <TableRow
                      key={reclamation.id}
                      selected={isSelected}
                      hover
                      onClick={() => handleToggleReclamation(reclamation)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <TableCell>
                        <Checkbox checked={isSelected} onChange={() => handleToggleReclamation(reclamation)} />
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2' color='text.primary'>
                          {reclamation.categorie}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2' color='text.primary'>
                          {reclamation.observation}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </DialogContent>

      {/* Vuexy Standard Dialog Actions */}
      <DialogActions sx={{ p: 6, pt: 4 }}>
        <Button onClick={handleCancel} variant='outlined' sx={{ textTransform: 'none' }}>
          Annuler
        </Button>
        <Button onClick={handleSave} variant='contained' sx={{ textTransform: 'none' }}>
          Confirmer ({localSelected.length})
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ReclamationModal
