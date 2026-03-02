'use client'
import { useState, Fragment, useRef } from 'react'

// Third-party Imports
import { useReactToPrint } from 'react-to-print'

// MUI Imports
import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Typography,
  IconButton,
  Box,
  Collapse,
  Grid,
  Tooltip
} from '@mui/material'

// Icons
import { ChevronDown, ChevronUp, Truck, Edit, Package, MapPin, Clock, Printer } from 'lucide-react'

// Import du composant de design d'impression
import DocumentPrint from './DocumentPrint'

const SessionTransactions = ({ bons, onEdit, isLocked }) => {
  const [expandedRows, setExpandedRows] = useState({})

  // États pour l'impression
  const [selectedBonForPrint, setSelectedBonForPrint] = useState(null)

  
  const contentRef = useRef(null)

  
  const handlePrint = useReactToPrint({
    contentRef, 
    onAfterPrint: () => setSelectedBonForPrint(null)
  })

  // 3. Déclencheur d'impression
  const onPrintClick = bon => {
    setSelectedBonForPrint(bon)

   
    setTimeout(() => {
      handlePrint()
    }, 150)
  }

  const handleRowClick = bonId => {
    setExpandedRows(prev => ({
      ...prev,
      [bonId]: !prev[bonId]
    }))
  }

  const formatMoney = val =>
    parseFloat(val || 0).toLocaleString('fr-TN', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    }) + ' DT'

  if (!bons || bons.length === 0) {
    return (
      <Card sx={{ p: 10, textAlign: 'center', border: '1px dashed', borderColor: 'divider' }}>
        <Package size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
        <Typography color='text.secondary'>Aucune transaction enregistrée pour cette session.</Typography>
      </Card>
    )
  }

  const getStatusConfig = type => {
    switch (type) {
      case 'Bon de Sortie':
        return { label: 'SORTIE', color: 'primary' }
      case 'Bon de Retour':
        return { label: 'RETOUR', color: 'warning' }
      case 'Bon de Retour Inventaire':
        return { label: 'RETOUR INV.', color: 'error' }
      default:
        return { label: type, color: 'default' }
    }
  }

  return (
    <Card shadow='none' sx={{ border: '1px solid', borderColor: 'divider' }}>
      <TableContainer>
        <Table size='small'>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell sx={{ width: 40 }} />
              <TableCell sx={{ fontWeight: '800', py: 3 }}>RÉFÉRENCE / HEURE</TableCell>
              <TableCell sx={{ fontWeight: '800' }}>TYPE</TableCell>
              <TableCell sx={{ fontWeight: '800' }}>DESTINATION</TableCell>
              <TableCell sx={{ fontWeight: '800' }}>LOGISTIQUE</TableCell>
              <TableCell align='right' sx={{ fontWeight: '800' }}>
                TOTAL TTC
              </TableCell>
              <TableCell align='center' sx={{ fontWeight: '800' }}>
                ACTIONS
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bons.map(bon => {
              const status = getStatusConfig(bon.type)
              const isExpanded = expandedRows[bon._id]

              return (
                <Fragment key={bon._id}>
                  {/* --- LIGNE PRINCIPALE --- */}
                  <TableRow hover selected={isExpanded}>
                    <TableCell>
                      <IconButton size='small' onClick={() => handleRowClick(bon._id)}>
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </IconButton>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2' fontWeight='700' color='primary'>
                        {bon.numero}
                      </Typography>
                      <Box display='flex' alignItems='center' gap={1} color='text.secondary'>
                        <Clock size={12} />
                        <Typography variant='caption'>{new Date(bon.createdAt).toLocaleTimeString('fr-FR')}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={status.label}
                        color={status.color}
                        size='small'
                        variant='tonal'
                        sx={{ fontWeight: 'bold', fontSize: '0.65rem' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box display='flex' alignItems='center' gap={1}>
                        <MapPin size={14} color='#7367f0' />
                        <Typography variant='body2'>{bon.depotDestination || '-'}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant='body2' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Truck size={14} /> {bon.vehicle || '-'}
                      </Typography>
                    </TableCell>
                    <TableCell align='right'>
                      <Typography fontWeight='800' color='text.primary'>
                        {formatMoney(bon.totalTTC)}
                      </Typography>
                    </TableCell>
                    <TableCell align='center'>
                      <Box display='flex' justifyContent='center' gap={2}>
                        {/* --- BOUTON IMPRIMER --- */}
                        <Tooltip title='Imprimer le document'>
                          <IconButton
                            color='info'
                            size='small'
                            onClick={() => onPrintClick(bon)}
                            sx={{ bgcolor: 'info.lightOpacity' }}
                          >
                            <Printer size={16} />
                          </IconButton>
                        </Tooltip>

                        {/* --- BOUTON MODIFIER --- */}
                        <Tooltip title={isLocked ? 'Session clôturée' : 'Modifier'}>
                          <span>
                            <IconButton
                              color='warning'
                              size='small'
                              onClick={() => onEdit(bon)}
                              disabled={isLocked}
                              sx={{ bgcolor: 'warning.lightOpacity' }}
                            >
                              <Edit size={16} />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>

                  {/* --- SECTION DÉTAILLÉE (COLLAPSE) --- */}
                  <TableRow>
                    <TableCell colSpan={7} sx={{ p: 0 }}>
                      <Collapse in={isExpanded} timeout='auto' unmountOnExit>
                        <Box sx={{ p: 6, bgcolor: 'action.hover' }}>
                          {/* ... le contenu détaillé reste identique ... */}
                          <Typography variant='subtitle2' fontWeight='700' sx={{ mb: 4 }}>
                            Détails du document
                          </Typography>
                          {/* (Copiez ici votre Grid container existant pour les Cards et Articles) */}
                          <Grid container spacing={6}>
                            {/* ... vos cartes ... */}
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

      {/* --- ZONE D'IMPRESSION --- */}
      {/* 
          IMPORTANT : 
          1. On utilise une div wrapper pour attacher la ref.
          2. On cache la zone visuellement mais on la garde disponible pour l'imprimante.
      */}
      <div style={{ display: 'none' }}>
        <div ref={contentRef}>{selectedBonForPrint && <DocumentPrint bon={selectedBonForPrint} />}</div>
      </div>
    </Card>
  )
}

export default SessionTransactions
