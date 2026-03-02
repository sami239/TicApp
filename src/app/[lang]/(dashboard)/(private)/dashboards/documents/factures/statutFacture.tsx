'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import LinearProgress from '@mui/material/LinearProgress'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

interface InvoiceStatsProps {
  onBack: () => void
}

// Mock statistics data
const mockStats = {
  totalInvoices: 156,
  totalRevenue: 89750.85,
  averageInvoiceValue: 575.325,
  paidInvoices: 89,
  pendingInvoices: 45,
  overdueInvoices: 22,
  monthlyRevenue: [
    { month: 'Jan', revenue: 12500.0, invoices: 18 },
    { month: 'Fév', revenue: 15200.5, invoices: 22 },
    { month: 'Mar', revenue: 18750.25, invoices: 28 },
    { month: 'Avr', revenue: 16800.75, invoices: 25 },
    { month: 'Mai', revenue: 19650.3, invoices: 32 },
    { month: 'Juin', revenue: 22850.65, invoices: 31 }
  ],
  topClients: [
    { name: 'SARL TechSolutions', revenue: 15650.0, invoices: 12 },
    { name: 'Global Services', revenue: 12850.5, invoices: 8 },
    { name: 'Entreprise Moderne', revenue: 9750.25, invoices: 15 },
    { name: 'Innovation Corp', revenue: 8950.75, invoices: 6 },
    { name: 'Digital Partners', revenue: 7650.3, invoices: 9 }
  ],
  paymentMethods: {
    virement: { count: 78, percentage: 50 },
    carte: { count: 35, percentage: 22.4 },
    cheque: { count: 28, percentage: 17.9 },
    especes: { count: 15, percentage: 9.6 }
  }
}

