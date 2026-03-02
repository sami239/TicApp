'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import Table from '@mui/material/Table'
import TableRow from '@mui/material/TableRow'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import Typography from '@mui/material/Typography'
import TableContainer from '@mui/material/TableContainer'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import CircularProgress from '@mui/material/CircularProgress'
import Chip from '@mui/material/Chip'

// Icon Imports
import { Folder, Search, PackageSearch, ListFilter } from 'lucide-react'

// Action Import
import { fetchFamilles } from '@/app/server/actions/catalog'

const FamilleTable = () => {
  // --- States ---
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [familles, setFamilles] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    setMounted(true)
    const idBtq = localStorage.getItem('selected_idBtq')

    if (idBtq) loadData(idBtq)
  }, [])

  const loadData = async idBtq => {
    setLoading(true)
    const data = await fetchFamilles(idBtq)

    setFamilles(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  // Filtrage local
  const filteredFamilles = familles.filter(f => f.nom?.toLowerCase().includes(searchTerm.toLowerCase()))

  if (!mounted) return null

  return (
    <Box className='flex flex-col gap-6'>
      <Box className='flex justify-between items-center flex-wrap gap-4'>
        <Box>
          <Typography variant='h4'>📋 Liste des Familles</Typography>
          <Typography variant='body2' color='text.secondary'>
            Visualisation tabulaire des catégories d&apos;articles
          </Typography>
        </Box>

        <TextField
          size='small'
          placeholder='Chercher une catégorie...'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <Search size={18} />
              </InputAdornment>
            )
          }}
        />
      </Box>

      <Card>
        <TableContainer component={Paper} elevation={0}>
          <Table size='small'>
            <TableHead sx={{ bgcolor: 'action.hover' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Icone</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Nom de la Famille</TableCell>
                <TableCell align='center' sx={{ fontWeight: 600 }}>
                  Code Dépôt
                </TableCell>
                <TableCell align='center' sx={{ fontWeight: 600 }}>
                  Statut
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} align='center' sx={{ py: 10 }}>
                    <CircularProgress size={30} />
                  </TableCell>
                </TableRow>
              ) : filteredFamilles.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align='center' sx={{ py: 15 }}>
                    <Box sx={{ opacity: 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <PackageSearch size={48} />
                      <Typography sx={{ mt: 2 }}>Aucune famille de produits trouvée</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                filteredFamilles.map(row => (
                  <TableRow key={row._id} hover>
                    <TableCell sx={{ width: 80 }}>
                      <Avatar
                        variant='rounded'
                        sx={{ bgcolor: 'primary.lightOpacity', color: 'primary.main', width: 34, height: 34 }}
                      >
                        <Folder size={18} />
                      </Avatar>
                    </TableCell>

                    <TableCell>
                      <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {row.nom}
                      </Typography>
                    </TableCell>

                    <TableCell align='center'>
                      <Typography variant='body2' sx={{ fontFamily: 'monospace' }}>
                        {row.idDepot}
                      </Typography>
                    </TableCell>

                    <TableCell align='center'>
                      <Chip
                        label='Synchronisé'
                        color='success'
                        size='small'
                        variant='tonal'
                        icon={<ListFilter size={14} />}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  )
}

export default FamilleTable
