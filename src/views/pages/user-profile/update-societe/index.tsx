// views/pages/user-profile/societes-list/index.tsx
'use client'

// React Imports
import type { ChangeEvent } from 'react'
import { useState, useEffect, useCallback } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Chip from '@mui/material/Chip'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogContentText from '@mui/material/DialogContentText'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'

// Types
interface SocieteResponse {
  _id: string
  nom_comm: string
  activite_comm?: string
  email?: string
  telephone?: string
  adresse?: string
  pays?: string
  ville?: string
  matr_fisc?: string
  id?: string
  id_depot?: string
  fax?: string
  gsm?: string
  code_tva?: string
  code_cat?: string
  n_etab_sec?: string
  resp_finan?: string
  register_comm?: string
  code_douane?: string
  compte_bancaire?: string
  banque?: string
  compte_postale?: string
  logo?: string
  site_web?: string
  origine_march?: string
}

interface FormData {
  nom_comm: string
  activite_comm?: string
  email?: string
  telephone?: string
  adresse?: string
  pays?: string
  ville?: string
  matr_fisc?: string
  id?: string
  id_depot?: string
  fax?: string
  gsm?: string
  code_tva?: string
  code_cat?: string
  n_etab_sec?: string
  resp_finan?: string
  register_comm?: string
  code_douane?: string
  compte_bancaire?: string
  banque?: string
  compte_postale?: string
  logo?: string
  site_web?: string
  origine_march?: string
}

// Form component props interface
interface FormProps {
  formData: FormData
  handleInputChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

// Dummy Data
const initialDummyData: SocieteResponse[] = [
  {
    _id: '1',
    nom_comm: 'TechnoSoft Solutions',
    activite_comm: 'Développement logiciel',
    email: 'contact@technosoft.tn',
    telephone: '+216 71 123 456',
    gsm: '+216 98 765 432',
    adresse: '15 Avenue Habib Bourguiba, Centre Ville',
    pays: 'Tunisie',
    ville: 'Tunis',
    matr_fisc: 'MF123456789',
    id: 'TS001',
    id_depot: 'DEP001',
    code_tva: 'TVA123456',
    code_cat: 'CAT001',
    resp_finan: 'Ahmed Ben Ali',
    register_comm: 'RC123456',
    banque: 'BIAT',
    compte_bancaire: '12345678901234567890',
    site_web: 'https://technosoft.tn',
    origine_march: 'Local'
  }
]

// Utility functions for dummy API simulation
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const generateId = () => Math.random().toString(36).substr(2, 9)

// Move form components OUTSIDE the main component to prevent recreation
const BasicInfoForm: React.FC<FormProps> = ({ formData, handleInputChange }) => (
  <Grid container spacing={3}>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Nom Commercial'
        name='nom_comm'
        value={formData.nom_comm}
        onChange={handleInputChange}
        required
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='ID Société'
        name='id'
        value={formData.id}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='ID Dépôt'
        name='id_depot'
        value={formData.id_depot}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Activité Commerciale'
        name='activite_comm'
        value={formData.activite_comm}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Responsable Financier'
        name='resp_finan'
        value={formData.resp_finan}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Origine du Marché'
        name='origine_march'
        value={formData.origine_march}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
  </Grid>
)

const ContactInfoForm: React.FC<FormProps> = ({ formData, handleInputChange }) => (
  <Grid container spacing={3}>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Email'
        name='email'
        type='email'
        value={formData.email}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Téléphone'
        name='telephone'
        value={formData.telephone}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='GSM'
        name='gsm'
        value={formData.gsm}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Fax'
        name='fax'
        value={formData.fax}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Site Web'
        name='site_web'
        value={formData.site_web}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Logo URL'
        name='logo'
        value={formData.logo}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Pays'
        name='pays'
        value={formData.pays}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Ville'
        name='ville'
        value={formData.ville}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12 }}>
      <TextField
        fullWidth
        label='Adresse'
        name='adresse'
        value={formData.adresse}
        onChange={handleInputChange}
        variant='outlined'
        multiline
        rows={3}
      />
    </Grid>
  </Grid>
)

