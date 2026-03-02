'use client'

import React, { forwardRef } from 'react'

import { Box, Typography } from '@mui/material'

const InventoryPrint = forwardRef(({ report, session, profile }, ref) => {
  if (!report || !session) return null

  return (
    <Box
      ref={ref}
      sx={{ p: 10, bgcolor: 'white', color: 'black', width: '21cm', minHeight: '29.7cm', fontFamily: 'Arial' }}
    >
      {/* HEADER : Infos Entreprise */}
      <Box display='flex' justifyContent='space-between' mb={6}>
        <Box>
          <Typography variant='h6' fontWeight='800'>
            {profile?.profile_name?.toUpperCase()}
          </Typography>
          <Typography variant='body2'>M.F: {profile?.mf}</Typography>
          <Typography variant='body2'>ADRESSE: {profile?.adresse}</Typography>
        </Box>
        <Box textAlign='right' sx={{ border: '2px solid black', p: 2, borderRadius: '10px', minWidth: '200px' }}>
          <Typography variant='h5' fontWeight='900'>
            SESSION
          </Typography>
          <Typography variant='body1' fontWeight='700'>
            NUMERO: {session.numero}
          </Typography>
          <Typography variant='body2'>DATE: {new Date().toLocaleDateString('fr-FR')}</Typography>
        </Box>
      </Box>

      {/* INFOS SESSION */}
      <Box sx={{ mb: 4, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, border: '1px solid black', p: 2 }}>
        <Box>
          <Typography variant='caption' fontWeight='700'>
            VENDEUR / CAISSIER:
          </Typography>
          <Typography variant='body2'>{session.vendeur?.nom || '-'}</Typography>
          <Typography variant='caption' fontWeight='700'>
            DEPOT SOURCE:
          </Typography>
          <Typography variant='body2'>{session.idBtq || '-'}</Typography>
        </Box>
        <Box>
          <Typography variant='caption' fontWeight='700'>
            STATUS:
          </Typography>
          <Typography variant='body2'>{session.status}</Typography>
          <Typography variant='caption' fontWeight='700'>
            DATE OUVERTURE:
          </Typography>
          <Typography variant='body2'>{new Date(session.date_ouverture).toLocaleString()}</Typography>
        </Box>
      </Box>

      {/* TABLEAU D'INVENTAIRE */}
      <Box sx={{ mt: 2, border: '1.5px solid black' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
          <thead>
            <tr style={{ borderBottom: '1.5px solid black', backgroundColor: '#f0f0f0' }}>
              <th style={{ borderRight: '1px solid black', padding: '5px' }}>REF</th>
              <th style={{ borderRight: '1px solid black', padding: '5px', textAlign: 'left' }}>DESIGNATION</th>
              <th style={{ borderRight: '1px solid black', padding: '5px' }}>INITIAL</th>
              <th style={{ borderRight: '1px solid black', padding: '5px' }}>VENDU</th>
              <th style={{ borderRight: '1px solid black', padding: '5px' }}>BRI</th>
              <th style={{ padding: '5px' }}>FINAL</th>
            </tr>
          </thead>
          <tbody>
            {report.map((item, i) => (
              <tr key={i} style={{ borderBottom: '1px solid black' }}>
                <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'center' }}>
                  {item.reference}
                </td>
                <td style={{ borderRight: '1px solid black', padding: '4px' }}>{item.designation}</td>
                <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'center' }}>
                  {item.stockInitial}
                </td>
                <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'center', color: 'red' }}>
                  {item.qteVendue}
                </td>
                <td style={{ borderRight: '1px solid black', padding: '4px', textAlign: 'center' }}>
                  {item.totalQteBRI}
                </td>
                <td style={{ padding: '4px', textAlign: 'center', fontWeight: 'bold' }}>{item.stockFinal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      {/* SIGNATURES */}
      <Box display='flex' justifyContent='flex-end' mt={10}>
        <Box sx={{ border: '1px solid black', p: 4, width: '250px', textAlign: 'center' }}>
          <Typography variant='caption' fontWeight='700'>
            SIGNATURE ET CACHET RESPONSABLE
          </Typography>
          <Box sx={{ height: '60px' }}></Box>
        </Box>
      </Box>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page { size: A4; margin: 1cm; }
          body { background: white !important; }
        }
      `
        }}
      />
    </Box>
  )
})

InventoryPrint.displayName = 'InventoryPrint'
export default InventoryPrint
