'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Avatar from '@mui/material/Avatar'
import AvatarGroup from '@mui/material/AvatarGroup'
import LinearProgress from '@mui/material/LinearProgress'
import IconButton from '@mui/material/IconButton'

// Component Imports
import CustomAvatar from '@core/components/mui/Avatar'

const HomePage = () => {
  const [hoveredCard, setHoveredCard] = useState(null)

  const handleNavigateToCRM = () => {
    window.location.href = 'http://localhost:3000/en/dashboards/analytics'
  }

  const statsCards = [
    {
      id: 'revenue',
      title: 'Revenus Totaux',
      value: '€42,500',
      change: '+12.5%',
      trend: 'up',
      icon: 'tabler-trending-up',
      color: 'success',
      description: 'Ce mois'
    },
    {
      id: 'customers',
      title: 'Nouveaux Clients',
      value: '1,248',
      change: '+8.2%',
      trend: 'up',
      icon: 'tabler-users',
      color: 'primary',
      description: 'Cette semaine'
    },
    {
      id: 'orders',
      title: 'Commandes',
      value: '856',
      change: '-2.1%',
      trend: 'down',
      icon: 'tabler-shopping-cart',
      color: 'warning',
      description: "Aujourd'hui"
    },
    {
      id: 'growth',
      title: 'Croissance',
      value: '24.8%',
      change: '+5.7%',
      trend: 'up',
      icon: 'tabler-chart-line',
      color: 'info',
      description: 'Mensuelle'
    }
  ]

  const quickActions = [
    {
      title: 'Tableau de Bord CRM',
      description: 'Accédez au dashboard complet avec analytics et métriques',
      icon: 'tabler-dashboard',
      color: 'primary',
      action: handleNavigateToCRM
    },
    {
      title: 'Gestion des Ventes',
      description: 'Gérez vos ventes et suivez les performances',
      icon: 'tabler-chart-bar',
      color: 'success',
      action: () => console.log('Sales')
    },
    {
      title: 'Clients & Prospects',
      description: 'Administrez votre base de données clients',
      icon: 'tabler-users-group',
      color: 'info',
      action: () => console.log('Customers')
    },
    {
      title: 'Rapports & Analytics',
      description: 'Consultez les rapports détaillés et analyses',
      icon: 'tabler-report-analytics',
      color: 'warning',
      action: () => console.log('Reports')
    }
  ]

  const recentProjects = [
    {
      name: 'Application Mobile',
      progress: 85,
      team: ['/images/avatars/1.png', '/images/avatars/2.png', '/images/avatars/3.png'],
      status: 'En cours',
      deadline: '15 Fév 2025'
    },
    {
      name: 'Site E-commerce',
      progress: 92,
      team: ['/images/avatars/4.png', '/images/avatars/5.png'],
      status: 'Presque fini',
      deadline: '28 Jan 2025'
    },
    {
      name: 'Système CRM',
      progress: 68,
      team: ['/images/avatars/6.png', '/images/avatars/7.png', '/images/avatars/8.png'],
      status: 'En développement',
      deadline: '10 Mar 2025'
    }
  ]

  return (
    <Box className='p-6 min-h-screen bg-backgroundPaper'>
      {/* Header Section */}
      <Box className='mb-8'>
        <Typography variant='h3' className='font-bold text-textPrimary mb-2'>
          Bienvenue sur Vuexy! 👋
        </Typography>
        <Typography variant='h6' className='text-textSecondary mb-6'>
          Votre tableau de bord centralisé pour gérer votre entreprise efficacement
        </Typography>

        {/* Main CRM Button */}
        <Box className='flex items-center gap-4 mb-6'>
          <Button
            variant='contained'
            size='large'
            startIcon={<i className='tabler-dashboard text-xl' />}
            onClick={handleNavigateToCRM}
            className='px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105'
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)'
              }
            }}
          >
            Accéder au Dashboard CRM
          </Button>
          <Chip label='Nouveau' color='secondary' size='small' className='animate-pulse' />
        </Box>
      </Box>

      <Grid container spacing={6}>
        {/* Stats Cards */}
        <Grid size={{ xs: 12 }}>
          <Grid container spacing={4}>
            {statsCards.map(stat => (
              <Grid key={stat.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card
                  className='h-full cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105'
                  onMouseEnter={() => setHoveredCard(stat.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  sx={{
                    background:
                      hoveredCard === stat.id
                        ? 'linear-gradient(135deg, rgba(103, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)'
                        : 'background.paper',
                    borderColor: 'divider',
                    '&:hover': {
                      borderColor: 'primary.main'
                    }
                  }}
                >
                  <CardContent className='text-center'>
                    <CustomAvatar skin='light' color={stat.color} size={56} className='mb-4 mx-auto'>
                      <i className={`${stat.icon} text-2xl`} />
                    </CustomAvatar>
                    <Typography variant='h4' className='font-bold mb-1 text-textPrimary'>
                      {stat.value}
                    </Typography>
                    <Typography variant='body1' className='font-medium mb-1 text-textPrimary'>
                      {stat.title}
                    </Typography>
                    <Box className='flex items-center justify-center gap-1'>
                      <Typography
                        variant='body2'
                        className={`font-medium ${stat.trend === 'up' ? 'text-success-main' : 'text-error-main'}`}
                      >
                        {stat.change}
                      </Typography>
                      <i
                        className={`${
                          stat.trend === 'up'
                            ? 'tabler-trending-up text-success-main'
                            : 'tabler-trending-down text-error-main'
                        } text-sm`}
                      />
                    </Box>
                    <Typography variant='caption' className='text-textSecondary'>
                      {stat.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card className='h-full' sx={{ background: 'background.paper', borderColor: 'divider' }}>
            <CardContent>
              <Box className='flex items-center justify-between mb-6'>
                <Typography variant='h5' className='font-bold text-textPrimary'>
                  Actions Rapides
                </Typography>
                <IconButton size='small' sx={{ color: 'text.secondary' }}>
                  <i className='tabler-dots-vertical' />
                </IconButton>
              </Box>

              <Grid container spacing={4}>
                {quickActions.map((action, index) => (
                  <Grid key={index} size={{ xs: 12, sm: 6 }}>
                    <Card
                      className='cursor-pointer transition-all duration-300 hover:shadow-md hover:scale-102'
                      onClick={action.action}
                      sx={{
                        background: 'background.paper',
                        borderColor: 'divider',
                        '&:hover': {
                          borderColor: 'primary.main',
                          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                        }
                      }}
                    >
                      <CardContent className='text-center p-6'>
                        <CustomAvatar skin='light' color={action.color} size={48} className='mb-4 mx-auto'>
                          <i className={`${action.icon} text-xl`} />
                        </CustomAvatar>
                        <Typography variant='h6' className='font-semibold mb-2 text-textPrimary'>
                          {action.title}
                        </Typography>
                        <Typography variant='body2' className='text-textSecondary'>
                          {action.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Projects */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card className='h-full' sx={{ background: 'background.paper', borderColor: 'divider' }}>
            <CardContent>
              <Box className='flex items-center justify-between mb-6'>
                <Typography variant='h5' className='font-bold text-textPrimary'>
                  Projets Récents
                </Typography>
                <Button size='small' variant='outlined'>
                  Voir tout
                </Button>
              </Box>

              <Box className='space-y-4'>
                {recentProjects.map((project, index) => (
                  <Box
                    key={index}
                    className='p-4 rounded-lg transition-colors'
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': {
                        borderColor: 'primary.main'
                      }
                    }}
                  >
                    <Box className='flex items-center justify-between mb-3'>
                      <Typography variant='subtitle1' className='font-semibold text-textPrimary'>
                        {project.name}
                      </Typography>
                      <Chip
                        label={project.status}
                        size='small'
                        color={project.progress > 90 ? 'success' : project.progress > 70 ? 'primary' : 'warning'}
                        variant='tonal'
                      />
                    </Box>

                    <Box className='mb-3'>
                      <Box className='flex items-center justify-between mb-1'>
                        <Typography variant='body2' className='text-textSecondary'>
                          Progression
                        </Typography>
                        <Typography variant='body2' className='font-medium text-textPrimary'>
                          {project.progress}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant='determinate'
                        value={project.progress}
                        className='h-2 rounded-full'
                        color={project.progress > 90 ? 'success' : project.progress > 70 ? 'primary' : 'warning'}
                      />
                    </Box>

                    <Box className='flex items-center justify-between'>
                      <AvatarGroup max={3} className='pull-up'>
                        {project.team.map((avatar, i) => (
                          <Avatar key={i} src={avatar} className='w-6 h-6' />
                        ))}
                      </AvatarGroup>
                      <Typography variant='caption' className='text-textSecondary'>
                        Échéance: {project.deadline}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Welcome Message */}
        <Grid size={{ xs: 12 }}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            <CardContent className='text-center py-12'>
              <Typography variant='h4' className='font-bold mb-4'>
                🚀 Prêt à booster votre productivité ?
              </Typography>
              <Typography variant='h6' className='mb-6 opacity-90'>
                Explorez toutes les fonctionnalités de Vuexy pour optimiser la gestion de votre entreprise
              </Typography>
              <Box className='flex items-center justify-center gap-4'>
                <Button
                  variant='contained'
                  size='large'
                  onClick={handleNavigateToCRM}
                  sx={{
                    backgroundColor: 'background.paper',
                    color: 'text.primary',
                    '&:hover': {
                      backgroundColor: 'action.hover'
                    }
                  }}
                  startIcon={<i className='tabler-rocket' />}
                >
                  Commencer Maintenant
                </Button>
                <Button
                  variant='outlined'
                  size='large'
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    '&:hover': {
                      borderColor: 'grey.200',
                      backgroundColor: 'rgba(255,255,255,0.1)'
                    }
                  }}
                  startIcon={<i className='tabler-help' />}
                >
                  Documentation
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default HomePage
