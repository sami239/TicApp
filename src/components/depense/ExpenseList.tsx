'use client'

// React Imports
import React, { useState, useMemo } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'

import Chip from '@mui/material/Chip'

import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TablePagination from '@mui/material/TablePagination'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@/components/TablePaginationComponent'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

// Types
import type { ExpenseType } from '../../app/[lang]/(dashboard)/(private)/dashboards/deponse/page'

interface ExpenseListProps {
  expenses: ExpenseType[]
  onEdit: (expense: ExpenseType) => void
  onView: (expense: ExpenseType) => void
  onDelete: (expenseId: string) => void
  onToggleStatus: (expenseId: string) => void
  onCreate: () => void
  t: (key: string, params?: Record<string, any>) => string
}

const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
  onCreate,
  t
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [typeFilter, setTypeFilter] = useState<'all' | string>('all')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // Get unique expense types for filter
  const expenseTypes = useMemo(() => {
    const types = expenses.map(expense => expense.type).filter(Boolean)

    return [...new Set(types)]
  }, [expenses])

  // Filter expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const matchesSearch =
        expense.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.justification.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.observation.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'all' || expense.status === statusFilter
      const matchesType = typeFilter === 'all' || expense.type === typeFilter

      return matchesSearch && matchesStatus && matchesType
    })
  }, [expenses, searchTerm, statusFilter, typeFilter])

  // Pagination
  const paginatedExpenses = filteredExpenses.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  // Translation keys
  const translations = {
    'expense.list.title': 'Liste des Dépenses',
    'expense.list.search': 'Rechercher dépenses...',
    'expense.list.filters.status': 'Statut',
    'expense.list.filters.type': 'Type',
    'expense.list.filters.all': 'Tous',
    'expense.stats.total': 'Total Dépenses',
    'expense.stats.active': 'Actives',
    'expense.stats.inactive': 'Inactives',
    'expense.stats.amount': 'Montant Total',
    'expense.table.type': 'Type',
    'expense.table.date': 'Date',
    'expense.table.justification': 'Justification',
    'expense.table.amount': 'Montant TTC',
    'expense.table.payment': 'Règlement',
    'expense.table.status': 'Statut',
    'expense.table.actions': 'Actions',
    'expense.actions.view': 'Voir',
    'expense.actions.edit': 'Modifier',
    'expense.actions.toggle': 'Basculer statut',
    'expense.actions.delete': 'Supprimer',
    'expense.payment.espece': 'Espèces',
    'expense.payment.carte': 'Carte',
    'expense.payment.cheque': 'Chèque',
    'expense.payment.virement': 'Virement'
  }

  const translate = (key: string) => translations[key] || t(key) || key

  return (
    <div className='space-y-6'>
      {/* Search and Filters */}
      <Card>
        <CardHeader
          title={
            <Typography variant='h6'>{translate('expense.list.filters.title') || 'Recherche et Filtres'}</Typography>
          }
        />
        <CardContent>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                fullWidth
                label={translate('expense.list.search')}
                placeholder='Type, justification ou observation...'
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <i className='tabler-search' />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <CustomTextField
                fullWidth
                select
                label={translate('expense.list.filters.status')}
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as any)}
              >
                <MenuItem value='all'>{translate('expense.list.filters.all')}</MenuItem>
                <MenuItem value='active'>{t('common.status.active')}</MenuItem>
                <MenuItem value='inactive'>{t('common.status.inactive')}</MenuItem>
              </CustomTextField>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <CustomTextField
                fullWidth
                select
                label={translate('expense.list.filters.type')}
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}
              >
                <MenuItem value='all'>{translate('expense.list.filters.all')}</MenuItem>
                {expenseTypes.map(type => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <Grid container spacing={6}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <div className='flex items-center gap-4'>
                <div className='flex'>
                  <i className='tabler-receipt text-[22px] text-textPrimary' />
                </div>
                <div>
                  <Typography color='text.primary' variant='h5'>
                    {expenses.length}
                  </Typography>
                  <Typography>{translate('expense.stats.total')}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <div className='flex items-center gap-4'>
                <div className='flex'>
                  <i className='tabler-circle-check text-[22px] text-success' />
                </div>
                <div>
                  <Typography color='text.primary' variant='h5'>
                    {expenses.filter(e => e.status === 'active').length}
                  </Typography>
                  <Typography>{translate('expense.stats.active')}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <div className='flex items-center gap-4'>
                <div className='flex'>
                  <i className='tabler-circle-x text-[22px] text-error' />
                </div>
                <div>
                  <Typography color='text.primary' variant='h5'>
                    {expenses.filter(e => e.status === 'inactive').length}
                  </Typography>
                  <Typography>{translate('expense.stats.inactive')}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent>
              <div className='flex items-center gap-4'>
                <div className='flex'>
                  <i className='tabler-currency-euro text-[22px] text-warning' />
                </div>
                <div>
                  <Typography color='text.primary' variant='h5'>
                    {expenses.reduce((sum, e) => sum + e.montantTTC, 0).toLocaleString()}€
                  </Typography>
                  <Typography>{translate('expense.stats.amount')}</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Expenses Table */}
      <Card>
        <CardHeader
          title={
            <Typography variant='h5'>
              {translate('expense.list.title')} ({filteredExpenses.length})
            </Typography>
          }
          action={
            <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={onCreate}>
              {t('expense.newExpense')}
            </Button>
          }
        />
        <div className='overflow-x-auto'>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                <th>{translate('expense.table.type')}</th>
                <th>{translate('expense.table.date')}</th>
                <th>{translate('expense.table.justification')}</th>
                <th>{translate('expense.table.amount')}</th>
                <th>{translate('expense.table.payment')}</th>
                <th>{translate('expense.table.status')}</th>
                <th>{translate('expense.table.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {paginatedExpenses.map(expense => (
                <tr key={expense.id}>
                  <td>
                    <Typography className='font-medium' color='text.primary'>
                      {expense.type}
                    </Typography>
                  </td>
                  <td>
                    <Typography color='text.primary'>{new Date(expense.date).toLocaleDateString('fr-FR')}</Typography>
                  </td>
                  <td>
                    <div>
                      <Typography className='font-medium' color='text.primary'>
                        {expense.justification}
                      </Typography>
                      {expense.observation && (
                        <Typography variant='body2' color='text.secondary'>
                          {expense.observation.substring(0, 50)}...
                        </Typography>
                      )}
                    </div>
                  </td>
                  <td>
                    <div>
                      <Typography className='font-semibold' color='text.primary'>
                        {expense.montantTTC.toLocaleString()}€
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        HT: {expense.montantHT.toLocaleString()}€
                      </Typography>
                    </div>
                  </td>
                  <td>
                    <Chip
                      label={
                        translate(`expense.payment.${expense.reglement.type.toLowerCase()}`) || expense.reglement.type
                      }
                      color={
                        expense.reglement.type === 'ESPECE'
                          ? 'success'
                          : expense.reglement.type === 'CARTE'
                            ? 'info'
                            : expense.reglement.type === 'CHEQUE'
                              ? 'warning'
                              : 'primary'
                      }
                      variant='tonal'
                      size='small'
                    />
                  </td>
                  <td>
                    <Chip
                      label={expense.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                      color={expense.status === 'active' ? 'success' : 'error'}
                      variant='tonal'
                      size='small'
                    />
                  </td>
                  <td>
                    <div className='flex items-center gap-1'>
                      <IconButton
                        size='small'
                        onClick={() => onView(expense)}
                        title={translate('expense.actions.view')}
                      >
                        <i className='tabler-eye text-[22px]' />
                      </IconButton>
                      <IconButton
                        size='small'
                        onClick={() => onEdit(expense)}
                        title={translate('expense.actions.edit')}
                      >
                        <i className='tabler-edit text-[22px]' />
                      </IconButton>
                      <IconButton
                        size='small'
                        onClick={() => onToggleStatus(expense.id)}
                        title={translate('expense.actions.toggle')}
                      >
                        <i className={`tabler-${expense.status === 'active' ? 'eye-off' : 'eye'} text-[22px]`} />
                      </IconButton>
                      <IconButton
                        size='small'
                        onClick={() => onDelete(expense.id)}
                        title={translate('expense.actions.delete')}
                      >
                        <i className='tabler-trash text-[22px]' />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TablePagination
          component={() => (
            <TablePaginationComponent
              table={{
                getFilteredRowModel: () => ({ rows: filteredExpenses }),
                getState: () => ({ pagination: { pageIndex: page, pageSize: rowsPerPage } }),
                setPageIndex: setPage,
                setPageSize: setRowsPerPage,
                getPageCount: () => Math.ceil(filteredExpenses.length / rowsPerPage),
                getCanPreviousPage: () => page > 0,
                getCanNextPage: () => page < Math.ceil(filteredExpenses.length / rowsPerPage) - 1,
                previousPage: () => setPage(p => Math.max(0, p - 1)),
                nextPage: () => setPage(p => Math.min(Math.ceil(filteredExpenses.length / rowsPerPage) - 1, p + 1))
              }}
            />
          )}
          count={filteredExpenses.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </div>
  )
}

export default ExpenseList
