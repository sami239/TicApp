'use client'

import { Grid, Card, CardContent, Typography, Chip, Divider, TablePagination, Box, IconButton } from '@mui/material'

import { DocumentActions } from './DocumentActions'

interface DocumentsCardsProps {
  documents: any[]
  activeTab: string
  page: number
  rowsPerPage: number
  onPageChange: (newPage: number) => void
  onRowsPerPageChange: (rowsPerPage: number) => void
  onEdit: (doc: any) => void
  onDelete: (docId: string) => void
  formatCurrency: (amount: number) => string
  getStatusColor: (status: string) => string
}

export const DocumentsCards = ({
  documents,
  activeTab,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onEdit,
  onDelete,
  formatCurrency,
  getStatusColor
}: DocumentsCardsProps) => {
  return (
    <Box>
      <Grid container spacing={3}>
        {documents.map(doc => (
          <Grid item xs={12} sm={6} md={4} key={doc.id}>
            <Card className='h-full flex flex-col'>
              <CardContent className='flex-grow'>
                <Box className='flex justify-between items-start'>
                  <Box>
                    <Typography variant='h6' className='font-medium'>
                      {doc.numero}
                    </Typography>
                    <Typography variant='body2' color='textSecondary'>
                      {doc.date}
                    </Typography>
                  </Box>
                  <Chip label={doc.status} color={getStatusColor(doc.status) as any} size='small' />
                </Box>

                <Divider className='my-3' />

                <Box className='space-y-2'>
                  <Box className='flex justify-between'>
                    <Typography variant='body2'>Dépôt:</Typography>
                    <Typography variant='body2' className='font-medium'>
                      {doc.depot}
                    </Typography>
                  </Box>

                  <Box className='flex justify-between'>
                    <Typography variant='body2'>
                      {activeTab === 'bon_sortie' || activeTab === 'vente'
                        ? 'Client:'
                        : activeTab === 'bon_retour'
                          ? 'Fournisseur:'
                          : 'Responsable:'}
                    </Typography>
                    <Typography variant='body2' className='font-medium'>
                      {doc.client || doc.fournisseur || doc.responsable}
                    </Typography>
                  </Box>

                  <Box className='flex justify-between'>
                    <Typography variant='body2'>Montant:</Typography>
                    <Typography variant='body2' className='font-medium'>
                      {formatCurrency(doc.montantTotal)}
                    </Typography>
                  </Box>

                  <Box className='flex justify-between'>
                    <Typography variant='body2'>Articles:</Typography>
                    <Typography variant='body2' className='font-medium'>
                      {doc.articles}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>

              <Box className='p-2 flex justify-end'>
                <DocumentActions doc={doc} onEdit={onEdit} onDelete={onDelete} />
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {documents.length > 0 && (
        <TablePagination
          component='div'
          count={documents.length}
          page={page}
          onPageChange={(_, newPage) => onPageChange(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={e => onRowsPerPageChange(parseInt(e.target.value, 10))}
          labelRowsPerPage='Lignes par page:'
          className='mt-4'
        />
      )}
    </Box>
  )
}
