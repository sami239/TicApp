'use client'

import { forwardRef } from 'react'

import { Box, Typography } from '@mui/material'

const InventoryPrint = forwardRef(({ report, session, profile }, ref) => {
  if (!report || !session) return null

  // Date du jour pour le document
  const today = new Date().toLocaleDateString('fr-FR')

  // Simulation d'une date de validité (+15 jours)
  const validityDate = new Date()

  validityDate.setDate(validityDate.getDate() + 15)
  const formattedValidity = validityDate.toLocaleDateString('fr-FR')

  return (
    <Box
      ref={ref}
      sx={{
        p: '1.5cm',
        bgcolor: 'white',
        color: 'black',
        width: '21cm',
        minHeight: '29.7cm',
        fontFamily: '"Helvetica", "Arial", sans-serif'
      }}
    >
      {/* --- HEADER --- */}
      <Box display='flex' justifyContent='space-between' alignItems='flex-start' mb={2}>
        <Box sx={{ mt: 4 }}>
          <Typography variant='h6' fontWeight='900' sx={{ fontSize: '1.1rem' }}>
            {profile?.profile_name || 'ALLTEC DISTRIBUTION'}
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Typography sx={{ fontSize: '0.85rem' }}>
              <strong>M.F:</strong> {profile?.mf || 'N/A'}
            </Typography>
            <Typography sx={{ fontSize: '0.85rem' }}>
              <strong>ADRESSE:</strong> {profile?.adresse || ''}
            </Typography>
          </Box>
        </Box>

        {/* Bloc Numéro et Date encadré */}
        <Box
          sx={{
            border: '1.5px solid black',
            borderRadius: '15px',
            p: 2,
            textAlign: 'center',
            minWidth: '250px'
          }}
        >
          <Typography variant='h5' fontWeight='900' sx={{ letterSpacing: 1 }}>
            BON DE SORTIE
          </Typography>
          <Typography variant='h6' fontWeight='700'>
            NUMERO: {session.numero}
          </Typography>
          <Typography sx={{ fontSize: '0.9rem', fontWeight: 600 }}>DATE: {today}</Typography>
          <Typography sx={{ fontSize: '0.75rem' }}>VALABLE JUSQU&apos;AU: {formattedValidity}</Typography>
        </Box>
      </Box>

      {/* --- BARCODE PLACEHOLDER --- */}
      <Box display='flex' justifyContent='flex-end' mb={2} pr={4}>
        <Box
          sx={{
            height: '40px',
            width: '200px',
            bgcolor: 'white',
            borderBottom: '2px solid black',
            position: 'relative'
          }}
        >
          <Box sx={{ display: 'flex', gap: '2px', alignItems: 'flex-end', height: '100%' }}>
            {[1, 4, 2, 6, 1, 8, 3, 5, 2, 9, 4, 1, 6, 2].map((h, i) => (
              <Box key={i} sx={{ width: h % 2 === 0 ? '4px' : '2px', height: '30px', bgcolor: 'black' }} />
            ))}
          </Box>
        </Box>
      </Box>

      {/* --- INFOS TRANSPORT --- */}
      <Box
        sx={{
          border: '1.5px solid black',
          borderRadius: '10px',
          p: 1,
          mb: 2,
          display: 'grid',
          gridTemplateColumns: '1.5fr 1.5fr 1fr',
          gap: 1,
          fontSize: '0.75rem'
        }}
      >
        <Box>
          <Typography sx={{ fontSize: '0.75rem' }}>
            {/* Ajout du matricule à côté du véhicule */}
            <strong>VEHICULE:</strong> {session.vehicle?.marque_modele} ({session.vehicle?.plate || '-'})
          </Typography>
          <Typography sx={{ fontSize: '0.75rem' }}>
            <strong>DESTINATION:</strong> {session.idBtq || '-'}
          </Typography>
        </Box>
        <Box>
          <Typography sx={{ fontSize: '0.75rem' }}>
            {/* CHANGEMENT ICI : On utilise le nom du vendeur */}
            <strong>TRANSPORTEUR:</strong> {session.vendeur?.nom || session.caissier || '-'}
          </Typography>
          <Typography sx={{ fontSize: '0.75rem' }}>
            <strong>ORIGINE:</strong> DEPOT PRINCIPAL
          </Typography>
        </Box>
      </Box>

      {/* --- TABLEAU DES ARTICLES --- */}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          border: '1.5px solid black',
          fontSize: '0.8rem'
        }}
      >
        <thead>
          <tr style={{ backgroundColor: 'black', color: 'white' }}>
            <th style={{ border: '1px solid white', padding: '6px', width: '15%' }}>REF</th>
            <th style={{ border: '1px solid white', padding: '6px', textAlign: 'left', width: '40%' }}>DESIGNATION</th>
            <th style={{ border: '1px solid white', padding: '6px', width: '10%' }}>QTE</th>
            <th style={{ border: '1px solid white', padding: '6px', width: '15%' }}>P.VENTE</th>
            <th style={{ border: '1px solid white', padding: '6px', width: '10%' }}>VENDU</th>
            <th style={{ border: '1px solid white', padding: '6px', width: '10%' }}>RETOUR</th>
          </tr>
        </thead>
        <tbody>
          {report.map((item, i) => (
            <tr key={i} style={{ borderBottom: '1px solid black' }}>
              <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'center' }}>{item.reference}</td>
              <td style={{ borderRight: '1px solid black', padding: '4px' }}>{item.designation}</td>
              <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'center', fontWeight: 'bold' }}>
                {/* On s'assure de ne pas afficher de qte négative sur le bon de sortie physique */}
                {Math.max(0, item.stockFinal)}
              </td>
              <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'right' }}>
                {parseFloat(item.prixUnitaire).toFixed(3)}
              </td>
              <td style={{ borderRight: '1px solid black', padding: '4px' }}></td>
              <td style={{ padding: '4px' }}></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --- FOOTER : SIGNATURE ET INFOS --- */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 700 }}>Signature Réceptionnaire:</Typography>
          <Box sx={{ mt: 1, border: '1px solid #ccc', height: '60px', width: '200px' }}></Box>
        </Box>
        <Box sx={{ textAlign: 'right' }}>
          <Box sx={{ border: '1px solid black', p: 1, px: 4, borderRadius: '5px', display: 'inline-block' }}>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 800 }}>SIGNATURE ET CACHET</Typography>
          </Box>
        </Box>
      </Box>

      {/* BAS DE PAGE FIXE */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '1cm',
          left: '1.5cm',
          right: '1.5cm',
          borderTop: '2px solid black',
          pt: 1,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.7rem'
        }}
      >
        <Typography variant='caption'>
          <strong>ADRESSE:</strong> {profile?.adresse || 'N/A'}
        </Typography>
        <Typography variant='caption'>
          <strong>CONTACT:</strong> {profile?.contact || ''}
        </Typography>
        <Typography variant='caption'>1 / 1</Typography>
      </Box>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white !important; -webkit-print-color-adjust: exact; }
          .MuiBox-root { box-shadow: none !important; }
        }
      `
        }}
      />
    </Box>
  )
})

InventoryPrint.displayName = 'InventoryPrint'
export default InventoryPrint
