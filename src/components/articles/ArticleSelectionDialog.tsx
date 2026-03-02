// Add this to your components/articles/ArticleSelectionDialog.tsx
'use client'

// React Imports
import { useState, useMemo } from 'react'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// Local imports
import { mockArticles } from '@/data/mockArticles'
import type { BonArticleType } from '@/types/session'

//import { formatCurrency } from '@/utils/formatters'

type ArticleSelectionDialogProps = {
  open: boolean
  onClose: () => void
  onAddArticle: (article: any) => void
  currentTarif: string
  selectedArticles: BonArticleType[]
}

const ArticleSelectionDialog = ({
  open,
  onClose,
  onAddArticle,
  currentTarif,
  selectedArticles
}: ArticleSelectionDialogProps) => {
  // State for search filter
  const [searchTerm, setSearchTerm] = useState('')

  // Get IDs of already selected articles
  const selectedArticleCodes = useMemo(() => new Set(selectedArticles.map(article => article.code)), [selectedArticles])

  // Filter articles based on search term and current tarif
  const filteredArticles = useMemo(() => {
    return mockArticles.filter(article => {
      const matchesSearch =
        article.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.designation.toLowerCase().includes(searchTerm.toLowerCase())

      const hasPriceForTarif = article.prix[currentTarif] !== undefined

      return matchesSearch && hasPriceForTarif
    })
  }, [searchTerm, currentTarif])

  const handleAddSelected = () => {
    // In a real app, you might have selected articles in state
    // For this example, we'll just close the dialog
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth='md' fullWidth>
      <DialogTitle className='flex justify-between items-center'>
        <Typography variant='h5'>Sélectionner des Articles</Typography>
        <IconButton onClick={onClose}>
          <i className='tabler-x' />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers className='flex flex-col gap-4'>
        <TextField
          fullWidth
          variant='outlined'
          size='small'
          placeholder='Rechercher un article...'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <i className='tabler-search mr-2' />
          }}
        />

        <TableContainer className='border rounded'>
          <Table size='small'>
            <TableHead>
              <TableRow>
                <TableCell padding='checkbox'></TableCell>
                <TableCell>Code</TableCell>
                <TableCell>Désignation</TableCell>
                <TableCell align='right'>Prix ({currentTarif})</TableCell>
                <TableCell align='center'>Stock</TableCell>
                <TableCell align='center'>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredArticles.length > 0 ? (
                filteredArticles.map(article => (
                  <TableRow key={article.code} hover>
                    <TableCell padding='checkbox'>
                      <Checkbox
                        checked={selectedArticleCodes.has(article.code)}
                        disabled={selectedArticleCodes.has(article.code)}
                      />
                    </TableCell>
                    <TableCell>{article.code}</TableCell>
                    <TableCell>{article.designation}</TableCell>
                    <TableCell align='right'>{formatCurrency(article.prix[currentTarif])}</TableCell>
                    <TableCell align='center'>{article.stock}</TableCell>
                    <TableCell align='center'>
                      <Button
                        size='small'
                        variant='outlined'
                        disabled={selectedArticleCodes.has(article.code)}
                        onClick={() => onAddArticle(article)}
                      >
                        Ajouter
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align='center' className='py-8'>
                    <Typography variant='body2' color='text.secondary'>
                      Aucun article trouvé
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button variant='contained' onClick={handleAddSelected}>
          Ajouter Sélection
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ArticleSelectionDialog
