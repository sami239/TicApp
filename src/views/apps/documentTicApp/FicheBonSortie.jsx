'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Divider,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Button,
  Box,
  CircularProgress
} from '@mui/material'

// Icons
import { Printer, Edit, ArrowLeft, Truck, Warehouse, Calendar } from 'lucide-react'

const DeliveryNoteView = ({ id, onBack, onEdit }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  // 1. Charger les données depuis le backend Node.js
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/bonsortie/${id}`)
        .then(res => res.json())
        .then(json => {
          setData(json)
          setLoading(false)
        })
        .catch(err => console.error('Erreur:', err))
    }
  }, [id])

  // Fonction pour imprimer
  const handlePrint = () => {
    window.print()
  }

  if (loading) {
    return (
      <Box className='flex justify-center p-10'>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Grid container spacing={6}>
      {/* BARRE D'ACTIONS HAUTE */}
      <Grid item xs={12} className='flex justify-between items-center no-print'>
        <Button startIcon={<ArrowLeft size={18} />} onClick={onBack}>
          Retour
        </Button>
        <Box className='flex gap-3'>
          <Button variant='outlined' color='secondary' startIcon={<Edit size={18} />} onClick={() => onEdit(id)}>
            Modifier
          </Button>
          <Button variant='contained' startIcon={<Printer size={18} />} onClick={handlePrint}>
            Imprimer
          </Button>
        </Box>
      </Grid>

      {/* CORPS DU DOCUMENT */}
      <Grid item xs={12}>
        <Card id='printable-area'>
          <CardContent className='p-10'>
            {/* EN-TÊTE LOGO / NUMÉRO */}
            <Box className='flex justify-between items-start mbe-10'>
              <Box>
                <Typography variant='h4' color='primary' className='font-bold'>
                  BON DE SORTIE
                </Typography>
                <Typography variant='h6'>N° {data.numero}</Typography>
              </Box>
              <Box className='text-right'>
                <Box className='flex items-center justify-end gap-2'>
                  <Calendar size={16} />
                  <Typography>
                    Date: <strong>{data.date}</strong>
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Divider className='mbe-6' />

            {/* INFOS LOGISTIQUES */}
            <Grid container spacing={6} className='mbe-10'>
              <Grid item xs={12} sm={6}>
                <Typography variant='subtitle2' color='text.secondary' className='uppercase mbe-2'>
                  Informations Transport
                </Typography>
                <Box className='flex flex-col gap-1'>
                  <Box className='flex items-center gap-2'>
                    <Truck size={16} className='text-secondary' />
                    <Typography>
                      Transporteur: <strong>{data.transporter || 'Non spécifié'}</strong>
                    </Typography>
                  </Box>
                  <Box className='flex items-center gap-2'>
                    <Typography>
                      Véhicule: <strong>{data.vehicle || 'Non spécifié'}</strong>
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant='subtitle2' color='text.secondary' className='uppercase mbe-2'>
                  Mouvement de Stock
                </Typography>
                <Box className='flex flex-col gap-1'>
                  <Box className='flex items-center gap-2'>
                    <Warehouse size={16} className='text-primary' />
                    <Typography>
                      De: <strong>{data.depotSource}</strong>
                    </Typography>
                  </Box>
                  <Box className='flex items-center gap-2'>
                    <ArrowLeft size={16} style={{ transform: 'rotate(180deg)' }} />
                    <Typography>
                      Vers: <strong>{data.depotDestination}</strong>
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            {/* TABLEAU DES ARTICLES */}
            <TableContainer component={Paper} variant='outlined' className='mbe-6'>
              <Table>
                <TableHead sx={{ bgcolor: 'action.hover' }}>
                  <TableRow>
                    <TableCell>Code</TableCell>
                    <TableCell>Désignation</TableCell>
                    <TableCell align='right'>Qté</TableCell>
                    <TableCell align='right'>P.U TTC</TableCell>
                    <TableCell align='right'>Remise</TableCell>
                    <TableCell align='right'>Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.items?.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.code}</TableCell>
                      <TableCell>{item.designation}</TableCell>
                      <TableCell align='right'>{item.qte}</TableCell>
                      <TableCell align='right'>{parseFloat(item.pu_ttc).toFixed(3)}</TableCell>
                      <TableCell align='right'>{parseFloat(item.remise || 0).toFixed(3)}</TableCell>
                      <TableCell align='right' className='font-bold'>
                        {parseFloat(item.total).toFixed(3)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* TOTAL ET OBSERVATIONS */}
            <Grid container spacing={6}>
              <Grid item xs={12} sm={7}>
                <Typography variant='subtitle2' className='mbe-2'>
                  Observations:
                </Typography>
                <Typography variant='body2' className='italic text-gray-600'>
                  {data.observation || 'Aucune observation particulière pour ce transfert.'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={5}>
                <Box className='p-4 rounded bg-actionHover'>
                  <Box className='flex justify-between mbe-2'>
                    <Typography>Total HT:</Typography>
                    <Typography>{(data.totalTTC * 0.81).toFixed(3)} TND</Typography>
                  </Box>
                  <Box className='flex justify-between mbe-2'>
                    <Typography>TVA (19%):</Typography>
                    <Typography>{(data.totalTTC * 0.19).toFixed(3)} TND</Typography>
                  </Box>
                  <Divider className='mbe-2' />
                  <Box className='flex justify-between'>
                    <Typography variant='h5'>TOTAL TTC:</Typography>
                    <Typography variant='h5' color='primary' className='font-bold'>
                      {parseFloat(data.totalTTC).toFixed(3)} TND
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            {/* SIGNATURES (Pour l'impression) */}
            <Box className='mt-20 flex justify-between px-10 hidden-on-screen'>
              <Typography className='border-t pt-2 w-40 text-center'>Le Magasinier</Typography>
              <Typography className='border-t pt-2 w-40 text-center'>Le Chauffeur</Typography>
              <Typography className='border-t pt-2 w-40 text-center'>Réceptionnaire</Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* CSS pour l'impression propre */}
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .hidden-on-screen {
            display: flex !important;
          }
          body {
            background: white !important;
          }
          .MuiCard-root {
            box-shadow: none !important;
            border: none !important;
          }
        }
        .hidden-on-screen {
          display: none;
        }
      `}</style>
    </Grid>
  )
}

export default DeliveryNoteView
