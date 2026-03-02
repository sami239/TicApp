import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Avatar,
  Stack
} from '@mui/material'
import { Wallet, Landmark, Banknote, CreditCard } from 'lucide-react'

const AccountsCard = ({ accounts }) => {
  const formatM = val => (val || 0).toLocaleString('fr-TN', { minimumFractionDigits: 3 })

  const totalGlobal = accounts?.reduce((sum, a) => sum + (a.valeur || 0), 0) || 0

  // Fonction pour attribuer une icône selon le nom du compte
  const getAccountIcon = name => {
    const n = name.toLowerCase()

    if (n.includes('caisse')) return <Banknote size={18} />
    if (n.includes('banque')) return <Landmark size={18} />

    return <CreditCard size={18} />
  }

  return (
    <Card
      sx={{
        height: '100%',
        boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
        border: '1px solid',
        borderColor: 'divider'
      }}
    >
      <CardHeader
        title='SITUATION DES COMPTES'
        avatar={
          <Avatar variant='rounded' sx={{ bgcolor: 'primary.main', color: 'white', width: 34, height: 34 }}>
            <Wallet size={20} />
          </Avatar>
        }
        titleTypographyProps={{
          variant: 'overline',
          sx: { fontWeight: 900, letterSpacing: '1px', fontSize: '0.85rem' }
        }}
        sx={{ pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}
      />

      <CardContent sx={{ pt: 4 }}>
        <Table size='small'>
          <TableBody>
            {accounts?.map((acc, index) => (
              <TableRow key={index} sx={{ '&:last-child td': { border: 0 } }}>
                <TableCell sx={{ border: 0, py: 2, pl: 0 }}>
                  <Stack direction='row' alignItems='center' gap={3}>
                    <Box
                      sx={{
                        color: 'primary.main',
                        display: 'flex',
                        p: 1.5,
                        bgcolor: 'primary.lightOpacity',
                        borderRadius: '8px'
                      }}
                    >
                      {getAccountIcon(acc.nom)}
                    </Box>
                    <Typography
                      variant='body2'
                      sx={{ fontWeight: 700, color: 'text.primary', textTransform: 'uppercase', fontSize: '0.75rem' }}
                    >
                      {acc.nom}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell align='right' sx={{ border: 0, py: 2, pr: 0 }}>
                  <Typography variant='body1' sx={{ fontWeight: 800, fontFamily: 'monospace', fontSize: '1rem' }}>
                    {formatM(acc.valeur)}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Box
          sx={{
            mt: 4,
            p: 4,
            borderRadius: '12px',
            bgcolor: 'action.hover',
            border: '1px dashed',
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant='subtitle1' sx={{ fontWeight: 900, color: 'text.secondary' }}>
            TOTAL COMPTES
          </Typography>
          <Typography variant='h5' sx={{ fontWeight: 900, color: 'primary.main', letterSpacing: '-0.5px' }}>
            {formatM(totalGlobal)} <small style={{ fontSize: '0.6em' }}>DT</small>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default AccountsCard
