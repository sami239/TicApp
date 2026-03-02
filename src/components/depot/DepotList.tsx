// components/depot/DepotList.tsx
'use client'

import {
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Box
} from '@mui/material'

import type { DepotType } from '../../app/[lang]/(dashboard)/(private)/dashboards/depot/page'

interface DepotListProps {
  depots: DepotType[]
  onEdit: (depot: DepotType) => void
  onView: (depot: DepotType) => void
  onDelete: (depotId: string) => void
  onToggleStatus: (depotId: string) => void
  onSendToTictaac: () => void
  t: (key: string, params?: any) => string
}

const DepotList = ({ depots, onEdit, onView, onDelete, t }: DepotListProps) => {
  return (
    <Card>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>{t('depot.libelle')}</TableCell>
              <TableCell>{t('depot.dossier')}</TableCell>
              <TableCell>{t('depot.prixVente')}</TableCell>
              <TableCell>{t('depot.tarif')}</TableCell>
              <TableCell>Caissiers</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align='center'>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {depots.map(depot => (
              <TableRow key={depot.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {depot.typeDepot === 'comptoir' ? (
                      <i className='tabler-building-store' style={{ color: '#1976d2' }} />
                    ) : (
                      <i className='tabler-truck' style={{ color: '#9c27b0' }} />
                    )}
                    {depot.typeDepot === 'comptoir' ? t('depot.comptoir') : t('depot.vehicule')}
                  </Box>
                </TableCell>
                <TableCell>{depot.libelle}</TableCell>
                <TableCell>{depot.dossier}</TableCell>
                <TableCell>{depot.prixVente.toFixed(2)} €</TableCell>
                <TableCell>{depot.tarif}</TableCell>
                <TableCell>
                  <Chip label={depot.caissiers.length} color='primary' size='small' variant='outlined' />
                </TableCell>
                <TableCell>
                  <Chip
                    label={depot.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                    color={depot.status === 'active' ? 'success' : 'default'}
                    size='small'
                  />
                </TableCell>
                <TableCell align='center'>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton size='small' onClick={() => onView(depot)} color='info'>
                      <i className='tabler-eye' />
                    </IconButton>
                    <IconButton size='small' onClick={() => onEdit(depot)} color='primary'>
                      <i className='tabler-edit' />
                    </IconButton>
                    <IconButton size='small' onClick={() => onDelete(depot.id)} color='error'>
                      <i className='tabler-trash' />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  )
}

export default DepotList
