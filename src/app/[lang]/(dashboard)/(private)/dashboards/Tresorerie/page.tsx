// Next Imports
import dynamic from 'next/dynamic'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import Chip from '@mui/material/Chip'

import Button from '@mui/material/Button'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Avatar from '@mui/material/Avatar'

// Third Party Imports
import classnames from 'classnames'
import type { ApexOptions } from 'apexcharts'

// Types Imports
import type { ThemeColor } from '@core/types'
import type { Locale } from '@configs/i18n'

// Components Imports
import OptionMenu from '@core/components/option-menu'
import CustomAvatar from '@core/components/mui/Avatar'

// Styled Component Imports
const AppReactApexCharts = dynamic(() => import('@/libs/styles/AppReactApexCharts'))

type Props = {
  params: { lang: Locale }
}

type DataType = {
  stats: string
  title: string
  progress: number
  avatarIcon: string
  avatarColor?: ThemeColor
  progressColor?: ThemeColor
}

type BankAccount = {
  id: string
  name: string
  type: string
  balance: number
  currency: string
  status: 'active' | 'blocked' | 'closed'
}

type Payment = {
  id: string
  type: 'incoming' | 'outgoing'
  description: string
  amount: number
  date: string
  status: 'paid' | 'pending' | 'overdue'
  client?: string
}

// Dummy Data
const bankAccounts: BankAccount[] = [
  { id: '1', name: 'Compte Principal BNP', type: 'Courant', balance: 485750.0, currency: 'EUR', status: 'active' },
  { id: '2', name: 'Compte Épargne CA', type: 'Épargne', balance: 125000.0, currency: 'EUR', status: 'active' },
  { id: '3', name: 'Compte USD Export', type: 'Devises', balance: 55000.0, currency: 'USD', status: 'active' },
  {
    id: '4',
    name: 'Compte LCL Investissement',
    type: 'Placement',
    balance: 75000.0,
    currency: 'EUR',
    status: 'blocked'
  }
]

const upcomingPayments: Payment[] = [
  {
    id: 'P001',
    type: 'incoming',
    description: 'Facture FAC-2025-001',
    amount: 12500.0,
    date: '2025-01-08',
    status: 'pending',
    client: 'Tech Solutions SARL'
  },
  {
    id: 'P002',
    type: 'outgoing',
    description: 'Salaires Janvier',
    amount: 45000.0,
    date: '2025-01-10',
    status: 'pending'
  },
  {
    id: 'P003',
    type: 'incoming',
    description: 'Facture FAC-2025-002',
    amount: 8750.5,
    date: '2025-01-12',
    status: 'pending',
    client: 'Digital Pro'
  },
  { id: 'P004', type: 'outgoing', description: 'Loyer Bureaux', amount: 8500.0, date: '2025-01-15', status: 'pending' },
  {
    id: 'P005',
    type: 'incoming',
    description: 'Facture FAC-2024-089',
    amount: 4500.0,
    date: '2025-01-05',
    status: 'overdue',
    client: 'StartUp Inc'
  }
]

