'use client'

// MUI Imports
import { useState } from 'react'

import Grid from '@mui/material/Grid2'
import Avatar from '@mui/material/Avatar'
import Chip from '@mui/material/Chip'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'

import { useT } from '@/hooks/useTranslations'

// Component Imports
import OptionMenu from '@core/components/option-menu'
import Link from '@components/Link'

// Extended type for user management
interface ExtendedConnectionType {
  id: number
  name: string
  email: string
  avatar: string
  organisation: string
  telephone: string
  adresse: string
  codePostal: string
  pays: string
  role: 'admin' | 'user'
  projects: number
  tasks: number
  connections: number
  chips: Array<{ title: string; color: 'primary' | 'secondary' | 'success' | 'error' | 'warning' }>
}

const Connections = ({}: { data?: ExtendedConnectionType[] }) => {
  const t = useT()

  // Your custom dummy data - this will be displayed by default
  const myDummyData: ExtendedConnectionType[] = [
    {
      id: 1,
      name: 'Ahmed Khalil',
      email: 'ahmed.khalil@company.tn',
      avatar: '/images/avatars/admin.png',
      organisation: 'TechCorp Tunisia',
      telephone: '+216 98 123 456',
      adresse: '15 Avenue de la Liberté',
      codePostal: '1002',
      pays: 'Tunisie',
      role: 'admin',
      projects: 12,
      tasks: 38,
      connections: 85,
      chips: [
        { title: t('users.chips.admin', 'Admin'), color: 'error' },
        { title: t('users.chips.active', 'Actif'), color: 'success' }
      ]
    },
    {
      id: 2,
      name: 'Salma Ben Ali',
      email: 'salma.benali@company.tn',
      avatar: '/images/avatars/user.png',
      organisation: 'TechCorp Tunisia',
      telephone: '+216 22 987 654',
      adresse: '42 Rue de la République',
      codePostal: '1001',
      pays: 'Tunisie',
      role: 'user',
      projects: 6,
      tasks: 18,
      connections: 34,
      chips: [
        { title: t('users.chips.user', 'User'), color: 'primary' },
        { title: t('users.chips.active', 'Actif'), color: 'success' }
      ]
    }
  ]

  // Use your dummy data by default (when no initialData is provided)
  const [users, setUsers] = useState<ExtendedConnectionType[]>(myDummyData)
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState<ExtendedConnectionType | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    avatar: '',
    organisation: '',
    telephone: '',
    adresse: '',
    codePostal: '',
    pays: 'Tunisie',
    role: 'user' as 'admin' | 'user'
  })

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      avatar: '',
      organisation: '',
      telephone: '',
      adresse: '',
      codePostal: '',
      pays: 'Tunisie',
      role: 'user'
    })
    setEditingUser(null)
  }

  const handleAddUser = () => {
    setShowForm(true)
    resetForm()
  }

  const handleEditUser = (user: ExtendedConnectionType) => {
    setFormData({
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      organisation: user.organisation,
      telephone: user.telephone,
      adresse: user.adresse,
      codePostal: user.codePostal,
      pays: user.pays,
      role: user.role
    })
    setEditingUser(user)
    setShowForm(true)
  }

  const handleSaveUser = () => {
    if (editingUser) {
      // Update existing user
      setUsers(prev =>
        prev.map(user =>
          user.id === editingUser.id
            ? {
                ...user,
                ...formData,
                chips: [
                  {
                    title: formData.role === 'admin' ? t('users.chips.admin', 'Admin') : t('users.chips.user', 'User'),
                    color: 'primary'
                  },
                  { title: t('users.chips.active', 'Actif'), color: 'success' as const }
                ]
              }
            : user
        )
      )
    } else {
      // Add new user
      const newUser: ExtendedConnectionType = {
        id: Math.max(...users.map(u => u.id)) + 1,
        ...formData,
        projects: 0,
        tasks: 0,
        connections: 0,
        chips: [
          {
            title: formData.role === 'admin' ? t('users.chips.admin', 'Admin') : t('users.chips.user', 'User'),
            color: 'primary'
          },
          { title: t('users.chips.active', 'Actif'), color: 'success' as const }
        ]
      }

      setUsers(prev => [...prev, newUser])
    }

    setShowForm(false)
    resetForm()
  }

  const handleDeleteUser = (userId: number) => {
    setUsers(prev => prev.filter(user => user.id !== userId))
  }

  const countryOptions = [
    { value: 'Tunisie', label: 'Tunisie' },
    { value: 'France', label: 'France' },
    { value: 'Algérie', label: 'Algérie' },
    { value: 'Maroc', label: 'Maroc' }
  ]

  const getMenuOptions = (user: ExtendedConnectionType) => [
    {
      text: t('users.edit', 'Modifier'),
      menuItemProps: {
        onClick: () => handleEditUser(user),
        className: 'text-primary'
      }
    },
    { divider: true },
    ...(user.role !== 'admin'
      ? [
          {
            text: t('users.delete', 'Supprimer'),
            menuItemProps: {
              onClick: () => handleDeleteUser(user.id),
              className: 'text-error hover:bg-[var(--mui-palette-error-lightOpacity)]'
            }
          }
        ]
      : [])
  ]

  return (
    <div>
      {/* Header */}
      <div className='flex justify-between items-center mb-6'>
        <Typography variant='h4'>{t('users.title', 'Gestion des Utilisateurs')}</Typography>
        <Button variant='contained' onClick={handleAddUser}>
          + {t('users.addUser', 'Ajouter Utilisateur')}
        </Button>
      </div>

      {/* Users Grid */}
      <Grid container spacing={6}>
        {users.map((item, index) => {
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Card className='relative'>
                <OptionMenu
                  iconClassName='text-textDisabled'
                  options={getMenuOptions(item)}
                  iconButtonProps={{ className: 'absolute top-6 end-5 text-textDisabled' }}
                />
                <CardContent className='flex items-center flex-col gap-6'>
                  <Avatar src={item.avatar} className='!mbs-5 bs-[100px] is-[100px]' />
                  <div className='flex flex-col items-center'>
                    <Typography variant='h5'>{item.name}</Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {item.organisation}
                    </Typography>
                  </div>
                  <div className='flex items-center gap-2 flex-wrap justify-center'>
                    {item.chips.map((chip, chipIndex) => (
                      <Link key={chipIndex}>
                        <Chip variant='tonal' label={chip.title} color={chip.color} size='small' />
                      </Link>
                    ))}
                  </div>
                  <div className='flex is-full items-center justify-around flex-wrap'>
                    <div className='flex items-center flex-col'>
                      <Typography variant='h5'>{item.projects}</Typography>
                      <Typography>{t('users.stats.projects', 'Projets')}</Typography>
                    </div>
                    <div className='flex items-center flex-col'>
                      <Typography variant='h5'>{item.tasks}</Typography>
                      <Typography>{t('users.stats.tasks', 'Tâches')}</Typography>
                    </div>
                    <div className='flex items-center flex-col'>
                      <Typography variant='h5'>{item.connections}</Typography>
                      <Typography>{t('users.stats.connections', 'Connexions')}</Typography>
                    </div>
                  </div>
                  <div className='flex items-center gap-4'>
                    <Button variant='contained' startIcon={<i className='tabler-user-check' />}>
                      {item.role === 'admin' ? t('users.admin', 'Admin') : t('users.user', 'Utilisateur')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>

      {/* Add/Edit User Dialog */}
      <Dialog open={showForm} onClose={() => setShowForm(false)} maxWidth='md' fullWidth>
        <DialogTitle>
          {editingUser ? t('users.editUser', 'Modifier Utilisateur') : t('users.addUser', 'Ajouter Utilisateur')}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={4} className='pt-4'>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label={t('profile.prenom', 'Prénom')}
                value={formData.name}
                placeholder={t('profile.nom', 'Nom complet')}
                onChange={e => handleFormChange('name', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label={t('profile.fields.email', 'Email')}
                value={formData.email}
                placeholder='user@example.com'
                onChange={e => handleFormChange('email', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label={t('profile.socite', 'Société')}
                value={formData.organisation}
                placeholder={t('profile.socite', 'Société')}
                onChange={e => handleFormChange('organisation', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label={t('profile.contact', 'Contact')}
                value={formData.telephone}
                placeholder='+216 XX XXX XXX'
                onChange={e => handleFormChange('telephone', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label={t('profile.address', 'Adresse')}
                value={formData.adresse}
                placeholder='123 Rue Example'
                onChange={e => handleFormChange('adresse', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                type='number'
                label={t('profile.code_postal', 'Code Postal')}
                value={formData.codePostal}
                placeholder='1000'
                onChange={e => handleFormChange('codePostal', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label={t('profile.country', 'Pays')}
                value={formData.pays}
                onChange={e => handleFormChange('pays', e.target.value)}
              >
                {countryOptions.map(option => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label={t('users.role', 'Rôle')}
                value={formData.role}
                onChange={e => handleFormChange('role', e.target.value)}
              >
                <MenuItem value='user'>{t('users.roles.user', 'Utilisateur')}</MenuItem>
                <MenuItem value='admin'>{t('users.roles.admin', 'Administrateur')}</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label={t('users.avatar', 'Photo de profil (URL)')}
                value={formData.avatar}
                placeholder='/images/avatars/user.png'
                onChange={e => handleFormChange('avatar', e.target.value)}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowForm(false)} color='secondary'>
            {t('users.cancel', 'Annuler')}
          </Button>
          <Button onClick={handleSaveUser} variant='contained'>
            {t('profile.actions.save', 'Enregistrer les modifications')}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default Connections
