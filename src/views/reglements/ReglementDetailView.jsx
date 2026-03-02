'use client'

import { useState, useEffect, useCallback } from 'react'

import { useRouter } from 'next/navigation'

import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Divider,
  Avatar,
  Chip,
  Button,
  CircularProgress,
  Stack,
  Alert
} from '@mui/material'
import {
  ArrowLeft,
  User,
  CreditCard,
  MapPin,
  Landmark,
  Phone,
  Info,
  ShieldCheck,
  CalendarDays,
  UserCheck
} from 'lucide-react'

const ReglementDetailView = ({ id }) => {
  const router = useRouter()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Dans ReglementDetailView.jsx

  const fetchDetails = useCallback(async () => {
    try {
      // Cette URL va appeler findOne({ tirbihaId: id }) côté backend
      const res = await fetch(`http://localhost:5000/api/session/reglement-details/${id}`)
      const json = await res.json()

      if (json.success) {
        setData(json.data)
      } else {
        setError(json.message)
      }
    } catch (err) {
      setError('Erreur lors de la récupération des détails.')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchDetails()
  }, [fetchDetails])

  if (loading)
    return (
      <Box display='flex' justifyContent='center' alignItems='center' height='50vh'>
        <CircularProgress thickness={4} size={50} />
      </Box>
    )

  if (!data) return <Alert severity='error'>Règlement introuvable.</Alert>

  const formatMoney = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'

  return (
    <Box sx={{ p: { xs: 4, md: 6 } }}>
      {/* --- HEADER --- */}
      <Box display='flex' justifyContent='space-between' alignItems='center' mb={6}>
        <Button variant='tonal' color='secondary' startIcon={<ArrowLeft size={18} />} onClick={() => router.back()}>
          Retour à la liste
        </Button>
        <Box display='flex' gap={2}>
          <Chip label={`ID Cloud: ${data.idTictaac}`} variant='outlined' size='small' />
          <Chip label='Paiement Vérifié' color='success' variant='tonal' icon={<ShieldCheck size={14} />} />
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* --- COLONNE GAUCHE : RÉSUMÉ FINANCIER --- */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              height: '100%',
              borderTop: '4px solid',
              borderColor: data.type === 'CHEQUE' ? 'info.main' : 'success.main'
            }}
          >
            <CardContent sx={{ textAlign: 'center', pt: 8 }}>
              <Avatar
                variant='rounded'
                sx={{
                  width: 70,
                  height: 70,
                  mx: 'auto',
                  mb: 4,
                  bgcolor: data.type === 'CHEQUE' ? 'info.lightOpacity' : 'success.lightOpacity',
                  color: data.type === 'CHEQUE' ? 'info.main' : 'success.main'
                }}
              >
                {data.type === 'CHEQUE' ? <Landmark size={35} /> : <CreditCard size={35} />}
              </Avatar>

              <Typography variant='h4' sx={{ fontWeight: 800, mb: 1 }}>
                {formatMoney(data.montant || data.r_montant)}
              </Typography>
              <Typography variant='body2' color='text.secondary' gutterBottom>
                Montant Total Encaissé
              </Typography>

              <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
                <Chip label={data.type || data.r_type_reg} color='primary' variant='tonal' sx={{ fontWeight: 700 }} />
                <Chip label={data.r_source || 'Direct'} variant='outlined' size='small' />
              </Box>

              <Divider sx={{ my: 6 }} />

              <Stack spacing={3}>
                <Box display='flex' justifyContent='space-between'>
                  <Typography variant='caption' fontWeight='600'>
                    ID DOCUMENT
                  </Typography>
                  <Typography variant='body2' fontWeight='700'>
                    #{data.id_doc || data.iddoc}
                  </Typography>
                </Box>
                <Box display='flex' justifyContent='space-between'>
                  <Typography variant='caption' fontWeight='600'>
                    DATE
                  </Typography>
                  <Typography variant='body2'>
                    {new Date(data.date || data.r_date).toLocaleDateString('fr-FR')}
                  </Typography>
                </Box>
                <Box display='flex' justifyContent='space-between'>
                  <Typography variant='caption' fontWeight='600'>
                    HEURE
                  </Typography>
                  <Typography variant='body2'>{data.heure || data.r_heure}</Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* --- COLONNE DROITE : DÉTAILS AVANCÉS --- */}
        <Grid item xs={12} md={8}>
          <Stack spacing={6}>
            {/* BLOC CHÈQUE (Conditionnel) */}
            {(data.type === 'CHEQUE' || data.r_si_cheque_numero) && (
              <Card sx={{ bgcolor: 'info.lightOpacity', border: '1px dashed', borderColor: 'info.main' }}>
                <CardContent>
                  <Typography
                    variant='h6'
                    sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2, color: 'info.main' }}
                  >
                    <Landmark size={20} /> Informations du Chèque
                  </Typography>
                  <Grid container spacing={4}>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='caption' sx={{ display: 'block', mb: 0.5, fontWeight: 700 }}>
                        BANQUE ÉMETTRICE
                      </Typography>
                      <Typography variant='body1' fontWeight='800'>
                        {data.r_si_cheque_banque || data.banque || 'N/A'}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='caption' sx={{ display: 'block', mb: 0.5, fontWeight: 700 }}>
                        NUMÉRO DE CHÈQUE
                      </Typography>
                      <Typography variant='body1' sx={{ fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 700 }}>
                        {data.r_si_cheque_numero || data.num_cheque || 'N/A'}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Typography variant='caption' sx={{ display: 'block', mb: 0.5, fontWeight: 700 }}>
                        ÉCHÉANCE
                      </Typography>
                      <Chip
                        label={data.r_date_echience || data.date_echeance}
                        color='error'
                        variant='tonal'
                        icon={<CalendarDays size={14} />}
                        sx={{ fontWeight: 800 }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='caption' sx={{ display: 'block', mb: 0.5, fontWeight: 700 }}>
                        PROPRIÉTAIRE (AU NOM DE)
                      </Typography>
                      <Typography variant='body1'>{data.r_si_cheque_pour_nom || data.pour_nom || 'N/A'}</Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            )}

            {/* BLOC CLIENT */}
            <Card>
              <CardContent>
                <Typography variant='h6' sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <User size={20} color='#7367f0' /> Détails du Client
                </Typography>
                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6}>
                    <Box display='flex' alignItems='center' gap={3}>
                      <Avatar sx={{ bgcolor: 'primary.lightOpacity', color: 'primary.main' }}>
                        <UserCheck size={20} />
                      </Avatar>
                      <Box>
                        <Typography variant='caption' color='text.disabled'>
                          NOM COMPLET
                        </Typography>
                        <Typography variant='body1' fontWeight='700'>
                          {data.nom_clt || data.nom}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box display='flex' alignItems='center' gap={3}>
                      <Avatar sx={{ bgcolor: 'success.lightOpacity', color: 'success.main' }}>
                        <Phone size={20} />
                      </Avatar>
                      <Box>
                        <Typography variant='caption' color='text.disabled'>
                          CONTACT
                        </Typography>
                        <Typography variant='body1' fontWeight='700'>
                          {data.contact1 || 'N/A'}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Box display='flex' alignItems='flex-start' gap={3}>
                      <MapPin size={20} color='#ea5455' style={{ marginTop: 4 }} />
                      <Box>
                        <Typography variant='caption' color='text.disabled'>
                          ADRESSE DE LIVRAISON / VILLE
                        </Typography>
                        <Typography variant='body1'>{data.adresse}</Typography>
                        <Typography variant='body2' fontWeight='700' color='primary'>
                          {data.Ville?.toUpperCase()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* BLOC AUDIT / TECHNIQUE */}
            <Card>
              <CardContent>
                <Typography variant='h6' sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Info size={20} color='#ff9f43' /> Traçabilité Système
                </Typography>
                <Grid container spacing={4}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant='caption' color='text.disabled'>
                      CAISSIER / UTILISATEUR
                    </Typography>
                    <Typography variant='body2' fontWeight='600'>
                      {data.caissier || data.idutilisateur}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant='caption' color='text.disabled'>
                      APPLICATION SOURCE
                    </Typography>
                    <Typography variant='body2' sx={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
                      {data.source_doc || data.source}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant='caption' color='text.disabled'>
                      BOUTIQUE / DÉPÔT
                    </Typography>
                    <Typography variant='body2'>ID: {data.id_boutique || data.idBtq}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant='caption' color='text.disabled'>
                      ÉTAT DE CLÔTURE
                    </Typography>
                    <Box mt={1}>
                      <Chip
                        label={data.cloture ? 'Session Fermée' : 'Session En cours'}
                        size='small'
                        color={data.cloture ? 'secondary' : 'success'}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ReglementDetailView
