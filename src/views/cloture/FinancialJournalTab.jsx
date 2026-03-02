'use client'

import { useState, useEffect, Fragment } from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  Typography,
  Box,
  Chip,
  CircularProgress,
  IconButton,
  Collapse,
  Grid,
  Avatar
} from '@mui/material'

// Icons
import { ChevronDown, ChevronUp, User, Clock, AlertCircle, ArrowRightLeft } from 'lucide-react'

const FinancialJournalTab = ({ idGlobal }) => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedRow, setExpandedRow] = useState(null) // État pour la ligne dépliée

  useEffect(() => {
    fetch(`http://localhost:5000/api/session/transactions-history/${idGlobal}`)
      .then(res => res.json())
      .then(json => {
        setTransactions(json.data || [])
        setLoading(false)
      })
  }, [idGlobal])

  const formatM = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 }) + ' DT'

  if (loading)
    return (
      <Box display='flex' justifyContent='center' p={10}>
        <CircularProgress />
      </Box>
    )

  return (
    <Card>
      <TableContainer>
        <Table size='small'>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell width={40} />
              <TableCell sx={{ fontWeight: 800 }}>N° TRANS / DATE</TableCell>
              <TableCell sx={{ fontWeight: 800 }}>LIBELLÉ / DOC</TableCell>
              <TableCell sx={{ fontWeight: 800 }}>COMPTE</TableCell>
              <TableCell align='right' sx={{ fontWeight: 800 }}>
                ATTENDU
              </TableCell>
              <TableCell align='right' sx={{ fontWeight: 800 }}>
                RÉEL
              </TableCell>
              <TableCell align='right' sx={{ fontWeight: 800 }}>
                ÉCART
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map(t => {
              const isExpanded = expandedRow === t._id

              return (
                <Fragment key={t._id}>
                  <TableRow hover sx={{ '& > *': { borderBottom: 'unset' } }}>
                    <TableCell>
                      <IconButton size='small' onClick={() => setExpandedRow(isExpanded ? null : t._id)}>
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </IconButton>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2' fontWeight='bold' color='primary'>
                        {t.num}
                      </Typography>
                      <Typography variant='caption'>{new Date(t.date_transaction).toLocaleDateString()}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2' fontWeight='600'>
                        {t.libelle}
                      </Typography>
                      <Typography variant='caption'>Doc: #{t.id_doc}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={t.compte_nom} size='small' variant='tonal' color='secondary' />
                    </TableCell>
                    <TableCell align='right'>{formatM(t.montant_attendu)}</TableCell>
                    <TableCell align='right' sx={{ fontWeight: 700 }}>
                      {formatM(t.montant_reel)}
                    </TableCell>
                    <TableCell align='right'>
                      <Chip
                        label={formatM(t.ecart)}
                        size='small'
                        color={t.ecart === 0 ? 'success' : 'error'}
                        variant={t.ecart === 0 ? 'tonal' : 'filled'}
                        sx={{ fontWeight: 'bold' }}
                      />
                    </TableCell>
                  </TableRow>

                  {/* --- SECTION DÉTAILLÉE --- */}
                  <TableRow>
                    <TableCell colSpan={7} sx={{ p: 0 }}>
                      <Collapse in={isExpanded} timeout='auto' unmountOnExit>
                        <Box sx={{ p: 4, bgcolor: 'action.hover', mx: 2, mb: 2, borderRadius: 1 }}>
                          <Grid container spacing={4}>
                            {/* Colonne 1: Audit & Utilisateur */}
                            <Grid item xs={12} md={4}>
                              <Box display='flex' alignItems='center' gap={3} mb={2}>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                                  <User size={18} />
                                </Avatar>
                                <Typography variant='subtitle2' fontWeight='700'>
                                  Validé par
                                </Typography>
                              </Box>
                              <Typography variant='body2' sx={{ ml: 11 }}>
                                Agent ID: <strong>{t.id_user}</strong>
                              </Typography>
                              <Typography variant='body2' sx={{ ml: 11 }} display='flex' alignItems='center' gap={1}>
                                <Clock size={14} /> {new Date(t.date_transaction).toLocaleTimeString()}
                              </Typography>
                            </Grid>

                            {/* Colonne 2: Technique & Source */}
                            <Grid item xs={12} md={4}>
                              <Box display='flex' alignItems='center' gap={3} mb={2}>
                                <Avatar sx={{ bgcolor: 'info.main', width: 32, height: 32 }}>
                                  <ArrowRightLeft size={18} />
                                </Avatar>
                                <Typography variant='subtitle2' fontWeight='700'>
                                  Origine technique
                                </Typography>
                              </Box>
                              <Typography variant='body2' sx={{ ml: 11 }}>
                                Tirbiha ID: <code>{t.tirbihaId}</code>
                              </Typography>
                              <Typography variant='body2' sx={{ ml: 11 }}>
                                Mode: <strong>{t.mode_paiement}</strong>
                              </Typography>
                            </Grid>

                            {/* Colonne 3: Analyse de l'Écart */}
                            <Grid item xs={12} md={4}>
                              <Box display='flex' alignItems='center' gap={3} mb={2}>
                                <Avatar
                                  sx={{ bgcolor: t.ecart === 0 ? 'success.main' : 'error.main', width: 32, height: 32 }}
                                >
                                  <AlertCircle size={18} />
                                </Avatar>
                                <Typography variant='subtitle2' fontWeight='700'>
                                  Observation
                                </Typography>
                              </Box>
                              <Box sx={{ ml: 11 }}>
                                {t.ecart === 0 ? (
                                  <Typography variant='body2' color='success.main'>
                                    Transaction conforme au centime près.
                                  </Typography>
                                ) : (
                                  <Typography variant='body2' color='error.main'>
                                    Écart de {formatM(t.ecart)} détecté lors de la clôture manuelle.
                                  </Typography>
                                )}
                              </Box>
                            </Grid>
                          </Grid>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </Fragment>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}

export default FinancialJournalTab
