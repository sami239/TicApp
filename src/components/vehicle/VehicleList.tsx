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
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TablePagination from '@mui/material/TablePagination'

// Component Imports
import TablePaginationComponent from '@/components/TablePaginationComponent'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

// Types
import type { VehicleType } from '../../app/[lang]/(dashboard)/(private)/dashboards/liste-vehicule-av/page'

interface VehicleListProps {
  vehicles: VehicleType[]
  onEdit: (vehicle: VehicleType) => void
  onView: (vehicle: VehicleType) => void
  onDelete: (vehicleId: string) => void
  onToggleStatus: (vehicleId: string) => void
  onCreate: () => void
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicles, onEdit, onView, onDelete, onToggleStatus, onCreate }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [energieFilter, setEnergieFilter] = useState<'all' | 'Essence' | 'Diesel' | 'Hybride' | 'Électrique'>('all')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // Filter vehicles
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(vehicle => {
      const matchesSearch =
        vehicle.marque.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.modele.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.immatriculation.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter
      const matchesEnergie = energieFilter === 'all' || vehicle.energie === energieFilter

      return matchesSearch && matchesStatus && matchesEnergie
    })
  }, [vehicles, searchTerm, statusFilter, energieFilter])

  // Pagination
  const paginatedVehicles = filteredVehicles.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  return (
    <div className='space-y-6'>
      {/* Search and Filters */}
      <Card>
        <CardHeader title={<Typography variant='h6'>Recherche et Filtres</Typography>} />
        <CardContent>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label='Rechercher véhicules'
                placeholder='Marque, modèle ou immatriculation...'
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
              <TextField
                fullWidth
                select
                label='Statut'
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as any)}
              >
                <MenuItem value='all'>Tous les statuts</MenuItem>
                <MenuItem value='active'>Actif</MenuItem>
                <MenuItem value='inactive'>Inactif</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <TextField
                fullWidth
                select
                label='Énergie'
                value={energieFilter}
                onChange={e => setEnergieFilter(e.target.value as any)}
              >
                <MenuItem value='all'>Toutes les énergies</MenuItem>
                <MenuItem value='Essence'>Essence</MenuItem>
                <MenuItem value='Diesel'>Diesel</MenuItem>
                <MenuItem value='Hybride'>Hybride</MenuItem>
                <MenuItem value='Électrique'>Électrique</MenuItem>
              </TextField>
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
                  <i className='tabler-car text-[22px] text-textPrimary' />
                </div>
                <div>
                  <Typography color='text.primary' variant='h5'>
                    {vehicles.length}
                  </Typography>
                  <Typography>Total Véhicules</Typography>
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
                    {vehicles.filter(v => v.status === 'active').length}
                  </Typography>
                  <Typography>Actifs</Typography>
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
                    {vehicles.filter(v => v.status === 'inactive').length}
                  </Typography>
                  <Typography>Inactifs</Typography>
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
                    {vehicles.reduce((sum, v) => sum + v.valeurComptableActuelle, 0).toLocaleString()}€
                  </Typography>
                  <Typography>Valeur Totale</Typography>
                </div>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Vehicles Table */}
      <Card>
        <CardHeader
          title={<Typography variant='h5'>Liste des Véhicules ({filteredVehicles.length})</Typography>}
          action={
            <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={onCreate}>
              Nouveau
            </Button>
          }
        />
        <div className='overflow-x-auto'>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                <th>Véhicule</th>
                <th>Immatriculation</th>
                <th>Énergie</th>
                <th>Kilométrage</th>
                <th>Valeur Actuelle</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedVehicles.map(vehicle => (
                <tr key={vehicle.id}>
                  <td>
                    <div>
                      <Typography className='font-medium' color='text.primary'>
                        {vehicle.marque} {vehicle.modele}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {vehicle.annee}
                      </Typography>
                    </div>
                  </td>
                  <td>
                    <Typography
                      variant='body2'
                      className='font-mono bg-actionHover px-2 py-1 rounded'
                      style={{ fontFamily: 'monospace' }}
                    >
                      {vehicle.immatriculation}
                    </Typography>
                  </td>
                  <td>
                    <Chip
                      label={vehicle.energie}
                      color={
                        vehicle.energie === 'Essence'
                          ? 'error'
                          : vehicle.energie === 'Diesel'
                            ? 'warning'
                            : vehicle.energie === 'Hybride'
                              ? 'success'
                              : 'info'
                      }
                      variant='tonal'
                      size='small'
                    />
                  </td>
                  <td>
                    <Typography color='text.primary'>{vehicle.kilometrageCompteur.toLocaleString()} km</Typography>
                  </td>
                  <td>
                    <Typography className='font-semibold' color='text.primary'>
                      {vehicle.valeurComptableActuelle.toLocaleString()}€
                    </Typography>
                  </td>
                  <td>
                    <Chip
                      label={vehicle.status === 'active' ? 'Actif' : 'Inactif'}
                      color={vehicle.status === 'active' ? 'success' : 'error'}
                      variant='tonal'
                      size='small'
                    />
                  </td>
                  <td>
                    <div className='flex items-center gap-1'>
                      <IconButton size='small' onClick={() => onView(vehicle)} title='Voir'>
                        <i className='tabler-eye text-[22px]' />
                      </IconButton>
                      <IconButton size='small' onClick={() => onEdit(vehicle)} title='Modifier'>
                        <i className='tabler-edit text-[22px]' />
                      </IconButton>
                      <IconButton
                        size='small'
                        onClick={() => onToggleStatus(vehicle.id)}
                        title={vehicle.status === 'active' ? 'Désactiver' : 'Activer'}
                      >
                        <i className={`tabler-${vehicle.status === 'active' ? 'eye-off' : 'eye'} text-[22px]`} />
                      </IconButton>
                      <IconButton size='small' onClick={() => onDelete(vehicle.id)} title='Supprimer'>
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
                getFilteredRowModel: () => ({ rows: filteredVehicles }),
                getState: () => ({ pagination: { pageIndex: page, pageSize: rowsPerPage } }),
                setPageIndex: setPage,
                setPageSize: setRowsPerPage,
                getPageCount: () => Math.ceil(filteredVehicles.length / rowsPerPage),
                getCanPreviousPage: () => page > 0,
                getCanNextPage: () => page < Math.ceil(filteredVehicles.length / rowsPerPage) - 1,
                previousPage: () => setPage(p => Math.max(0, p - 1)),
                nextPage: () => setPage(p => Math.min(Math.ceil(filteredVehicles.length / rowsPerPage) - 1, p + 1))
              }}
            />
          )}
          count={filteredVehicles.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </div>
  )
}

export default VehicleList
