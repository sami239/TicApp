
'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

import {
  Grid,
  TextField,
  Button,
  IconButton,
  Box,
  Typography,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  FormControlLabel,
  Switch
} from '@mui/material'
import { Trash2, Plus, Edit, Search } from 'lucide-react'

import PaginatedTable from '@/components/PaginatedTable' 

type CategoryBtnType = {
  _id: string
  nom: string
  externalId: number
  avec_observation: boolean
  idDepot: string
  source: 'API' | 'LOCAL'
  createdAt: string
  updatedAt: string
}

const ListeCategoryBtnPage = () => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<CategoryBtnType[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [idDepot, setIdDepot] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [selectedCategoryBtn, setSelectedCategoryBtn] = useState<CategoryBtnType | null>(null)
  const [formData, setFormData] = useState({ nom: '', externalId: '' as string, avec_observation: false })
  const [, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const API_ENDPOINT = 'http://localhost:5000/api/config/categories'

  const showToast = (message: string, severity: 'success' | 'error' | 'warning' | 'info') =>
    setSnackbar({ open: true, message, severity })

  useEffect(() => {
    setMounted(true)
    const activeBtq = localStorage.getItem('selected_idBtq')

    if (activeBtq) setIdDepot(activeBtq.trim())
    else setLoading(false)
  }, [])

  const fetchData = useCallback(async () => {
    if (!idDepot) return
    setLoading(true)

    try {
      const res = await fetch(`${API_ENDPOINT}/${idDepot}`)
      const result = await res.json()

      setData(Array.isArray(result) ? result : [])
    } catch (e) {
      showToast('Erreur chargement.', 'error')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [idDepot])

  useEffect(() => {
    if (idDepot) fetchData()
  }, [idDepot, fetchData])

  const filteredData = data.filter(d => d.nom?.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleCreate = () => {
    setSelectedCategoryBtn(null)
    setIsEditing(false)
    setFormData({ nom: '', externalId: '', avec_observation: false })
    setOpenDialog(true)
  }

  const handleEdit = (btn: CategoryBtnType) => {
    setSelectedCategoryBtn(btn)
    setIsEditing(true)
    setFormData({ nom: btn.nom, externalId: String(btn.externalId || ''), avec_observation: btn.avec_observation })
    setOpenDialog(true)
  }

  const handleSave = async () => {
    if (!idDepot) return showToast('ID Dépôt manquant.', 'error')
    if (!formData.nom) return showToast('Le nom est requis.', 'warning')
    const payload = { ...formData, externalId: Number(formData.externalId) || undefined, idDepot: idDepot }
    const method = isEditing ? 'PUT' : 'POST'
    const url = isEditing ? `${API_ENDPOINT}/${selectedCategoryBtn?._id}` : API_ENDPOINT

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        showToast(`Bouton ${isEditing ? 'mis à jour' : 'créé'} avec succès.`, 'success')
        setOpenDialog(false)
        fetchData()
      } else {
        const errorData = await res.json()

        showToast(errorData.message || 'Erreur lors de la sauvegarde.', 'error')
      }
    } catch (e) {
      showToast('Erreur de connexion serveur.', 'error')
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`${API_ENDPOINT}/${id}`, { method: 'DELETE' })

      if (res.ok) {
        showToast('Bouton supprimé.', 'warning')
        fetchData()
      } else {
        showToast('Erreur lors de la suppression.', 'error')
      }
    } catch (e) {
      showToast('Erreur de connexion serveur.', 'error')
    }
  }

  // DÉFINITION DES COLONNES POUR PaginatedTable
  const categoryColumns = useMemo(
    () => [
      {
        header: 'Nom',
        render: (row: CategoryBtnType) => (
          <Typography variant='body2' sx={{ fontWeight: 600 }}>
            {row.nom}
          </Typography>
        )
      },
      {
        header: 'Obs.',
        align: 'center' as const,
        render: (row: CategoryBtnType) =>
          row.avec_observation ? (
            <Chip label='OUI' color='warning' size='small' variant='outlined' />
          ) : (
            <Chip label='NON' size='small' variant='outlined' />
          )
      },

      {
        header: 'Source',
        align: 'center' as const,
        render: (row: CategoryBtnType) => (
          <Chip label={row.source} color={row.source === 'LOCAL' ? 'success' : 'info'} size='small' variant='tonal' />
        )
      },
      {
        header: 'Actions',
        align: 'center' as const,
        render: (row: CategoryBtnType) => (
          <>
            <IconButton size='small' color='primary' onClick={() => handleEdit(row)} disabled={row.source === 'API'}>
              <Edit size={18} />
            </IconButton>
            <IconButton
              size='small'
              color='error'
              onClick={() => handleDelete(row._id)}
              disabled={row.source === 'API'}
            >
              <Trash2 size={18} />
            </IconButton>
          </>
        )
      }
    ],
    [handleEdit, handleDelete]
  )

  if (!mounted) return null

  return (
    <Box className='flex flex-col gap-6'>
      {/* HEADER SECTION */}
      <Box className='flex justify-between items-center flex-wrap gap-4'>
        <Box>
          <Typography variant='h4'>Boutons de Catégories Caisse</Typography>
          <Typography variant='body2' color='text.secondary'>
            Gère les boutons pour le dépôt: <strong>{idDepot}</strong>
          </Typography>
        </Box>
        <Box className='flex gap-4'>
          <TextField
            size='small'
            placeholder='Chercher bouton...'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <Search size={18} />
                </InputAdornment>
              )
            }}
          />
          <Button variant='contained' startIcon={<Plus size={18} />} onClick={handleCreate} disabled={!idDepot}>
            Ajouter Bouton
          </Button>
        </Box>
      </Box>

      {/* TABLEAU RÉUTILISABLE */}
      <PaginatedTable
        data={filteredData}
        columns={categoryColumns}
        loading={loading}
        emptyMessage='Aucun bouton trouvé.'
      />

      {/* CREATE/EDIT DIALOG */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth='sm' fullWidth>
        <DialogTitle>{isEditing ? `Modifier ${selectedCategoryBtn?.nom}` : 'Ajouter Nouveau Bouton'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Nom du Bouton'
                value={formData.nom}
                onChange={e => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                required
                disabled={isEditing && selectedCategoryBtn?.source === 'API'}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.avec_observation}
                    onChange={e => setFormData(prev => ({ ...prev, avec_observation: e.target.checked }))}
                    disabled={isEditing && selectedCategoryBtn?.source === 'API'}
                  />
                }
                label='Nécessite une observation ?'
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} variant='outlined'>
            Annuler
          </Button>
          <Button
            onClick={handleSave}
            variant='contained'
            disabled={!formData.nom || (isEditing && selectedCategoryBtn?.source === 'API')}
          >
            {isEditing ? 'Sauvegarder' : 'Créer'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default ListeCategoryBtnPage