const InvoiceStats = ({}: InvoiceStatsProps) => {
  const t = useT()

  // States
  const [selectedPeriod, setSelectedPeriod] = useState('6months')
  const [selectedYear, setSelectedYear] = useState('2024')

  // Helper functions
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 3
    }).format(amount)
  }

  const calculatePaymentRate = () => {
    return Math.round((mockStats.paidInvoices / mockStats.totalInvoices) * 100)
  }

  const calculateOverdueRate = () => {
    return Math.round((mockStats.overdueInvoices / mockStats.totalInvoices) * 100)
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Typography variant='h4' className='font-bold'>
          {t('invoice.stats.title')}
        </Typography>
        <Box className='flex gap-2'>
          <TextField
            select
            size='small'
            value={selectedPeriod}
            onChange={e => setSelectedPeriod(e.target.value)}
            label={t('invoice.stats.period')}
            className='min-w-[120px]'
          >
            <MenuItem value='3months'>{t('invoice.stats.periods.3months')}</MenuItem>
            <MenuItem value='6months'>{t('invoice.stats.periods.6months')}</MenuItem>
            <MenuItem value='1year'>{t('invoice.stats.periods.1year')}</MenuItem>
            <MenuItem value='2years'>{t('invoice.stats.periods.2years')}</MenuItem>
          </TextField>
          <TextField
            select
            size='small'
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
            label={t('invoice.stats.year')}
            className='min-w-[100px]'
          >
            <MenuItem value='2022'>2022</MenuItem>
            <MenuItem value='2023'>2023</MenuItem>
            <MenuItem value='2024'>2024</MenuItem>
          </TextField>
          <Button variant='outlined' startIcon={<i className='tabler-download' />}>
            {t('invoice.stats.export')}
          </Button>
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Overview Cards */}
        <Grid size={{ xs: 12 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-primary-50 text-primary-600'>
                      <i className='tabler-file-invoice text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {mockStats.totalInvoices}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {t('invoice.stats.overview.totalInvoices')}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-success-50 text-success-600'>
                      <i className='tabler-currency-dollar text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {formatCurrency(mockStats.totalRevenue)}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {t('invoice.stats.overview.totalRevenue')}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-info-50 text-info-600'>
                      <i className='tabler-chart-line text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {formatCurrency(mockStats.averageInvoiceValue)}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {t('invoice.stats.overview.averageValue')}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box className='flex items-center gap-4'>
                    <Box className='p-3 rounded-full bg-warning-50 text-warning-600'>
                      <i className='tabler-percentage text-2xl' />
                    </Box>
                    <Box>
                      <Typography variant='h4' className='font-bold'>
                        {calculatePaymentRate()}%
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {t('invoice.stats.overview.paymentRate')}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Invoice Status Distribution */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title={t('invoice.stats.statusDistribution.title')} />
            <CardContent>
              <Box className='space-y-4'>
                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label={t('invoice.status.payee')} color='success' variant='filled' />
                      <Typography variant='body2'>
                        {mockStats.paidInvoices} {t('invoice.stats.invoices')}
                      </Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {Math.round((mockStats.paidInvoices / mockStats.totalInvoices) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={(mockStats.paidInvoices / mockStats.totalInvoices) * 100}
                    color='success'
                    className='h-2 rounded'
                  />
                </Box>

                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label={t('invoice.status.envoyee')} color='info' variant='filled' />
                      <Typography variant='body2'>
                        {mockStats.pendingInvoices} {t('invoice.stats.invoices')}
                      </Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {Math.round((mockStats.pendingInvoices / mockStats.totalInvoices) * 100)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={(mockStats.pendingInvoices / mockStats.totalInvoices) * 100}
                    color='info'
                    className='h-2 rounded'
                  />
                </Box>

                <Box>
                  <Box className='flex justify-between items-center mbe-2'>
                    <Box className='flex items-center gap-2'>
                      <Chip size='small' label={t('invoice.status.en_retard')} color='error' variant='filled' />
                      <Typography variant='body2'>
                        {mockStats.overdueInvoices} {t('invoice.stats.invoices')}
                      </Typography>
                    </Box>
                    <Typography variant='body2' className='font-medium'>
                      {calculateOverdueRate()}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={calculateOverdueRate()}
                    color='error'
                    className='h-2 rounded'
                  />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Payment Methods */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title={t('invoice.stats.paymentMethods.title')} />
            <CardContent>
              <Box className='space-y-4'>
                {Object.entries(mockStats.paymentMethods).map(([method, data]) => (
                  <Box key={method}>
                    <Box className='flex justify-between items-center mbe-2'>
                      <Typography variant='body2' className='font-medium'>
                        {t(`invoice.paymentMethods.${method}`)}
                      </Typography>
                      <Box className='flex items-center gap-2'>
                        <Typography variant='body2' color='text.secondary'>
                          {data.count} {t('invoice.stats.invoices')}
                        </Typography>
                        <Typography variant='body2' className='font-medium'>
                          {data.percentage}%
                        </Typography>
                      </Box>
                    </Box>
                    <LinearProgress variant='determinate' value={data.percentage} className='h-2 rounded' />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Monthly Revenue */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardHeader title={t('invoice.stats.monthlyRevenue.title')} />
            <CardContent>
              <Box className='space-y-4'>
                {mockStats.monthlyRevenue.map(month => (
                  <Box key={month.month} className='flex items-center gap-4'>
                    <Box className='min-w-[60px]'>
                      <Typography variant='body2' className='font-medium'>
                        {month.month}
                      </Typography>
                    </Box>
                    <Box className='flex-1'>
                      <LinearProgress
                        variant='determinate'
                        value={(month.revenue / Math.max(...mockStats.monthlyRevenue.map(m => m.revenue))) * 100}
                        className='h-3 rounded'
                      />
                    </Box>
                    <Box className='min-w-[140px] text-right'>
                      <Typography variant='body2' className='font-bold'>
                        {formatCurrency(month.revenue)}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {month.invoices} {t('invoice.stats.invoices')}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Clients */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardHeader title={t('invoice.stats.topClients.title')} />
            <CardContent>
              <Box className='space-y-4'>
                {mockStats.topClients.map((client, index) => (
                  <Box key={client.name} className='flex items-center gap-4'>
                    <Box className='w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center'>
                      <Typography variant='body2' className='font-bold' color='primary'>
                        {index + 1}
                      </Typography>
                    </Box>
                    <Box className='flex-1'>
                      <Typography variant='body2' className='font-medium'>
                        {client.name}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {client.invoices} {t('invoice.stats.invoices')}
                      </Typography>
                    </Box>
                    <Box className='text-right'>
                      <Typography variant='body2' className='font-bold'>
                        {formatCurrency(client.revenue)}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default InvoiceStats
