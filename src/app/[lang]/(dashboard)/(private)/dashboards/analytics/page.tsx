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
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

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

// Stock Movement Chart Component
const StockMovementReports = () => {
  const series = [{ data: [1200, 1100, 1300, 1050, 1400, 1250, 1350] }]

  const data: DataType[] = [
    {
      title: 'Entrées',
      progress: 78,
      stats: '1,350',
      progressColor: 'success',
      avatarColor: 'success',
      avatarIcon: 'tabler-arrow-up'
    },
    {
      title: 'Sorties',
      progress: 45,
      stats: '1,000',
      progressColor: 'error',
      avatarColor: 'error',
      avatarIcon: 'tabler-arrow-down'
    },
    {
      title: 'Stock Net',
      progress: 92,
      stats: '+350',
      progressColor: 'primary',
      avatarColor: 'primary',
      avatarIcon: 'tabler-package'
    }
  ]

  const primaryColorWithOpacity = 'var(--mui-palette-primary-lightOpacity)'

  const options: ApexOptions = {
    chart: {
      parentHeightOffset: 0,
      toolbar: { show: false }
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
    plotOptions: {
      bar: {
        borderRadius: 4,
        distributed: true,
        columnWidth: '42%'
      }
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    colors: [
      primaryColorWithOpacity,
      primaryColorWithOpacity,
      'var(--mui-palette-success-main)',
      primaryColorWithOpacity,
      'var(--mui-palette-primary-main)',
      primaryColorWithOpacity,
      primaryColorWithOpacity
    ],
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    },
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
        title='Rapport de Stock'
        subheader='Aperçu des mouvements hebdomadaires'
        action={<OptionMenu options={['Cette semaine', 'Ce mois', 'Cette année']} />}
        className='pbe-0'
      />
      <CardContent className='flex flex-col gap-5 max-md:gap-5 max-[1015px]:gap-[62px] max-[1051px]:gap-10 max-[1200px]:gap-5 max-[1310px]:gap-10'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-8'>
          <div className='flex flex-col gap-3 is-full sm:is-[unset]'>
            <div className='flex items-center gap-2.5'>
              <Typography variant='h2'>15.4K</Typography>
              <Chip size='small' variant='tonal' color='success' label='+8.2%' />
            </div>
            <Typography variant='body2' className='text-balance'>
              Articles en stock cette semaine comparé à la semaine dernière
            </Typography>
          </div>
          <AppReactApexCharts type='bar' height={163} width='100%' series={series} options={options} />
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

// Revenue Reports Component
const RevenueReports = () => {
  const series = [{ data: [12500, 18200, 14800, 22100, 19500, 16800, 11200] }]

  const data: DataType[] = [
    {
      title: 'Ventes',
      progress: 85,
      stats: '485K€',
      progressColor: 'primary',
      avatarColor: 'primary',
      avatarIcon: 'tabler-currency-euro'
    },
    {
      title: 'Profit',
      progress: 72,
      stats: '125K€',
      progressColor: 'success',
      avatarColor: 'success',
      avatarIcon: 'tabler-trending-up'
    },
    {
      title: 'Dépenses',
      progress: 41,
      stats: '89K€',
      progressColor: 'warning',
      avatarColor: 'warning',
      avatarIcon: 'tabler-receipt'
    }
  ]

  const primaryColorWithOpacity = 'var(--mui-palette-primary-lightOpacity)'

  const options: ApexOptions = {
    chart: {
      parentHeightOffset: 0,
      toolbar: { show: false }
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
    plotOptions: {
      bar: {
        borderRadius: 4,
        distributed: true,
        columnWidth: '42%'
      }
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    colors: [
      primaryColorWithOpacity,
      'var(--mui-palette-success-main)',
      primaryColorWithOpacity,
      'var(--mui-palette-primary-main)',
      primaryColorWithOpacity,
      primaryColorWithOpacity,
      primaryColorWithOpacity
    ],
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    },
    xaxis: {
      categories: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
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
        title='Rapport Financier'
        subheader='Performance des ventes hebdomadaires'
        action={<OptionMenu options={['Cette semaine', 'Ce mois', 'Cette année']} />}
        className='pbe-0'
      />
      <CardContent className='flex flex-col gap-5 max-md:gap-5 max-[1015px]:gap-[62px] max-[1051px]:gap-10 max-[1200px]:gap-5 max-[1310px]:gap-10'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-8'>
          <div className='flex flex-col gap-3 is-full sm:is-[unset]'>
            <div className='flex items-center gap-2.5'>
              <Typography variant='h2'>485K€</Typography>
              <Chip size='small' variant='tonal' color='success' label='+15.3%' />
            </div>
            <Typography variant='body2' className='text-balance'>
              Chiffre d&apos;affaires cette semaine comparé à la semaine dernière
            </Typography>
          </div>
          <AppReactApexCharts type='bar' height={163} width='100%' series={series} options={options} />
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

// Depot Performance Component
const DepotPerformance = () => {
  const series = [{ data: [85, 78, 92, 67, 73] }]

  const data: DataType[] = [
    {
      title: 'Principal',
      progress: 85,
      stats: '5.4K',
      progressColor: 'primary',
      avatarColor: 'primary',
      avatarIcon: 'tabler-building-warehouse'
    },
    {
      title: 'Nord',
      progress: 78,
      stats: '3.7K',
      progressColor: 'info',
      avatarColor: 'info',
      avatarIcon: 'tabler-compass'
    },
    {
      title: 'Est',
      progress: 92,
      stats: '2.9K',
      progressColor: 'success',
      avatarColor: 'success',
      avatarIcon: 'tabler-map-pin'
    }
  ]

  const primaryColorWithOpacity = 'var(--mui-palette-primary-lightOpacity)'

  const options: ApexOptions = {
    chart: {
      parentHeightOffset: 0,
      toolbar: { show: false }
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
    plotOptions: {
      bar: {
        borderRadius: 4,
        distributed: true,
        columnWidth: '58%'
      }
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    colors: [
      'var(--mui-palette-primary-main)',
      primaryColorWithOpacity,
      'var(--mui-palette-success-main)',
      primaryColorWithOpacity,
      primaryColorWithOpacity
    ],
    states: {
      hover: {
        filter: { type: 'none' }
      },
      active: {
        filter: { type: 'none' }
      }
    },
    xaxis: {
      categories: ['Principal', 'Nord', 'Est', 'Ouest', 'Sud'],
      axisTicks: { show: false },
      axisBorder: { show: false },
      labels: {
        style: {
          fontSize: '11px',
          colors: 'var(--mui-palette-text-disabled)'
        }
      }
    },
    yaxis: { show: false }
  }

  return (
    <Card>
      <CardHeader
        title='Performance Dépôts'
        subheader='Taux de rotation par dépôt'
        action={<OptionMenu options={['Ce mois', 'Trimestre', 'Année']} />}
        className='pbe-0'
      />
      <CardContent className='flex flex-col gap-5 max-md:gap-5 max-[1015px]:gap-[62px] max-[1051px]:gap-10 max-[1200px]:gap-5 max-[1310px]:gap-10'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-8'>
          <div className='flex flex-col gap-3 is-full sm:is-[unset]'>
            <div className='flex items-center gap-2.5'>
              <Typography variant='h2'>79%</Typography>
              <Chip size='small' variant='tonal' color='success' label='+5.1%' />
            </div>
            <Typography variant='body2' className='text-balance'>
              Taux de rotation moyen des dépôts ce mois
            </Typography>
          </div>
          <AppReactApexCharts type='bar' height={163} width='100%' series={series} options={options} />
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

// Quick Stats Cards
const QuickStatsCard = ({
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

const DashboardAnalytics = ({}: Props) => {
  return (
    <Grid container spacing={6}>
      {/* Quick Stats Row */}
      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <QuickStatsCard title='Total Dépôts' value='5' trend='+12%' icon='tabler-building-warehouse' color='primary' />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <QuickStatsCard title='Articles en Stock' value='15.4K' trend='+8%' icon='tabler-package' color='success' />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <QuickStatsCard title='Factures' value='1.2K' trend='+23%' icon='tabler-file-invoice' color='warning' />
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <QuickStatsCard title="Chiffre d'Affaires" value='485K€' trend='+15%' icon='tabler-trending-up' color='error' />
      </Grid>

      {/* Main Charts */}
      <Grid size={{ xs: 12, md: 6 }}>
        <StockMovementReports />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <RevenueReports />
      </Grid>

      <Grid size={{ xs: 12, lg: 8 }}>
        <DepotPerformance />
      </Grid>

      {/* Quick Actions */}
      <Grid size={{ xs: 12, lg: 4 }}>
        <Card>
          <CardHeader title='Actions Rapides' />
          <CardContent>
            <Box display='flex' flexDirection='column' gap={2}>
              <Button variant='contained' startIcon={<i className='tabler-plus' />} fullWidth>
                Nouveau Transfert
              </Button>
              <Button variant='outlined' startIcon={<i className='tabler-file-plus' />} fullWidth>
                Créer Facture
              </Button>
              <Button variant='outlined' startIcon={<i className='tabler-chart-bar' />} fullWidth>
                Rapport Mensuel
              </Button>
              <Button variant='outlined' startIcon={<i className='tabler-alert-triangle' />} fullWidth color='warning'>
                Voir Alertes (12)
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default DashboardAnalytics
