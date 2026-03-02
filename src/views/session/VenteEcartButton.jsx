import { useState } from 'react'

import {
  Grid,
  Card,
  CardContent,
  Avatar,
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContentText,
  DialogActions
} from '@mui/material'
import { ShoppingBag, Send } from 'lucide-react'

const VenteEcartButton = ({ specificSession, onSuccess, isLocked, showToast }) => {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleVente = async () => {
    setLoading(true)

    try {
      const res = await fetch(`http://localhost:5000/api/session/create-vente-ecart/${specificSession._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ observation: 'Ajustement manuel' })
      })

      const data = await res.json()

      if (data.success) {
        showToast(data.message, 'success')
        setOpen(false)
        onSuccess()
      } else showToast(data.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Grid item xs={12} md={4}>
      <Card sx={{ bgcolor: 'warning.lightOpacity', border: '1px dashed', borderColor: 'warning.main', height: '100%' }}>
        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box display='flex' alignItems='center' gap={3}>
            <Avatar sx={{ bgcolor: 'warning.main', color: 'white' }}>
              <ShoppingBag size={20} />
            </Avatar>
            <Box>
              <Typography variant='subtitle2' fontWeight='700'>
                Ajustement Vente
              </Typography>
              <Typography variant='caption'>Vendre les écarts</Typography>
            </Box>
          </Box>
          {!isLocked && (
            <Button variant='contained' color='warning' onClick={() => setOpen(true)} disabled={loading}>
              <Send size={18} />
            </Button>
          )}
        </CardContent>
      </Card>
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth='xs' fullWidth>
        <DialogTitle sx={{ textAlign: 'center', pt: 5 }}>
          <Typography variant='h5'>Valider la vente ?</Typography>
        </DialogTitle>
        <DialogContentText sx={{ px: 5, textAlign: 'center' }}>
          Créer un ticket d&apos;ajustement sur le Cloud pour vider le stock théorique.
        </DialogContentText>
        <DialogActions sx={{ justifyContent: 'center', pb: 5 }}>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button variant='contained' color='warning' onClick={handleVente} disabled={loading}>
            Confirmer
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default VenteEcartButton
