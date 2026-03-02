'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'

import {
  Grid,
  TextField,
  Button,
  IconButton,
  Box,
  Typography,
  Alert,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment
} from '@mui/material'
import { Trash2, Plus, Edit, Search } from 'lucide-react'

import PaginatedTable from '@/components/PaginatedTable'

type PresentoirType = {
  _id: string
  nom: string
  externalId: number
  idDepot: string
  source: 'API' | 'LOCAL'
  createdAt: string
  updatedAt: string
}

const ListePresentoirPage = () => {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<PresentoirType[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [idDepot, setIdDepot] = useState<string | null>(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [selectedPresentoir, setSelectedPresentoir] = useState<PresentoirType | null>(null)
  const [formData, setFormData] = useState({ nom: '', externalId: '' as string })
  const [, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const API_ENDPOINT = 'http://localhost:5000/api/config/presentoirs'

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
      showToast('Erreur chargement. Vérifiez le backend.', 'error')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [idDepot])

  useEffect(() => {
    if (idDepot) fetchData()
  }, [idDepot, fetchData])

  // Filtrage local
  const filteredData = data.filter(d => d.nom?.toLowerCase().includes(searchTerm.toLowerCase()))

  // --- CRUD HANDLERS (Logique inchangée) ---
  const handleCreate = () => {
    setSelectedPresentoir(null)
    setIsEditing(false)
    setFormData({ nom: '', externalId: '' })
    setOpenDialog(true)
  }

  const handleEdit = (presentoir: PresentoirType) => {
    setSelectedPresentoir(presentoir)
    setIsEditing(true)
    setFormData({ nom: presentoir.nom, externalId: String(presentoir.externalId || '') })
    setOpenDialog(true)
  }

  const handleSave = async () => {
    if (!idDepot) return showToast('ID Dépôt manquant.', 'error')
    if (!formData.nom) return showToast('Le nom est requis.', 'warning')
    const payload = { ...formData, externalId: Number(formData.externalId) || undefined, idDepot: idDepot }
    const method = isEditing ? 'PUT' : 'POST'
    const url = isEditing ? `${API_ENDPOINT}/${selectedPresentoir?._id}` : API_ENDPOINT

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        showToast(`Présentoir ${isEditing ? 'mis à jour' : 'créé'} avec succès.`, 'success')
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
        showToast('Présentoir supprimé.', 'warning')
        fetchData()
      } else {
        showToast('Erreur lors de la suppression.', 'error')
      }
    } catch (e) {
      showToast('Erreur de connexion serveur.', 'error')
    }
  }

  // --- DÉFINITION DES COLONNES POUR LE TABLEAU PAGINÉ ---
  const presentoirColumns = useMemo(
    () => [
      {
        header: 'Nom',
        render: (row: PresentoirType) => (
          <Typography variant='body2' sx={{ fontWeight: 600 }}>
            {row.nom}
          </Typography>
        )
      },

      {
        header: 'Source',
        align: 'center' as const,
        render: (row: PresentoirType) => (
          <Chip label={row.source} color={row.source === 'LOCAL' ? 'success' : 'info'} size='small' variant='tonal' />
        )
      },
      {
        header: 'Actions',
        align: 'center' as const,
        render: (row: PresentoirType) => (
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
      {/* HEADER SECTION (Inchangé) */}
      <Box className='flex justify-between items-center flex-wrap gap-4'>
        <Box>
          <Typography variant='h4'>Liste des Présentoirs</Typography>
          <Typography variant='body2' color='text.secondary'>
            Gère les meubles d&apos;exposition pour le dépôt: <strong>{idDepot}</strong>
          </Typography>
        </Box>
        <Box className='flex gap-4'>
          <TextField
            size='small'
            placeholder='Chercher présentoir...'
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
            Ajouter Présentoir
          </Button>
        </Box>
      </Box>

      {/* --- TABLEAU PAGINÉ --- */}
      <PaginatedTable
        data={filteredData}
        columns={presentoirColumns}
        loading={loading}
        emptyMessage='Aucun présentoir trouvé.'
      />

      {/* CREATE/EDIT DIALOG (Inchangé) */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth='sm' fullWidth>
        <DialogTitle>{isEditing ? `Modifier ${selectedPresentoir?.nom}` : 'Ajouter Nouveau Présentoir'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Nom du Présentoir'
                value={formData.nom}
                onChange={e => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                required
                disabled={isEditing && selectedPresentoir?.source === 'API'}
              />
            </Grid>

            {isEditing && selectedPresentoir?.source === 'API' && (
              <Grid item xs={12}>
                <Alert severity='info'>Les données synchronisées par l&apos;API ne peuvent pas être modifiées.</Alert>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} variant='outlined'>
            Annuler
          </Button>
          <Button
            onClick={handleSave}
            variant='contained'
            disabled={!formData.nom || (isEditing && selectedPresentoir?.source === 'API')}
          >
            {isEditing ? 'Sauvegarder' : 'Créer'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default ListePresentoirPage
