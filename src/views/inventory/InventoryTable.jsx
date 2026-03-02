'use client'

import { useState } from 'react'

// MUI Imports
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import Chip from '@mui/material/Chip'
import Tooltip from '@mui/material/Tooltip'
import Box from '@mui/material/Box'

// Icon Imports
import { Save, CheckCircle2 } from 'lucide-react'

// Actions Import
import { adjustStock } from '@/app/server/actions/inventory'

const InventoryTable = ({ data = [], idBtq, onRefresh, showToast }) => {
  // --- État pour stocker les saisies manuelles ---
  const [inputs, setInputs] = useState({})

  const handleInputChange = (refart, val) => {
    setInputs({ ...inputs, [refart]: val })
  }

  const handleSaveLine = async refart => {
    const newQty = inputs[refart]

    // Sécurité : Ne rien faire si le champ est vide
    if (newQty === undefined || newQty === '') return

    try {
      const res = await adjustStock({
        refart,
        idBtq,
        newQty: parseInt(newQty, 10)
      })

      if (res.success) {
        // Notification de succès
        showToast(`Mise à jour réussie pour l'article ${refart}`, 'success')

        onRefresh() // Rafraîchir la liste globale (Stock Système)

        // Nettoyer le champ de saisie de cette ligne
        const newInputs = { ...inputs }

        delete newInputs[refart]
        setInputs(newInputs)
      } else {
        // Notification d'erreur venant du backend
        showToast(res.message || 'Erreur lors de la mise à jour', 'error')
      }
    } catch (error) {
      showToast('Erreur de connexion au serveur', 'error')
    }
  }

  return (
    <TableContainer component={Paper} elevation={0} variant='outlined'>
      <Table size='small'>
        <TableHead sx={{ bgcolor: 'action.hover' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 600 }}>Désignation / Réf</TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Stock Système
            </TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Stock Réel Physique
            </TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Écart
            </TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => {
            const systemQty = row.actuel || 0

            // Calcul de la quantité physique (saisie ou système par défaut)
            const physicalQty = inputs[row.refart] !== undefined ? parseInt(inputs[row.refart], 10) : systemQty

            // Calcul de l'écart
            const gap = isNaN(physicalQty) ? 0 : physicalQty - systemQty

            return (
              <TableRow key={row.refart || index} hover>
                {/* Désignation */}
                <TableCell>
                  <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                    {row.designation}
                  </Typography>
                  <Typography variant='caption' color='text.disabled'>
                    {row.refart}
                  </Typography>
                </TableCell>

                {/* Stock Système (ce qui est en base) */}
                <TableCell align='center'>
                  <Typography variant='subtitle1' sx={{ fontWeight: 'bold' }}>
                    {systemQty}
                  </Typography>
                </TableCell>

                {/* Stock Réel (Champ de saisie) */}
                <TableCell align='center'>
                  <TextField
                    type='number'
                    size='small'
                    placeholder={systemQty.toString()}
                    value={inputs[row.refart] ?? ''}
                    onChange={e => handleInputChange(row.refart, e.target.value)}
                    sx={{
                      width: 100,
                      '& input': { textAlign: 'center', fontWeight: 'bold' }
                    }}
                  />
                </TableCell>

                {/* Écart visuel */}
                <TableCell align='center'>
                  {gap !== 0 ? (
                    <Chip
                      label={gap > 0 ? `+${gap}` : gap}
                      color={gap > 0 ? 'success' : 'error'}
                      size='small'
                      variant='tonal'
                      sx={{ fontWeight: 'bold', minWidth: 45 }}
                    />
                  ) : (
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      <CheckCircle2 size={18} className='text-success' style={{ opacity: 0.5 }} />
                    </Box>
                  )}
                </TableCell>

                {/* Bouton de sauvegarde */}
                <TableCell align='center'>
                  <Tooltip title='Valider la correction'>
                    {/* Le <span> permet au Tooltip de fonctionner quand le bouton est désactivé */}
                    <span>
                      <IconButton
                        color='primary'
                        disabled={inputs[row.refart] === undefined || inputs[row.refart] === ''}
                        onClick={() => handleSaveLine(row.refart)}
                      >
                        <Save size={20} />
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default InventoryTable