// Cash Flow Chart Component
const CashFlowReports = () => {
  const series = [
    {
      name: 'Entrées',
      data: [125000, 145000, 135000, 165000, 155000, 175000, 185000]
    },
    {
      name: 'Sorties',
      data: [95000, 105000, 110000, 125000, 115000, 130000, 140000]
    }
  ]

  const data: DataType[] = [
    {
      title: 'Recettes',
      progress: 78,
      stats: '185K€',
      progressColor: 'success',
      avatarColor: 'success',
      avatarIcon: 'tabler-arrow-up-circle'
    },
    {
      title: 'Dépenses',
      progress: 65,
      stats: '140K€',
      progressColor: 'error',
      avatarColor: 'error',
      avatarIcon: 'tabler-arrow-down-circle'
    },
    {
      title: 'Flux Net',
      progress: 85,
      stats: '+45K€',
      progressColor: 'primary',
      avatarColor: 'primary',
      avatarIcon: 'tabler-trending-up'
    }
  ]

  const options: ApexOptions = {
    chart: {
      type: 'area',
      height: 163,
      parentHeightOffset: 0,
      toolbar: { show: false }
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.1,
        stops: [0, 90, 100]
      }
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: 'smooth',
      width: 3
    },
    colors: ['var(--mui-palette-success-main)', 'var(--mui-palette-error-main)'],
    grid: {
      show: false,
      padding: {
        top: -20,
        bottom: -10
      }
    },
    legend: { show: false },
    xaxis: {
      categories: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'],
      axisTicks: { show: false },
      axisBorder: { show: false },
      labels: {
        style: {
          fontSize: '13px',
          colors: 'var(--mui-palette-text-disabled)'
        }
      }
    },
    yaxis: { show: false }
  }

  return (
    <Card>
      <CardHeader
        title='Flux de Trésorerie'
        subheader='Évolution des entrées et sorties de fonds'
        action={<OptionMenu options={['Cette semaine', 'Ce mois', 'Cette année']} />}
        className='pbe-0'
      />
      <CardContent className='flex flex-col gap-5'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-8'>
          <div className='flex flex-col gap-3 is-full sm:is-[unset]'>
            <div className='flex items-center gap-2.5'>
              <Typography variant='h2'>+45K€</Typography>
              <Chip size='small' variant='tonal' color='success' label='+12.5%' />
            </div>
            <Typography variant='body2' className='text-balance'>
              Flux de trésorerie net ce mois comparé au mois dernier
            </Typography>
          </div>
          <AppReactApexCharts type='area' height={163} width='100%' series={series} options={options} />
        </div>
        <div className='flex flex-col sm:flex-row gap-6 p-5 border rounded'>
          {data.map((item, index) => (
            <div key={index} className='flex flex-col gap-2 is-full'>
              <div className='flex items-center gap-2'>
                <CustomAvatar skin='light' variant='rounded' color={item.avatarColor} size={26}>
                  <i className={classnames(item.avatarIcon, 'text-lg')} />
                </CustomAvatar>
                <Typography variant='h6' className='leading-6 font-normal'>
                  {item.title}
                </Typography>
              </div>
              <Typography variant='h4'>{item.stats}</Typography>
              <LinearProgress
                value={item.progress}
                variant='determinate'
                color={item.progressColor}
                className='max-bs-1'
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Liquidity Forecast Component
const LiquidityForecast = () => {
  const series = [{ data: [485, 510, 485, 520, 565, 590, 615] }]

  const data: DataType[] = [
    {
      title: 'Liquidité Actuelle',
      progress: 85,
      stats: '485K€',
      progressColor: 'primary',
      avatarColor: 'primary',
      avatarIcon: 'tabler-wallet'
    },
    {
      title: 'Prévision 30j',
      progress: 92,
      stats: '615K€',
      progressColor: 'success',
      avatarColor: 'success',
      avatarIcon: 'tabler-crystal-ball'
    },
    {
      title: 'Seuil Minimum',
      progress: 45,
      stats: '150K€',
      progressColor: 'warning',
      avatarColor: 'warning',
      avatarIcon: 'tabler-alert-triangle'
    }
  ]

  const options: ApexOptions = {
    chart: {
      parentHeightOffset: 0,
      toolbar: { show: false },
      type: 'line'
    },
    tooltip: { enabled: false },
    grid: {
      show: false,
      padding: {
        top: -31,
        left: 0,
        right: 0,
        bottom: -9
      }
    },
    stroke: {
      curve: 'smooth',
      width: 4
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    colors: ['var(--mui-palette-primary-main)'],
    markers: {
      size: 6,
      colors: ['var(--mui-palette-primary-main)'],
      strokeColors: '#fff',
      strokeWidth: 2
    },
    xaxis: {
      categories: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7'],
      axisTicks: { show: false },
      axisBorder: { show: false },
      labels: {
        style: {
          fontSize: '13px',
          colors: 'var(--mui-palette-text-disabled)'
        }
      }
    },
    yaxis: { show: false }
  }

  return (
    <Card>
      <CardHeader
        title='Prévisions de Liquidité'
        subheader='Évolution prévue des disponibilités'
        action={<OptionMenu options={['7 semaines', '3 mois', '6 mois']} />}
        className='pbe-0'
      />
      <CardContent className='flex flex-col gap-5'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-8'>
          <div className='flex flex-col gap-3 is-full sm:is-[unset]'>
            <div className='flex items-center gap-2.5'>
              <Typography variant='h2'>615K€</Typography>
              <Chip size='small' variant='tonal' color='success' label='+26.8%' />
            </div>
            <Typography variant='body2' className='text-balance'>
              Liquidité prévue dans 30 jours basée sur les flux actuels
            </Typography>
          </div>
          <AppReactApexCharts type='line' height={163} width='100%' series={series} options={options} />
        </div>
        <div className='flex flex-col sm:flex-row gap-6 p-5 border rounded'>
          {data.map((item, index) => (
            <div key={index} className='flex flex-col gap-2 is-full'>
              <div className='flex items-center gap-2'>
                <CustomAvatar skin='light' variant='rounded' color={item.avatarColor} size={26}>
                  <i className={classnames(item.avatarIcon, 'text-lg')} />
                </CustomAvatar>
                <Typography variant='h6' className='leading-6 font-normal'>
                  {item.title}
                </Typography>
              </div>
              <Typography variant='h4'>{item.stats}</Typography>
              <LinearProgress
                value={item.progress}
                variant='determinate'
                color={item.progressColor}
                className='max-bs-1'
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Quick Stats Card Component
const TreasuryStatsCard = ({
  title,
  value,
  trend,
  icon,
  color
}: {
  title: string
  value: string
  trend: string
  icon: string
  color: ThemeColor
}) => (
  <Card>
    <CardContent>
      <div className='flex items-center justify-between'>
        <div>
          <Typography variant='h5' className='font-medium'>
            {value}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {title}
          </Typography>
          <Chip size='small' variant='tonal' color='success' label={trend} className='mt-1' />
        </div>
        <CustomAvatar variant='rounded' color={color} size={42}>
          <i className={classnames(icon, 'text-xl')} />
        </CustomAvatar>
      </div>
    </CardContent>
  </Card>
)

// Bank Accounts Component
const BankAccountsOverview = () => (
  <Card>
    <CardHeader title='Comptes Bancaires' subheader='Vue d\"ensemble des soldes' />
    <CardContent>
      <TableContainer>
        <Table size='small'>
          <TableHead>
            <TableRow>
              <TableCell>Compte</TableCell>
              <TableCell>Type</TableCell>
              <TableCell align='right'>Solde</TableCell>
              <TableCell>Statut</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bankAccounts.map(account => (
              <TableRow key={account.id}>
                <TableCell>
                  <Typography variant='body2' fontWeight='medium'>
                    {account.name}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant='body2' color='text.secondary'>
                    {account.type}
                  </Typography>
                </TableCell>
                <TableCell align='right'>
                  <Typography variant='body2' fontWeight='medium'>
                    {account.balance.toLocaleString('fr-FR', {
                      style: 'currency',
                      currency: account.currency
                    })}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={account.status === 'active' ? 'Actif' : account.status === 'blocked' ? 'Bloqué' : 'Fermé'}
                    color={account.status === 'active' ? 'success' : account.status === 'blocked' ? 'warning' : 'error'}
                    size='small'
                    variant='tonal'
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </CardContent>
  </Card>
)

// Upcoming Payments Component
const UpcomingPayments = () => (
  <Card>
    <CardHeader title='Échéances à Venir' subheader='Paiements prévus dans les 15 prochains jours' />
    <CardContent>
      <TableContainer>
        <Table size='small'>
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align='right'>Montant</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Statut</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {upcomingPayments.map(payment => (
              <TableRow key={payment.id}>
                <TableCell>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: payment.type === 'incoming' ? 'rgba(40, 199, 111, 0.12)' : 'rgba(234, 84, 85, 0.12)',
                      color: payment.type === 'incoming' ? '#28C76F' : '#EA5455'
                    }}
                  >
                    <i
                      className={payment.type === 'incoming' ? 'tabler-arrow-down' : 'tabler-arrow-up'}
                      style={{ fontSize: '1rem' }}
                    />
                  </Avatar>
                </TableCell>
                <TableCell>
                  <Typography variant='body2' fontWeight='medium'>
                    {payment.description}
                  </Typography>
                  {payment.client && (
                    <Typography variant='caption' color='text.secondary'>
                      {payment.client}
                    </Typography>
                  )}
                </TableCell>
                <TableCell align='right'>
                  <Typography
                    variant='body2'
                    fontWeight='medium'
                    color={payment.type === 'incoming' ? 'success.main' : 'error.main'}
                  >
                    {payment.type === 'incoming' ? '+' : '-'}
                    {payment.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant='body2' color='text.secondary'>
                    {new Date(payment.date).toLocaleDateString('fr-FR')}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={
                      payment.status === 'paid' ? 'Payé' : payment.status === 'pending' ? 'En attente' : 'En retard'
                    }
                    color={payment.status === 'paid' ? 'success' : payment.status === 'pending' ? 'warning' : 'error'}
                    size='small'
                    variant='tonal'
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </CardContent>
  </Card>
)

const TreasuryPage = ({}: Props) => {
  return (
    <Grid container spacing={6}>
      {/* Treasury Stats Cards */}
      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <TreasuryStatsCard
          title='Trésorerie Totale'
          value='740K€'
          trend='+8.5%'
          icon='tabler-building-bank'
          color='primary'
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <TreasuryStatsCard
          title='Flux Net Mensuel'
          value='+45K€'
          trend='+12.5%'
          icon='tabler-trending-up'
          color='success'
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <TreasuryStatsCard
          title='À Recevoir'
          value='125K€'
          trend='+5.2%'
          icon='tabler-arrow-down-circle'
          color='info'
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <TreasuryStatsCard title='À Payer' value='89K€' trend='-3.1%' icon='tabler-arrow-up-circle' color='warning' />
      </Grid>

      {/* Main Charts */}
      <Grid size={{ xs: 12, lg: 8 }}>
        <CashFlowReports />
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <LiquidityForecast />
      </Grid>

      {/* Bank Accounts and Payments */}
      <Grid size={{ xs: 12, lg: 6 }}>
        <BankAccountsOverview />
      </Grid>

      <Grid size={{ xs: 12, lg: 6 }}>
        <UpcomingPayments />
      </Grid>

      {/* Quick Actions */}
      <Grid size={{ xs: 12 }}>
        <Card>
          <CardHeader title='Actions Trésorerie' />
          <CardContent>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Button variant='contained' startIcon={<i className='tabler-plus' />} fullWidth>
                  Nouveau Virement
                </Button>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Button variant='outlined' startIcon={<i className='tabler-file-invoice' />} fullWidth>
                  Relancer Impayés
                </Button>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Button variant='outlined' startIcon={<i className='tabler-chart-line' />} fullWidth>
                  Plan de Trésorerie
                </Button>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Button variant='outlined' startIcon={<i className='tabler-download' />} fullWidth color='info'>
                  Export Bancaire
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default TreasuryPage
