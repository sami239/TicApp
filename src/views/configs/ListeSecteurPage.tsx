// src/views/configs/ListeSecteurPage.tsx
'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

import {
  Grid,
  TextField,
  Button,
  IconButton,
  Box,
  Typography,
  Snackbar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment
} from '@mui/material'
import { Trash2, Plus, Edit, Search } from 'lucide-react'

import PaginatedTable from '@/components/PaginatedTable' // <-- IMPORT DU NOUVEAU COMPOSANT

type SecteurType = {
  _id: string
  secteur: string
  region: string
  delegation: string
  idDepot: string
  source: 'API' | 'LOCAL'
  createdAt: string
  updatedAt: string
}

const ListeSecteurPage = () => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<SecteurType[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [idDepot, setIdDepot] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [selectedSecteur, setSelectedSecteur] = useState<SecteurType | null>(null)
  const [formData, setFormData] = useState({ secteur: '', region: '', delegation: '' })
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const API_ENDPOINT = 'http://localhost:5000/api/config/secteurs'

  // ... (showToast, handleCreate, handleEdit, handleSave, handleDelete - LOGIQUE INCHANGÉE) ...
  const showToast = (message: string, severity: 'success' | 'error' | 'warning' | 'info') =>
    setSnackbar({ open: true, message, severity })

  // ... (Initialisation et Fetch Data inchangées) ...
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
    } finally {
      setLoading(false)
    }
  }, [idDepot])

  useEffect(() => {
    if (idDepot) fetchData()
  }, [idDepot, fetchData])

  // Filtrage local
  const filteredData = data.filter(
    d =>
      d.secteur?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.region?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCreate = () => {
    setSelectedSecteur(null)
    setIsEditing(false)
    setFormData({ secteur: '', region: '', delegation: '' })
    setOpenDialog(true)
  }

  const handleEdit = (secteur: SecteurType) => {
    setSelectedSecteur(secteur)
    setIsEditing(true)
    setFormData({ secteur: secteur.secteur, region: secteur.region || '', delegation: secteur.delegation || '' })
    setOpenDialog(true)
  }

  const handleSave = async () => {
    if (!idDepot) return showToast('ID Dépôt manquant.', 'error')
    if (!formData.secteur) return showToast('Le secteur est requis.', 'warning')
    const payload = { ...formData, idDepot: idDepot }
    const method = isEditing ? 'PUT' : 'POST'
    const url = isEditing ? `${API_ENDPOINT}/${selectedSecteur?._id}` : API_ENDPOINT

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        showToast(`Secteur ${isEditing ? 'mis à jour' : 'créé'} avec succès.`, 'success')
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
        showToast('Secteur supprimé.', 'warning')
        fetchData()
      } else {
        showToast('Erreur lors de la suppression.', 'error')
      }
    } catch (e) {
      showToast('Erreur de connexion serveur.', 'error')
    }
  }

  // --- FIN CRUD HANDLERS ---

  // DÉFINITION DES COLONNES POUR LE COMPOSANT RÉUTILISABLE
  const sectorColumns = useMemo(
    () => [
      {
        header: 'Secteur / Délégation',
        render: (row: SecteurType) => (
          <>
            <Typography variant='body2' sx={{ fontWeight: 600 }}>
              {row.secteur}
            </Typography>
            <Typography variant='caption'>{row.delegation || '-'}</Typography>
          </>
        )
      },
      { header: 'Région', render: (row: SecteurType) => <Typography>{row.region}</Typography> },
      {
        header: 'Source',
        align: 'center' as const,
        render: (row: SecteurType) => (
          <Chip label={row.source} color={row.source === 'LOCAL' ? 'success' : 'info'} size='small' variant='tonal' />
        )
      },
      {
        header: 'Actions',
        align: 'center' as const,
        render: (row: SecteurType) => (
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
  ) // Dépendances pour useMemo

  if (!mounted) return null

  return (
    <Box className='flex flex-col gap-6'>
      {/* HEADER SECTION */}
      <Box className='flex justify-between items-center flex-wrap gap-4'>
        <Box>
          <Typography variant='h4'>Liste des Secteurs & Villes</Typography>
          <Typography variant='body2' color='text.secondary'>
            Gère les zones de distribution pour le dépôt: <strong>{idDepot}</strong>
          </Typography>
        </Box>
        <Box className='flex gap-4'>
          <TextField
            size='small'
            placeholder='Chercher secteur ou région...'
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
          <Button variant='contained' startIcon={<Plus size={18} />} onClick={handleCreate}>
            Ajouter Secteur
          </Button>
        </Box>
      </Box>

      {/* TABLEAU RÉUTILISABLE */}
      <PaginatedTable
        data={filteredData}
        columns={sectorColumns}
        loading={loading}
        emptyMessage='Aucun secteur trouvé.'
      />

      {/* CREATE/EDIT DIALOG (Logique inchangée) */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth='sm' fullWidth>
        <DialogTitle>{isEditing ? `Modifier ${selectedSecteur?.secteur}` : 'Ajouter Nouveau Secteur'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Secteur / Ville'
                value={formData.secteur}
                onChange={e => setFormData(prev => ({ ...prev, secteur: e.target.value }))}
                required
                disabled={isEditing && selectedSecteur?.source === 'API'}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Région'
                value={formData.region}
                onChange={e => setFormData(prev => ({ ...prev, region: e.target.value }))}
                required
                disabled={isEditing && selectedSecteur?.source === 'API'}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Délégation (Optionnel)'
                value={formData.delegation}
                onChange={e => setFormData(prev => ({ ...prev, delegation: e.target.value }))}
                disabled={isEditing && selectedSecteur?.source === 'API'}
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
            disabled={!formData.secteur || (isEditing && selectedSecteur?.source === 'API')}
          >
            {isEditing ? 'Sauvegarder' : 'Créer'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      ></Snackbar>
    </Box>
  )
}

export default ListeSecteurPage