const FinancialInfoForm: React.FC<FormProps> = ({ formData, handleInputChange }) => (
  <Grid container spacing={3}>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Matricule Fiscal'
        name='matr_fisc'
        value={formData.matr_fisc}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Code TVA'
        name='code_tva'
        value={formData.code_tva}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Code Catégorie'
        name='code_cat'
        value={formData.code_cat}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='N° Établissement Secondaire'
        name='n_etab_sec'
        value={formData.n_etab_sec}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Registre de Commerce'
        name='register_comm'
        value={formData.register_comm}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Code Douane'
        name='code_douane'
        value={formData.code_douane}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Compte Bancaire'
        name='compte_bancaire'
        value={formData.compte_bancaire}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Banque'
        name='banque'
        value={formData.banque}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6 }}>
      <TextField
        fullWidth
        label='Compte Postal'
        name='compte_postale'
        value={formData.compte_postale}
        onChange={handleInputChange}
        variant='outlined'
      />
    </Grid>
  </Grid>
)

const SocietesListTab = () => {
  // States
  const [societes, setSocietes] = useState<SocieteResponse[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [success, setSuccess] = useState<string>('')
  const [showAddDialog, setShowAddDialog] = useState<boolean>(false)

  const [editDialog, setEditDialog] = useState<{ open: boolean; societe: SocieteResponse | null }>({
    open: false,
    societe: null
  })

  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; societe: SocieteResponse | null }>({
    open: false,
    societe: null
  })

  const [tabValue, setTabValue] = useState<string>('basic')

  const [formData, setFormData] = useState<FormData>({
    nom_comm: '',
    activite_comm: '',
    email: '',
    telephone: '',
    adresse: '',
    pays: '',
    ville: '',
    matr_fisc: '',
    id: '',
    id_depot: '',
    fax: '',
    gsm: '',
    code_tva: '',
    code_cat: '',
    n_etab_sec: '',
    resp_finan: '',
    register_comm: '',
    code_douane: '',
    compte_bancaire: '',
    banque: '',
    compte_postale: '',
    logo: '',
    site_web: '',
    origine_march: ''
  })

  // Load societes on component mount
  useEffect(() => {
    loadSocietes()
  }, [])

  const loadSocietes = async () => {
    try {
      setLoading(true)
      setError('')

      // Simulate API delay
      await delay(1000)

      // Use dummy data
      setSocietes(initialDummyData)
    } catch (err) {
      console.error('Error loading societes:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to load societes'

      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }, [])

  const handleAddSociete = async (): Promise<void> => {
    setError('')
    setSuccess('')

    try {
      // Client-side validation
      if (!formData.nom_comm || !formData.nom_comm.trim()) {
        setError('Le nom commercial est obligatoire')

        return
      }

      if (formData.nom_comm.trim().length < 2) {
        setError('Le nom commercial doit contenir au moins 2 caractères')

        return
      }

      // Simulate API delay
      await delay(800)

      // Create new societe with dummy data
      const newSociete: SocieteResponse = {
        _id: generateId(),
        nom_comm: formData.nom_comm.trim(),
        ...Object.fromEntries(
          Object.entries(formData)
            .filter(([key, value]) => key !== 'nom_comm' && value && typeof value === 'string' && value.trim() !== '')
            .map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
        )
      }

      // Add to societes list
      setSocietes(prev => [newSociete, ...prev])
      setSuccess('Societe created successfully!')
      resetForm()
      setShowAddDialog(false)
    } catch (err) {
      console.error('Error creating societe:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to create societe'

      setError(errorMessage)
    }
  }

  const handleEditSociete = async (): Promise<void> => {
    if (!editDialog.societe) return

    setError('')
    setSuccess('')

    try {
      // Client-side validation
      if (!formData.nom_comm || !formData.nom_comm.trim()) {
        setError('Le nom commercial est obligatoire')

        return
      }

      if (formData.nom_comm.trim().length < 2) {
        setError('Le nom commercial doit contenir au moins 2 caractères')

        return
      }

      // Simulate API delay
      await delay(800)

      // Update societe in the list
      setSocietes(prev =>
        prev.map(societe =>
          societe._id === editDialog.societe!._id
            ? {
                ...societe,
                nom_comm: formData.nom_comm.trim(),
                ...Object.fromEntries(
                  Object.entries(formData)
                    .filter(([value]) => value && typeof value === 'string' && value.trim() !== '')
                    .map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
                )
              }
            : societe
        )
      )

      setSuccess(`Societe "${editDialog.societe.nom_comm}" updated successfully!`)
      resetForm()
      setEditDialog({ open: false, societe: null })
    } catch (err) {
      console.error('Error updating societe:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to update societe'

      setError(errorMessage)
    }
  }

  const resetForm = () => {
    setFormData({
      nom_comm: '',
      activite_comm: '',
      email: '',
      telephone: '',
      adresse: '',
      pays: '',
      ville: '',
      matr_fisc: '',
      id: '',
      id_depot: '',
      fax: '',
      gsm: '',
      code_tva: '',
      code_cat: '',
      n_etab_sec: '',
      resp_finan: '',
      register_comm: '',
      code_douane: '',
      compte_bancaire: '',
      banque: '',
      compte_postale: '',
      logo: '',
      site_web: '',
      origine_march: ''
    })
    setTabValue('basic')
  }

  const openEditDialog = (societe: SocieteResponse) => {
    // Pre-fill form with existing data
    setFormData({
      nom_comm: societe.nom_comm || '',
      activite_comm: societe.activite_comm || '',
      email: societe.email || '',
      telephone: societe.telephone || '',
      adresse: societe.adresse || '',
      pays: societe.pays || '',
      ville: societe.ville || '',
      matr_fisc: societe.matr_fisc || '',
      id: societe.id || '',
      id_depot: societe.id_depot || '',
      fax: societe.fax || '',
      gsm: societe.gsm || '',
      code_tva: societe.code_tva || '',
      code_cat: societe.code_cat || '',
      n_etab_sec: societe.n_etab_sec || '',
      resp_finan: societe.resp_finan || '',
      register_comm: societe.register_comm || '',
      code_douane: societe.code_douane || '',
      compte_bancaire: societe.compte_bancaire || '',
      banque: societe.banque || '',
      compte_postale: societe.compte_postale || '',
      logo: societe.logo || '',
      site_web: societe.site_web || '',
      origine_march: societe.origine_march || ''
    })
    setEditDialog({ open: true, societe })
  }

  const closeEditDialog = () => {
    setEditDialog({ open: false, societe: null })
    resetForm()
  }

  const handleDeleteSociete = async (): Promise<void> => {
    if (!deleteDialog.societe) return

    try {
      setError('')
      setSuccess('')

      // Simulate API delay
      await delay(500)

      // Remove from societes list
      setSocietes(prev => prev.filter(societe => societe._id !== deleteDialog.societe!._id))
      setSuccess(`Societe "${deleteDialog.societe.nom_comm}" deleted successfully!`)
      setDeleteDialog({ open: false, societe: null })
    } catch (err) {
      console.error('Error deleting societe:', err)
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete societe'

      setError(errorMessage)
      setDeleteDialog({ open: false, societe: null })
    }
  }

  const openDeleteDialog = (societe: SocieteResponse) => {
    setDeleteDialog({ open: true, societe })
  }

  const closeDeleteDialog = () => {
    setDeleteDialog({ open: false, societe: null })
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getRandomColor = (name: string) => {
    const colors = ['#1976d2', '#388e3c', '#f57c00', '#d32f2f', '#7b1fa2', '#0288d1', '#c2185b']
    const index = name.length % colors.length

    return colors[index]
  }

  if (loading) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' minHeight='400px'>
        <Box display='flex' flexDirection='column' alignItems='center' gap={2}>
          <CircularProgress size={40} />
          <Typography variant='body1'>Loading societes...</Typography>
        </Box>
      </Box>
    )
  }

  return (
    <Grid container spacing={6}>
      {/* Header */}
      <Grid size={{ xs: 12 }}>
        <Box display='flex' justifyContent='space-between' alignItems='center' mb={2}>
          <div>
            <Typography variant='h4' component='h1' gutterBottom>
              Societes Management
            </Typography>
            <Typography variant='body1' color='text.secondary'>
              View and manage all your societes ({societes.length} total)
            </Typography>
          </div>
        </Box>
      </Grid>

      {/* Alerts */}
      {error && (
        <Grid size={{ xs: 12 }}>
          <Alert severity='error' onClose={() => setError('')}>
            {error}
          </Alert>
        </Grid>
      )}

      {success && (
        <Grid size={{ xs: 12 }}>
          <Alert severity='success' onClose={() => setSuccess('')}>
            {success}
          </Alert>
        </Grid>
      )}

      {/* Societes Cards */}
      {societes.length === 0 ? (
        <Grid size={{ xs: 12 }}>
          <Card sx={{ textAlign: 'center', py: 8 }}>
            <CardContent>
              <Box display='flex' flexDirection='column' alignItems='center' gap={3}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: 'action.disabled' }}>
                  <i className='tabler-building-warehouse' style={{ fontSize: '2rem' }} />
                </Avatar>
                <div>
                  <Typography variant='h6' gutterBottom>
                    No societes found
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    Click &quot;Add New Societe&quot; to create your first one
                  </Typography>
                </div>
                <Button
                  variant='contained'
                  startIcon={<i className='tabler-plus' />}
                  onClick={() => setShowAddDialog(true)}
                >
                  Add New Societe
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ) : (
        societes.map(societe => (
          <Grid key={societe._id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                {/* Header with Avatar and Name */}
                <Box display='flex' alignItems='center' gap={2} mb={3}>
                  <Avatar
                    sx={{
                      bgcolor: getRandomColor(societe.nom_comm),
                      width: 48,
                      height: 48,
                      fontSize: '1.2rem',
                      fontWeight: 600
                    }}
                  >
                    {societe.logo ? (
                      <img
                        src={societe.logo}
                        alt={societe.nom_comm}
                        style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                      />
                    ) : (
                      getInitials(societe.nom_comm)
                    )}
                  </Avatar>
                  <Box flexGrow={1}>
                    <Typography variant='h6' component='h3' noWrap>
                      {societe.nom_comm}
                    </Typography>
                    {societe.activite_comm && (
                      <Typography variant='body2' color='text.secondary' noWrap>
                        {societe.activite_comm}
                      </Typography>
                    )}
                  </Box>
                  <IconButton
                    size='small'
                    color='error'
                    onClick={() => openDeleteDialog(societe)}
                    sx={{ opacity: 0.7, '&:hover': { opacity: 1 } }}
                  >
                    <i className='tabler-trash' />
                  </IconButton>
                </Box>

                <Divider sx={{ mb: 2 }} />

                {/* Details */}
                <Box display='flex' flexDirection='column' gap={1.5}>
                  <Box display='flex' alignItems='center' gap={1}>
                    <i className='tabler-id' style={{ fontSize: '1rem', opacity: 0.6 }} />
                    <Typography variant='body2' color='text.secondary' noWrap>
                      {societe._id}
                    </Typography>
                  </Box>

                  {societe.id && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-building' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' color='primary' noWrap>
                        {societe.id}
                      </Typography>
                    </Box>
                  )}

                  {societe.matr_fisc && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-file-text' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' noWrap>
                        {societe.matr_fisc}
                      </Typography>
                    </Box>
                  )}

                  {societe.email && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-mail' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' noWrap>
                        {societe.email}
                      </Typography>
                    </Box>
                  )}

                  {(societe.telephone || societe.gsm) && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-phone' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' noWrap>
                        {societe.telephone || societe.gsm}
                      </Typography>
                    </Box>
                  )}

                  {societe.resp_finan && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-user' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' noWrap>
                        {societe.resp_finan}
                      </Typography>
                    </Box>
                  )}

                  {(societe.pays || societe.ville) && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-map-pin' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' noWrap>
                        {[societe.ville, societe.pays].filter(Boolean).join(', ')}
                      </Typography>
                    </Box>
                  )}

                  {societe.adresse && (
                    <Box display='flex' alignItems='flex-start' gap={1}>
                      <i className='tabler-map' style={{ fontSize: '1rem', opacity: 0.6, marginTop: '2px' }} />
                      <Typography
                        variant='body2'
                        color='text.secondary'
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {societe.adresse}
                      </Typography>
                    </Box>
                  )}

                  {societe.site_web && (
                    <Box display='flex' alignItems='center' gap={1}>
                      <i className='tabler-world' style={{ fontSize: '1rem', opacity: 0.6 }} />
                      <Typography variant='body2' noWrap>
                        <a href={societe.site_web} target='_blank' rel='noopener noreferrer'>
                          {societe.site_web}
                        </a>
                      </Typography>
                    </Box>
                  )}
                </Box>
              </CardContent>

              <CardActions sx={{ pt: 0, px: 2, pb: 2 }}>
                <Chip size='small' label='Active' color='success' variant='outlined' />
                {societe.code_cat && <Chip size='small' label={societe.code_cat} color='primary' variant='outlined' />}
                <Box flexGrow={1} />
                <Button size='small' startIcon={<i className='tabler-edit' />} onClick={() => openEditDialog(societe)}>
                  Edit
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))
      )}

      {/* Add New Societe Dialog */}
      <Dialog open={showAddDialog} onClose={() => setShowAddDialog(false)} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Box display='flex' alignItems='center' gap={2}>
            <i className='tabler-plus' />
            Add New Societe
          </Box>
        </DialogTitle>

        <DialogContent>
          <TabContext value={tabValue}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
                <Tab label='Basic Info' value='basic' />
                <Tab label='Contact' value='contact' />
                <Tab label='Financial' value='financial' />
              </Tabs>
            </Box>

            <TabPanel value='basic' sx={{ p: 0 }}>
              <BasicInfoForm formData={formData} handleInputChange={handleInputChange} />
            </TabPanel>

            <TabPanel value='contact' sx={{ p: 0 }}>
              <ContactInfoForm formData={formData} handleInputChange={handleInputChange} />
            </TabPanel>

            <TabPanel value='financial' sx={{ p: 0 }}>
              <FinancialInfoForm formData={formData} handleInputChange={handleInputChange} />
            </TabPanel>
          </TabContext>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setShowAddDialog(false)} color='secondary'>
            Cancel
          </Button>
          <Button
            onClick={handleAddSociete}
            variant='contained'
            disabled={!formData.nom_comm || !formData.nom_comm.trim() || formData.nom_comm.trim().length < 2}
            startIcon={<i className='tabler-plus' />}
          >
            Create Societe
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Societe Dialog */}
      <Dialog open={editDialog.open} onClose={closeEditDialog} maxWidth='lg' fullWidth>
        <DialogTitle>
          <Box display='flex' alignItems='center' gap={2}>
            <i className='tabler-edit' />
            Edit Societe: {editDialog.societe?.nom_comm}
          </Box>
        </DialogTitle>

        <DialogContent>
          <TabContext value={tabValue}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
                <Tab label='Basic Info' value='basic' />
                <Tab label='Contact' value='contact' />
                <Tab label='Financial' value='financial' />
              </Tabs>
            </Box>

            <TabPanel value='basic' sx={{ p: 0 }}>
              <BasicInfoForm formData={formData} handleInputChange={handleInputChange} />
            </TabPanel>

            <TabPanel value='contact' sx={{ p: 0 }}>
              <ContactInfoForm formData={formData} handleInputChange={handleInputChange} />
            </TabPanel>

            <TabPanel value='financial' sx={{ p: 0 }}>
              <FinancialInfoForm formData={formData} handleInputChange={handleInputChange} />
            </TabPanel>
          </TabContext>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeEditDialog} color='secondary'>
            Cancel
          </Button>
          <Button
            onClick={handleEditSociete}
            variant='contained'
            disabled={!formData.nom_comm || !formData.nom_comm.trim() || formData.nom_comm.trim().length < 2}
            startIcon={<i className='tabler-device-floppy' />}
          >
            Update Societe
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog.open} onClose={closeDeleteDialog} maxWidth='sm' fullWidth>
        <DialogTitle>
          <Box display='flex' alignItems='center' gap={2} color='error.main'>
            <i className='tabler-alert-triangle' />
            Confirm Delete
          </Box>
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete the societe <strong>&quot;{deleteDialog.societe?.nom_comm}&quot;</strong>?
          </DialogContentText>
          <DialogContentText sx={{ mt: 2, color: 'warning.main' }}>
            <i className='tabler-info-circle' style={{ marginRight: '8px' }} />
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={closeDeleteDialog} color='secondary'>
            Cancel
          </Button>
          <Button
            onClick={handleDeleteSociete}
            variant='contained'
            color='error'
            startIcon={<i className='tabler-trash' />}
          >
            Delete Societe
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default SocietesListTab
