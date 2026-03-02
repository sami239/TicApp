'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import Box from '@mui/material/Box'

// Icon Imports
import { ArrowDownRight, PackageSearch } from 'lucide-react'

// --- TypeScript Interfaces ---
interface StockItem {
  _id?: string
  refart?: string
  designation?: string
  actuel?: number
  initial?: number
}

interface StockDataTableProps {
  data?: StockItem[]
}

const StockDataTable = ({ data = [] }: StockDataTableProps) => {
  // --- Hydration Fix ---
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // --- Logic: Health Status Calculation ---
  // Parameters explicitly typed as number to fix "any type" error
  const getStatus = (actuel: number, initial: number) => {
    const safeInitial = initial > 0 ? initial : 1
    const p = Math.min(Math.max((actuel / safeInitial) * 100, 0), 100)

    if (actuel <= 0) return { label: 'Rupture', color: 'error' as const, val: 0 }
    if (p < 20) return { label: 'Critique', color: 'warning' as const, val: p }

    return { label: 'Correct', color: 'success' as const, val: p }
  }

  // Prevent rendering on server to avoid hydration mismatch (removeChild error)
  if (!isMounted) return null

  return (
    <TableContainer component={Paper} elevation={0} variant='outlined'>
      <Table size='small'>
        <TableHead sx={{ bgcolor: 'action.hover' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 600 }}>Article / Référence</TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Initial
            </TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Sorties
            </TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Actuel
            </TableCell>
            <TableCell sx={{ width: 180, fontWeight: 600 }}>Niveau</TableCell>
            <TableCell align='center' sx={{ fontWeight: 600 }}>
              Statut
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align='center' sx={{ py: 15 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.5 }}>
                  <PackageSearch size={40} />
                  <Typography sx={{ mt: 2 }}>Aucun article trouvé dans l&apos;inventaire</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => {
              // Ensure we are working with numbers to prevent NaN
              const stockActuel = Number(row.actuel ?? 0)
              const stockInitial = Number(row.initial ?? 0)
              const status = getStatus(stockActuel, stockInitial)
              const sorties = Math.max(0, stockInitial - stockActuel)

              return (
                <TableRow
                  key={row._id || row.refart || index}
                  hover
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  {/* Article & Designation */}
                  <TableCell>
                    <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {row.designation || 'Sans nom'}
                    </Typography>
                    <Typography variant='caption' color='text.secondary' sx={{ display: 'block' }}>
                      {row.refart || 'N/A'}
                    </Typography>
                  </TableCell>

                  {/* Stock Initial */}
                  <TableCell align='center'>
                    <Typography variant='body2' sx={{ fontWeight: 500 }}>
                      {stockInitial}
                    </Typography>
                  </TableCell>

                  {/* Sorties (BS) */}
                  <TableCell align='center'>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                        color: sorties > 0 ? 'error.main' : 'text.disabled'
                      }}
                    >
                      <ArrowDownRight size={14} />
                      <Typography variant='body2' color='inherit' sx={{ fontWeight: 500 }}>
                        {sorties}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Stock Actuel */}
                  <TableCell align='center'>
                    <Typography variant='subtitle2' sx={{ fontWeight: 700, color: `${status.color}.main` }}>
                      {stockActuel}
                    </Typography>
                  </TableCell>

                  {/* Visual Progress Level */}
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <LinearProgress
                        variant='determinate'
                        value={status.val}
                        color={status.color}
                        sx={{
                          flex: 1,
                          height: 6,
                          borderRadius: 3,
                          bgcolor: 'action.selected',
                          '& .MuiLinearProgress-bar': { borderRadius: 3 }
                        }}
                      />
                      <Typography variant='caption' sx={{ fontWeight: 600, minWidth: '30px', color: 'text.primary' }}>
                        {Math.round(status.val)}%
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Status Badge */}
                  <TableCell align='center'>
                    <Chip
                      label={status.label}
                      color={status.color}
                      size='small'
                      variant='tonal'
                      sx={{
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        fontSize: '0.65rem',
                        height: '24px'
                      }}
                    />
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default StockDataTable
