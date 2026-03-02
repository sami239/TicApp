'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'

// Icon Imports
import { Archive, AlertTriangle, TrendingUp } from 'lucide-react'

// --- TypeScript Interfaces ---
interface StockItem {
  actuel?: number
  initial?: number
}

interface StockStatsCardsProps {
  data?: StockItem[]
}

const StockStatsCards = ({ data = [] }: StockStatsCardsProps) => {
  // --- Hydration Fix ---
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // --- Statistics Calculations ---
  // Explicitly type 'i' as StockItem to fix "any type" errors
  const totalArticles = data?.length || 0

  // Articles where stock is 0 or less
  const outOfStock = data?.filter((i: StockItem) => (i.actuel ?? 0) <= 0).length || 0

  // Articles where stock is less than 20% of imported initial stock
  const criticalStock =
    data?.filter((i: StockItem) => {
      const actuel = i.actuel ?? 0
      const initial = i.initial ?? 1 // Prevent division by zero
      const percentage = (actuel / initial) * 100

      return actuel > 0 && percentage < 20
    }).length || 0

  const stats = [
    {
      title: 'Total Références',
      value: totalArticles,
      icon: <Archive size={22} />,
      color: 'primary'
    },
    {
      title: 'En Rupture',
      value: outOfStock,
      icon: <AlertTriangle size={22} />,
      color: 'error'
    },
    {
      title: 'Alertes Stock',
      value: criticalStock,
      icon: <TrendingUp size={22} />,
      color: 'warning'
    }
  ]

  // Prevent rendering on server to avoid hydration mismatch
  if (!isMounted) return null

  return (
    <Grid container spacing={6}>
      {stats.map((item, index) => (
        <Grid item xs={12} sm={4} key={index}>
          <Card sx={{ height: '100%', boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Avatar
                variant='rounded'
                sx={{
                  // Standard Vuexy color pattern using MUI palette
                  bgcolor: `var(--mui-palette-${item.color}-lightOpacity)`,
                  color: `var(--mui-palette-${item.color}-main)`,
                  width: 44,
                  height: 44,
                  '& svg': { color: `var(--mui-palette-${item.color}-main)` }
                }}
              >
                {item.icon}
              </Avatar>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography variant='h5' sx={{ fontWeight: 600 }}>
                  {item.value.toLocaleString()}
                </Typography>
                <Typography variant='caption' sx={{ color: 'text.secondary', fontWeight: 500, whiteSpace: 'nowrap' }}>
                  {item.title}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default StockStatsCards
