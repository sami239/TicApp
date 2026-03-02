'use client'

import { useState, useMemo } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Avatar from '@mui/material/Avatar'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import TablePagination from '@mui/material/TablePagination'
import Grid from '@mui/material/Grid2'
import { Store } from 'lucide-react'

const ObjectifCards = ({ data = [] }: { data: any[] }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const months = [
    'janvier',
    'fevrier',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'aout',
    'septembre',
    'octobre',
    'novembre',
    'decembre'
  ]

  const currentMonth = months[new Date().getMonth()]

  // --- CALCULS DES TOTALS GLOBAUX ---
  const totals = useMemo(() => {
    return data.reduce(
      (acc, btq) => {
        let target = 0

        try {
          if (btq.ca_obj) {
            const t = typeof btq.ca_obj === 'string' ? JSON.parse(btq.ca_obj) : btq.ca_obj

            target = parseFloat(t[currentMonth]) || 0
          }
        } catch (e) {
          target = 0
        }

        const real = parseFloat(btq.total_ttc) || 0

        return {
          obj: acc.obj + target,
          real: acc.real + real,
          active: acc.active + (real > 0 ? 1 : 0),
          inactive: acc.inactive + (real === 0 ? 1 : 0)
        }
      },
      { obj: 0, real: 0, active: 0, inactive: 0 }
    )
  }, [data, currentMonth])

  const globalPerf = totals.obj > 0 ? (totals.real / totals.obj) * 100 : 0
  const globalReste = Math.max(0, totals.obj - totals.real)

  // Filtrage
  const filteredData = data.filter(
    btq => btq.nom?.toLowerCase().includes(searchTerm.toLowerCase()) || btq.idBtq?.includes(searchTerm)
  )

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {/* 1. BANDEAU RÉSUMÉ (STYLE VUEXY DARK) */}
      <Card
        sx={{
          bgcolor: 'var(--mui-palette-primary-main)',
          color: 'primary.contrastText',
          borderRadius: '12px',
          boxShadow: 'var(--mui-customShadows-primary-sm)'
        }}
      >
        <CardContent sx={{ p: 8 }}>
          <Grid container spacing={6} alignItems='center'>
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography variant='h3' sx={{ color: '#e8e2ff', fontWeight: 700, mb: 1 }}>
                {totals.obj.toFixed(3)} DT
              </Typography>
              <Typography sx={{ color: '#e8e2ff', opacity: 0.8, mb: 4 }}>
                Objectif global du mois de {currentMonth}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant='body2' color='#e8e2ff'>
                  Réalisé: {totals.real.toFixed(3)} DT
                </Typography>
                <Typography variant='body2' color='#e8e2ff' fontWeight={700}>
                  {globalPerf.toFixed(1)}%
                </Typography>
              </Box>
              <LinearProgress
                variant='determinate'
                value={globalPerf > 100 ? 100 : globalPerf}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  '& .MuiLinearProgress-bar': { bgcolor: 'white' }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: { md: 'right' } }}>
              <Typography variant='h6' color='#e8e2ff'>
                Reste à réaliser
              </Typography>
              <Typography variant='h4' color='#e8e2ff' fontWeight={800}>
                {globalReste.toFixed(3)} DT
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* 2. CARTES STATS GLOBALES (TONAL STYLE) */}
      <Grid container spacing={6}>
        <SummaryCard
          title='Boutiques'
          value={`${totals.active} / ${data.length}`}
          color='success'
          icon='tabler-building-store'
          sub='Total Actives'
        />

        <SummaryCard
          title='CA Réalisé'
          value={totals.real.toFixed(3)}
          color='primary'
          icon='tabler-wallet'
          sub='Cumul TTC'
        />
        <SummaryCard
          title='Objectif'
          value={totals.obj.toFixed(3)}
          color='warning'
          icon='tabler-target'
          sub='Prévisions'
        />
        <SummaryCard
          title='Performance'
          value={`${globalPerf.toFixed(1)}%`}
          color='info'
          icon='tabler-chart-pie'
          sub='Taux global'
        />
      </Grid>

      {/* 3. GRILLE DES CARTES INDIVIDUELLES (LES CARTES QUE VOUS VOULIEZ GARDER) */}
      <Typography variant='h5' sx={{ fontWeight: 700, mt: 2 }}>
        Détails par Boutique
      </Typography>
      <Grid container spacing={6}>
        {filteredData.slice(0, 8).map((btq, index) => (
          <BoutiqueItemCard key={btq.idBtq || index} btq={btq} currentMonth={currentMonth} />
        ))}
      </Grid>

      {/* 4. TABLEAU DE PERFORMANCE DÉTAILLÉ */}
      <Card>
        <Box sx={{ p: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
          <Typography variant='h5' fontWeight={700}>
            Classement des Dépôts
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <TextField
              size='small'
              placeholder='Filtrer...'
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
            <Button variant='contained' startIcon={<i className='tabler-file-export' />}>
              Exporter
            </Button>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ overflowX: 'auto' }}>
          <table className='min-is-full border-collapse'>
            <thead>
              <tr className='border-be bg-actionHover'>
                <th className='p-4 text-start'>DÉPÔT</th>
                <th className='p-4 text-end'>VENTES</th>
                <th className='p-4 text-end'>OBJECTIF</th>
                <th className='p-4 text-center'>PROGRESSION</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.slice(page * rows_per_page, page * rows_per_page + rows_per_page).map((btq, i) => {
                const real = parseFloat(btq.total_ttc.toFixed(3)) || 0
                let target = 0

                try {
                  target = (typeof btq.ca_obj === 'string' ? JSON.parse(btq.ca_obj) : btq.ca_obj)[currentMonth] || 0
                } catch (e) {}

                const perf = target > 0 ? (real / target) * 100 : 0

                return (
                  <tr key={i} className='border-be hover:bg-actionHover'>
                    <td className='p-4'>
                      <Box className='flex items-center gap-3'>
                        <Avatar
                          variant='rounded'
                          sx={{ width: 32, height: 32, bgcolor: 'primary.lightOpacity', color: 'primary.main' }}
                        >
                          <i className='tabler-home text-sm' />
                        </Avatar>
                        <Box>
                          <Typography variant='body2' fontWeight={600}>
                            {btq.nom}
                          </Typography>
                          <Typography variant='caption'>{btq.idBtq}</Typography>
                        </Box>
                      </Box>
                    </td>
                    <td className='p-4 text-end'>
                      <Typography variant='body2' fontWeight={700}>
                        {real.toLocaleString('fr-TN', { minimumFractionDigits: 3 })}
                      </Typography>
                    </td>
                    <td className='p-4 text-end'>
                      <Typography variant='body2'>{target.toLocaleString('fr-TN')}</Typography>
                    </td>
                    <td className='p-4' style={{ minWidth: '150px' }}>
                      <Box className='flex items-center gap-3'>
                        <LinearProgress
                          variant='determinate'
                          value={perf > 100 ? 100 : perf}
                          sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                          color={perf >= 100 ? 'success' : 'primary'}
                        />
                        <Typography variant='caption' fontWeight={700}>
                          {perf.toFixed(1)}%
                        </Typography>
                      </Box>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Box>
        <TablePagination
          component='div'
          count={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(_, p) => setPage(p)}
          onRowsPerPageChange={e => setRowsPerPage(parseInt(e.target.value, 10))}
        />
      </Card>
    </Box>
  )
}

// --- COMPOSANT : CARTE RÉSUMÉ (STYLE VUEXY TONAL) ---
const SummaryCard = ({ title, value, color, icon, sub }: any) => (
  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
    <Card sx={{ border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
      <CardContent className='flex items-center gap-4'>
        <Avatar
          variant='rounded'
          sx={{ bgcolor: `${color}.lightOpacity`, color: `${color}.main`, width: 42, height: 42 }}
        >
          <i className={`${icon} text-xl`} />
        </Avatar>
        <Box>
          <Typography variant='h5' fontWeight={700}>
            {value}
          </Typography>
          <Typography variant='caption' color='text.secondary'>
            {title} • {sub}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  </Grid>
)

// --- COMPOSANT : CARTE BOUTIQUE INDIVIDUELLE (Celles que vous vouliez garder) ---
const BoutiqueItemCard = ({ btq, currentMonth }: any) => {
  let target = 0

  try {
    target = (typeof btq.ca_obj === 'string' ? JSON.parse(btq.ca_obj) : btq.ca_obj)[currentMonth] || 0
  } catch (e) {}

  const real = parseFloat(btq.total_ttc) || 0
  const perf = target > 0 ? (real / target) * 100 : 0
  const reste = Math.max(0, target - real)

  return (
    <Grid size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
      <Card
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          transition: 'transform 0.2s',
          '&:hover': { transform: 'translateY(-5px)', boxShadow: 'var(--mui-customShadows-md)' }
        }}
      >
        <CardContent>
          <Box className='flex justify-between items-start mb-4'>
            <Box className='flex items-center gap-3'>
              <Store size={30} color='#28c76f' />
              <Box>
                <Typography variant='h6' fontWeight={600} sx={{ lineHeight: 1.2 }}>
                  {btq.nom}
                </Typography>
                <Typography variant='caption' color='text.disabled'>
                  ID: {btq.idBtq}
                </Typography>
              </Box>
            </Box>
            <Chip label='Active' size='small' color='success' variant='tonal' />
          </Box>

          <Box sx={{ mb: 4, p: 3, bgcolor: 'action.hover', borderRadius: 1 }}>
            <Typography variant='caption' display='block' sx={{ mb: 1, textTransform: 'uppercase', fontWeight: 600 }}>
              CA Réalisé
            </Typography>
            <Typography variant='h5' color='success.main' fontWeight={700}>
              {real.toFixed(3)} DT
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Box className='flex justify-between mb-1'>
              <Typography variant='caption'>Objectif: {target.toLocaleString('fr-TN')} DT</Typography>
              <Typography variant='caption' fontWeight={700}>
                {perf.toFixed(1)}%
              </Typography>
            </Box>
            <LinearProgress variant='determinate' value={perf > 100 ? 100 : perf} sx={{ height: 6, borderRadius: 3 }} />
            <Typography variant='caption' color='text.secondary' sx={{ mt: 1, display: 'block' }}>
              Reste: {reste.toFixed(3)} DT
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Grid>
  )
}

const rows_per_page = 10

export default ObjectifCards
