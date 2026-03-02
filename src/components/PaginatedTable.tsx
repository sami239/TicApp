// src/components/PaginatedTable.tsx
import { useState, useMemo } from 'react'

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  TableContainer,
  Paper,
  Box,
  Typography,
  Card,
  CircularProgress
} from '@mui/material'
import { PackageSearch } from 'lucide-react'

// Définir les props pour le composant
type PaginatedTableProps<T> = {
  data: T[]
  columns: { header: string; render: (row: T) => React.ReactNode; align?: 'left' | 'center' | 'right' }[]
  loading: boolean
  emptyMessage?: string
  rowsPerPageOptions?: number[]
}

const PaginatedTable = <T extends { _id: string }>({
  data,
  columns,
  loading,
  emptyMessage = "Aucun élément trouvé pour l'instant.",
  rowsPerPageOptions = [10, 25, 50]
}: PaginatedTableProps<T>) => {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageOptions[0])

  // Logique de pagination
  const paginatedData = useMemo(() => {
    return data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
  }, [data, page, rowsPerPage])

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  return (
    <Card>
      <TableContainer component={Paper} elevation={0}>
        <Table size='small'>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              {columns.map((col, index) => (
                <TableCell key={index} sx={{ fontWeight: 600 }} align={col.align || 'left'}>
                  {col.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length} align='center' sx={{ py: 10 }}>
                  <CircularProgress size={30} />
                </TableCell>
              </TableRow>
            ) : paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align='center' sx={{ py: 15 }}>
                  <Box sx={{ opacity: 0.5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <PackageSearch size={48} />
                    <Typography sx={{ mt: 2 }}>{emptyMessage}</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map(row => (
                <TableRow key={row._id} hover>
                  {columns.map((col, index) => (
                    <TableCell key={index} align={col.align || 'left'}>
                      {col.render(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination component */}
      {!loading && data.length > 0 && (
        <TablePagination
          rowsPerPageOptions={rowsPerPageOptions}
          component='div'
          count={data.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </Card>
  )
}

export default PaginatedTable
