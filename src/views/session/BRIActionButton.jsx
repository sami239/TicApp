import { useState } from 'react'

import {
  Grid,
  Card,
  CardContent,
  Avatar,
  Box,
  Typography,
  Button,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material'
import { PackageCheck, RotateCcw, AlertTriangle } from 'lucide-react'

const BRIActionButton = ({ specificSession, briBons, onAction, isLocked, showToast }) => {
  const [btnLoading, setBtnLoading] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const executeBRIProcess = async () => {
    setConfirmOpen(false)
    setBtnLoading(true)

    try {
      if (briBons.length > 0) {
        await fetch(`http://localhost:5000/api/bonsortie/${briBons[0]._id}`, { method: 'DELETE' })
      }

      const storedUserData = JSON.parse(localStorage.getItem('tic_user_data') || '{}')

      const myAgency = storedUserData.agences?.find(
        ag =>
          (ag.principale && ag.principale.idBtq === specificSession.idBtq) ||
          (ag.depots && ag.depots.some(d => d.idBtq === specificSession.idBtq))
      )

      const pId = myAgency?.principale?.idBtq || ''

      const resReport = await fetch(
        `http://localhost:5000/api/session/session-report/${specificSession.idBtq}/${specificSession.id_user}?sessionId=${specificSession._id}`
      )

      const jsonReport = await resReport.json()

      if (jsonReport.success) {
        const items = jsonReport.report
          .filter(item => item.stockFinal !== 0)
          .map(item => ({
            ...item,
            code: item.reference,
            qte: item.stockFinal,
            pu_ttc: item.prixUnitaire,
            total: item.stockFinal * item.prixUnitaire
          }))

        if (items.length === 0) showToast('Le stock est déjà à 0.', 'warning')
        else
          onAction({
            items,
            type: 'Bon de Retour Inventaire',
            depotSource: specificSession.idBtq,
            depotDestination: pId,
            observation: 'Régularisation automatique'
          })
      }
    } finally {
      setBtnLoading(false)
    }
  }

  return (
    <Grid item xs={12} md={4}>
      <Card sx={{ bgcolor: 'action.hover', border: '1px dashed', borderColor: 'divider', height: '100%' }}>
        <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box display='flex' alignItems='center' gap={3}>
            <Avatar sx={{ bgcolor: 'error.main', color: 'white' }}>
              <PackageCheck size={20} />
            </Avatar>
            <Box>
              <Typography variant='subtitle2' fontWeight='700'>
                Retour Stock (BRI)
              </Typography>
              <Typography variant='caption'>Rendre au magasin</Typography>
            </Box>
          </Box>
          {!isLocked && (
            <Button
              variant='contained'
              color='error'
              onClick={() => (briBons.length > 0 ? setConfirmOpen(true) : executeBRIProcess())}
              disabled={btnLoading}
            >
              {btnLoading ? (
                <CircularProgress size={18} color='inherit' />
              ) : briBons.length > 0 ? (
                <RotateCcw size={18} />
              ) : (
                <PackageCheck size={18} />
              )}
            </Button>
          )}
        </CardContent>
      </Card>
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth='xs' fullWidth>
        <DialogTitle sx={{ textAlign: 'center', pt: 10 }}>
          <Avatar
            sx={{ width: 60, height: 60, bgcolor: 'warning.lightOpacity', color: 'warning.main', mx: 'auto', mb: 4 }}
          >
            <AlertTriangle size={32} />
          </Avatar>
          <Typography variant='h5'>Recalculer ?</Typography>
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ textAlign: 'center' }}>
            L&apos;ancien bon sera supprimé pour mettre à jour les quantités.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 10 }}>
          <Button onClick={() => setConfirmOpen(false)}>Annuler</Button>
          <Button variant='contained' color='warning' onClick={executeBRIProcess}>
            Confirmer
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default BRIActionButton
