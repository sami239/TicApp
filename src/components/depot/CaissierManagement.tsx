'use client'

import { useState } from 'react'

import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Button,
  Box,
  Grid,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Divider
} from '@mui/material'

import type { CaissierType } from '../../app/[lang]/(dashboard)/(private)/dashboards/depot/page'

interface CaissierManagementProps {
  caissiers: CaissierType[]
  onSave: (caissier: Partial<CaissierType>) => void
  onDelete: (caissierId: string) => void
  onBack: () => void
  t: (key: string, fallbackOrParams?: string | Record<string, any>, interpolationParams?: Record<string, any>) => string
}

const CaissierManagement = ({ caissiers, onSave, onDelete, onBack, t }: CaissierManagementProps) => {
  const [selectedCaissier, setSelectedCaissier] = useState<CaissierType | null>(null)

  const [caissierFormData, setCaissierFormData] = useState<Partial<CaissierType>>({
    nom: '',
    prenom: '',
    poste: '',
    telephone: '',
    email: '',
    dateEmbauche: new Date().toISOString().split('T')[0],
    salaire: 0
  })

  const handleCreateCaissier = () => {
    setSelectedCaissier(null)
    setCaissierFormData({
      nom: '',
      prenom: '',
      poste: '',
      telephone: '',
      email: '',
      dateEmbauche: new Date().toISOString().split('T')[0],
      salaire: 0
    })
  }

  const handleEditCaissier = (caissier: CaissierType) => {
    setSelectedCaissier(caissier)
    setCaissierFormData(caissier)
  }

  const handleSaveCaissier = () => {
    if (selectedCaissier) {
      onSave({ ...caissierFormData, id: selectedCaissier.id })
    } else {
      onSave(caissierFormData)
    }

    setSelectedCaissier(null)
    setCaissierFormData({
      nom: '',
      prenom: '',
      poste: '',
      telephone: '',
      email: '',
      dateEmbauche: new Date().toISOString().split('T')[0],
      salaire: 0
    })
  }

  const handleCancel = () => {
    setSelectedCaissier(null)
    setCaissierFormData({
      nom: '',
      prenom: '',
      poste: '',
      telephone: '',
      email: '',
      dateEmbauche: new Date().toISOString().split('T')[0],
      salaire: 0
    })
  }

  return (
    <>
      {/* Header Card */}
      <Card>
        <CardHeader
          title={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton onClick={onBack}>
                <i className='tabler-arrow-left' />
              </IconButton>
              <Typography variant='h4'>{t('caissier.title')}</Typography>
            </Box>
          }
          action={
            <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateCaissier}>
              {t('caissier.newCaissier')}
            </Button>
          }
        />
      </Card>

      {/* Form Card */}
      <Card sx={{ mt: 3 }}>
        <CardHeader
          title={
            <Typography variant='h5'>{selectedCaissier ? t('caissier.modify') : t('caissier.newCaissier')}</Typography>
          }
        />
        <CardContent>
          <form
            onSubmit={e => {
              e.preventDefault()
              handleSaveCaissier()
            }}
          >
            <Grid container spacing={3}>
              {/* Personal Information Section */}
              <Grid item xs={12}>
                <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
                  Informations Personnelles
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.nom')}
                  value={caissierFormData.nom}
                  onChange={e => setCaissierFormData({ ...caissierFormData, nom: e.target.value })}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.prenom')}
                  value={caissierFormData.prenom}
                  onChange={e => setCaissierFormData({ ...caissierFormData, prenom: e.target.value })}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.poste')}
                  value={caissierFormData.poste}
                  onChange={e => setCaissierFormData({ ...caissierFormData, poste: e.target.value })}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.dateEmbauche')}
                  type='date'
                  value={caissierFormData.dateEmbauche}
                  onChange={e => setCaissierFormData({ ...caissierFormData, dateEmbauche: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              {/* Contact Information Section */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
                  Informations de Contact
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.telephone')}
                  value={caissierFormData.telephone}
                  onChange={e => setCaissierFormData({ ...caissierFormData, telephone: e.target.value })}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.email')}
                  type='email'
                  value={caissierFormData.email}
                  onChange={e => setCaissierFormData({ ...caissierFormData, email: e.target.value })}
                />
              </Grid>

              {/* Salary Information Section */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant='h6' sx={{ mb: 2, color: 'text.primary' }}>
                  Informations Salariales
                </Typography>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label={t('caissier.salaire')}
                  type='number'
                  value={caissierFormData.salaire}
                  onChange={e => setCaissierFormData({ ...caissierFormData, salaire: Number(e.target.value) })}
                  InputProps={{ endAdornment: '€' }}
                />
              </Grid>

              {/* Form Actions */}
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  {(selectedCaissier || caissierFormData.nom || caissierFormData.prenom) && (
                    <Button variant='outlined' onClick={handleCancel}>
                      {t('common.actions.cancel')}
                    </Button>
                  )}
                  <Button
                    type='submit'
                    variant='contained'
                    disabled={!caissierFormData.nom || !caissierFormData.prenom || !caissierFormData.poste}
                  >
                    {selectedCaissier ? t('common.actions.update') : t('common.actions.create')}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* Data Table Card */}
      <Card sx={{ mt: 3 }}>
        <CardHeader
          title={<Typography variant='h5'>Liste des Caissiers</Typography>}
          subheader={<Typography variant='body2'>Gérez les informations de vos caissiers</Typography>}
        />
        <CardContent sx={{ p: 0 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t('caissier.nom')}</TableCell>
                  <TableCell>{t('caissier.prenom')}</TableCell>
                  <TableCell>{t('caissier.poste')}</TableCell>
                  <TableCell>{t('caissier.telephone')}</TableCell>
                  <TableCell>{t('caissier.email')}</TableCell>
                  <TableCell>{t('caissier.salaire')}</TableCell>
                  <TableCell>Statut</TableCell>
                  <TableCell align='center'>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {caissiers.length > 0 ? (
                  caissiers.map(caissier => (
                    <TableRow key={caissier.id} hover>
                      <TableCell>
                        <Typography variant='body2' fontWeight='medium'>
                          {caissier.nom}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{caissier.prenom}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{caissier.poste}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{caissier.telephone || '-'}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{caissier.email || '-'}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>
                          {caissier.salaire ? `${caissier.salaire.toFixed(2)} €` : '-'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={caissier.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                          color={caissier.status === 'active' ? 'success' : 'default'}
                          size='small'
                        />
                      </TableCell>
                      <TableCell align='center'>
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                          <IconButton size='small' onClick={() => handleEditCaissier(caissier)} color='primary'>
                            <i className='tabler-edit' />
                          </IconButton>
                          <IconButton size='small' onClick={() => onDelete(caissier.id)} color='error'>
                            <i className='tabler-trash' />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} align='center'>
                      <Box sx={{ py: 4 }}>
                        <Typography variant='body2' color='text.secondary'>
                          Aucun caissier trouvé
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </>
  )
}

export default CaissierManagement
