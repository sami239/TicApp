'use client'

import { useState, useEffect, useCallback } from 'react'

// MUI Imports (Simplifié pour la propreté)
import {
  Grid,
  Card,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TableHead,
  Paper,
  IconButton,
  Box,
  Typography,
  Snackbar,
  Alert,
  Chip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  InputAdornment,
  AlertTitle
} from '@mui/material'

// Icon Imports
import { Trash2, Plus, Edit, Search, PackageSearch, Menu as MenuIcon } from 'lucide-react'

// --- TYPES ALIGNÉS AVEC VOTRE BACKEND ---
type BanqueType = {
  _id: string
  nom: string
  logo: string
  idDepot: string
  source: 'API' | 'LOCAL'
  createdAt: string
  updatedAt: string
}

const ListeBanquePage = () => {
  // --- States ---
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<BanqueType[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [idDepot, setIdDepot] = useState<string | null>(null)

  // CRUD States
  const [openDialog, setOpenDialog] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [selectedBanque, setSelectedBanque] = useState<BanqueType | null>(null)
  const [formData, setFormData] = useState({ nom: '', logo: '' })
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  // Menu Anchor (Non utilisé dans le code actuel, mais conservé pour l'action MenuIcon)

  const API_ENDPOINT = 'http://localhost:5000/api/config/banks'

  // --- UTILS ---
  const showToast = (message: string, severity: 'success' | 'error' | 'warning' | 'info') => {
    setSnackbar({ open: true, message, severity })
  }

  const handleCloseSnackbar = () => setSnackbar(prev => ({ ...prev, open: false }))

  // 1. Récupération de l'ID Dépôt au montage
  useEffect(() => {
    setMounted(true)
    const activeBtq = localStorage.getItem('selected_idBtq')

    if (activeBtq) {
      setIdDepot(activeBtq.trim())
    } else {
      setLoading(false)
    }
  }, [])

  // 2. FETCH DES DONNÉES (READ)
  const fetchData = useCallback(async () => {
    if (!idDepot) return
    setLoading(true)

    try {
      const res = await fetch(`${API_ENDPOINT}/${idDepot}`)
      const result = await res.json()

      setData(Array.isArray(result) ? result : [])
    } catch (e) {
      showToast('Erreur lors du chargement des données. Vérifiez le backend.', 'error')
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

  // --- CRUD HANDLERS ---

  const handleCreate = () => {
    setSelectedBanque(null)
    setIsEditing(false)
    setFormData({ nom: '', logo: '' })
    setOpenDialog(true)
  }

  const handleEdit = (banque: BanqueType) => {
    setSelectedBanque(banque)
    setIsEditing(true)
    setFormData({ nom: banque.nom, logo: banque.logo || '' })
    setOpenDialog(true)
  }

  const handleSave = async () => {
    if (!idDepot) return showToast('ID Dépôt manquant pour la sauvegarde.', 'error')
    if (!formData.nom) return showToast('Le nom de la banque est requis.', 'warning')

    const payload = { ...formData, idDepot: idDepot }
    const method = isEditing ? 'PUT' : 'POST'
    const url = isEditing ? `${API_ENDPOINT}/${selectedBanque?._id}` : API_ENDPOINT

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        showToast(`Banque ${isEditing ? 'mise à jour' : 'créée'} avec succès.`, 'success')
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
        showToast('Banque supprimée.', 'warning')
        fetchData()
      } else {
        showToast('Erreur lors de la suppression.', 'error')
      }
    } catch (e) {
      showToast('Erreur de connexion serveur.', 'error')
    }
  }

  // Fonction utilitaire pour le formatage des dates
  const formatDate = (dateString: string): string => {
    try {
      // S'assure que c'est une chaîne de date valide au format ISO ou Mongoose
      const date = new Date(dateString)

      if (isNaN(date.getTime())) return 'Date Invalide'

      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      })
    } catch (e) {
      return 'Date Invalide'
    }
  }

  if (!mounted) return null

  // Afficher un message d'erreur si l'ID Dépôt est manquant
  if (!idDepot && !loading) {
    return (
      <Alert severity='error'>
        <AlertTitle>Dépôt non sélectionné</AlertTitle>
        Impossible de charger les banques : L&apos;ID Dépôt est introuvable dans la session.
      </Alert>
    )
  }

  return (
    <Box className='flex flex-col gap-6'>
      {/* HEADER SECTION */}
      <Box className='flex justify-between items-center flex-wrap gap-4'>
        <Box>
          <Typography variant='h4'>Liste des Banques</Typography>
          <Typography variant='body2' color='text.secondary'>
            Gère les banques pour le dépôt: <strong>{idDepot}</strong>
          </Typography>
        </Box>

        <Box className='flex gap-4'>
          <TextField
            size='small'
            placeholder='Chercher une banque...'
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
            Ajouter Banque
          </Button>
        </Box>
      </Box>

      {/* TABLEAU */}
      <Card>
        <TableContainer component={Paper} elevation={0}>
          <Table size='small'>
            <TableHead sx={{ bgcolor: 'action.hover' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Logo</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Nom de la Banque</TableCell>
                <TableCell align='center' sx={{ fontWeight: 600 }}>
                  Source
                </TableCell>

                <TableCell align='center' sx={{ fontWeight: 600 }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align='center' sx={{ py: 10 }}>
                    <CircularProgress size={30} />
                  </TableCell>
                </TableRow>
              ) : filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align='center' sx={{ py: 15 }}>
                    <Box sx={{ opacity: 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <PackageSearch size={48} />
                      <Typography sx={{ mt: 2 }}>Aucune banque trouvée</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map(row => (
                  <TableRow key={row._id} hover>
                    <TableCell sx={{ width: 80 }}>
                      <Avatar src={row.logo} alt={row.nom} variant='square' sx={{ width: 34, height: 34 }} />
                    </TableCell>

                    <TableCell>
                      <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {row.nom}
                      </Typography>
                    </TableCell>

                    <TableCell align='center'>
                      <Chip
                        label={row.source}
                        color={row.source === 'LOCAL' ? 'success' : 'info'}
                        size='small'
                        variant='tonal'
                      />
                    </TableCell>

                    <TableCell align='center'>
                      <IconButton
                        size='small'
                        color='primary'
                        onClick={() => handleEdit(row)}
                        disabled={row.source === 'API'}
                      >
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
                      {/* Laissez le MenuIcon pour d'éventuelles actions futures */}
                      <IconButton size='small' onClick={() => console.log('Menu clicked')}>
                        <MenuIcon size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* CREATE/EDIT DIALOG */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth='sm' fullWidth>
        <DialogTitle>{isEditing ? `Modifier ${selectedBanque?.nom}` : 'Ajouter une Nouvelle Banque'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Nom de la Banque'
                value={formData.nom}
                onChange={e => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                required
                disabled={isEditing && selectedBanque?.source === 'API'}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='URL du Logo (Optionnel)'
                value={formData.logo}
                onChange={e => setFormData(prev => ({ ...prev, logo: e.target.value }))}
                disabled={isEditing && selectedBanque?.source === 'API'}
              />
            </Grid>
            {isEditing && selectedBanque?.source === 'API' && (
              <Grid item xs={12}>
                <Alert severity='info'>Les banques "API" ne peuvent pas être modifiées.</Alert>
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
            disabled={!formData.nom || (isEditing && selectedBanque?.source === 'API')}
          >
            {isEditing ? 'Sauvegarder' : 'Créer'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant='filled'>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default ListeBanquePage
