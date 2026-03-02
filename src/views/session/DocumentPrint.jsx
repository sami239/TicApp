'use client'

import { forwardRef } from 'react'

import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Divider
} from '@mui/material'

const DocumentPrint = forwardRef(({ bon }, ref) => {
  // Récupération du profil depuis le localStorage
  const stored = typeof window !== 'undefined' ? localStorage.getItem('tic_user_data') : null
  const profile = stored ? JSON.parse(stored).profile_info : {}

  if (!bon) return null

  // Calcul par famille
  const familyTotals = bon.items?.reduce((acc, item) => {
    const fam = item.famille || 'Général'

    acc[fam] = (acc[fam] || 0) + item.qte

    return acc
  }, {})

  return (
    <Box
      ref={ref}
      className='print-container'
      sx={{
        p: 12,
        bgcolor: 'white',
        color: 'black',
        width: '21cm',
        minHeight: '29.7cm',
        '& *': { color: 'black !important' } // Force le texte en noir pour l'imprimante
      }}
    >
      {/* --- HEADER STYLE VUEXY --- */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 8 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            {/* Logo ou Nom de l'entreprise */}
            <Typography variant='h4' sx={{ fontWeight: 700, color: 'primary.main', textTransform: 'uppercase' }}>
              {profile.profile_name || 'VOTRE ENTREPRISE'}
            </Typography>
          </Box>
          <Typography variant='body2'>
            Matricule Fiscal: <strong>{profile.mf}</strong>
          </Typography>
          <Typography variant='body2'>Adresse: {profile.adresse}</Typography>
          <Typography variant='body2'>Contact: {profile.contact}</Typography>
        </Box>

        <Box sx={{ textAlign: 'right' }}>
          <Typography variant='h3' sx={{ fontWeight: 700, mb: 1, textTransform: 'uppercase' }}>
            {bon.type}
          </Typography>
          <Typography variant='h6'>
            N°: <strong>{bon.numero}</strong>
          </Typography>
          <Typography variant='body2'>Date: {new Date(bon.createdAt).toLocaleDateString('fr-FR')}</Typography>
        </Box>
      </Box>

      {/* --- INFOS TRANSPORT --- */}
      <Grid container spacing={4} sx={{ mb: 6, p: 4, border: '1px solid #e0e0e0', borderRadius: '8px' }}>
        <Grid item xs={4}>
          <Typography variant='caption' sx={{ fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>
            Véhicule
          </Typography>
          <Typography variant='body2'>{bon.vehicle || '-'}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Typography variant='caption' sx={{ fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>
            Transporteur
          </Typography>
          <Typography variant='body2'>{bon.vendeur || '-'}</Typography>
        </Grid>
        <Grid item xs={4}>
          <Typography variant='caption' sx={{ fontWeight: 600, display: 'block', textTransform: 'uppercase' }}>
            Destination
          </Typography>
          <Typography variant='body2'>{bon.depotDestination || '-'}</Typography>
        </Grid>
      </Grid>

      {/* --- TABLEAU DES ARTICLES (Style Vuexy Clean) --- */}
      <TableContainer sx={{ border: '1px solid #e0e0e0', borderRadius: '8px', mb: 6 }}>
        <Table size='small'>
          <TableHead sx={{ bgcolor: '#f8f7fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>RÉF</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>DÉSIGNATION</TableCell>
              <TableCell align='center' sx={{ fontWeight: 700 }}>
                QTÉ
              </TableCell>
              <TableCell align='right' sx={{ fontWeight: 700 }}>
                P.U TTC
              </TableCell>
              <TableCell align='right' sx={{ fontWeight: 700 }}>
                TOTAL TTC
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bon.items?.map((item, index) => (
              <TableRow key={index} sx={{ '&:last-child td': { border: 0 } }}>
                <TableCell sx={{ fontSize: '0.75rem', fontFamily: 'monospace' }}>
                  {item.code || item.reference}
                </TableCell>
                <TableCell sx={{ fontSize: '0.8rem', fontWeight: 500 }}>{item.designation}</TableCell>
                <TableCell align='center' sx={{ fontWeight: 600 }}>
                  {item.qte}
                </TableCell>
                <TableCell align='right'>{parseFloat(item.pu_ttc || 0).toFixed(3)}</TableCell>
                <TableCell align='right' sx={{ fontWeight: 700 }}>
                  {parseFloat(item.total || 0).toFixed(3)}
                </TableCell>
              </TableRow>
            ))}
            {/* LIGNE DE TOTAL */}
            <TableRow sx={{ bgcolor: '#f8f7fa' }}>
              <TableCell colSpan={2} align='right' sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                Total Général
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: 800 }}>
                {bon.items?.reduce((s, i) => s + i.qte, 0)}
              </TableCell>
              <TableCell />
              <TableCell align='right' sx={{ fontWeight: 800, fontSize: '1rem', color: 'primary.main' }}>
                {parseFloat(bon.totalTTC || 0).toFixed(3)} DT
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* --- RÉCAP FAMILLES & SIGNATURE --- */}
      <Grid container spacing={10}>
        <Grid item xs={6}>
          <Typography variant='subtitle2' sx={{ mb: 2, fontWeight: 700, textDecoration: 'underline' }}>
            Quantités par Famille :
          </Typography>
          {Object.entries(familyTotals || {}).map(([name, qty]) => (
            <Box key={name} sx={{ display: 'flex', justifyContent: 'space-between', width: '200px', mb: 0.5 }}>
              <Typography variant='caption' sx={{ fontWeight: 600 }}>
                {name}:
              </Typography>
              <Typography variant='caption'>{qty}</Typography>
            </Box>
          ))}
        </Grid>
        <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box
            sx={{
              mt: 4,
              p: 6,
              border: '1px dashed #999',
              borderRadius: '8px',
              width: '100%',
              textAlign: 'center',
              minHeight: '100px'
            }}
          >
            <Typography variant='caption' sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
              Cachet et Signature
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* --- FOOTER FIXE --- */}
      <Box sx={{ position: 'absolute', bottom: '40px', left: '40px', right: '40px' }}>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', opacity: 0.7 }}>
          <Typography variant='caption'>Logiciel de Gestion TicTaac.pro</Typography>
          <Typography variant='caption'>Page 1 sur 1</Typography>
        </Box>
      </Box>

      {/* CSS CRUCIAL POUR L'IMPRESSION */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page { size: A4; margin: 0; }
          body { background: none; }
          .print-container { 
            position: absolute; 
            top: 0; 
            left: 0; 
            margin: 0; 
            padding: 1.5cm;
            box-shadow: none !important;
          }
          .MuiTabs-root, .MuiButton-root, .no-print { display: none !important; }
        }
      `
        }}
      />
    </Box>
  )
})

DocumentPrint.displayName = 'DocumentPrint'
export default DocumentPrint
