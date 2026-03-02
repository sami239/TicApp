// components/ArticleImport.tsx
'use client'

// React Imports
import { useState, useRef } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'
import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Chip from '@mui/material/Chip'

import Paper from '@mui/material/Paper'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Props
interface ArticleImportProps {
  onBack: () => void
}

// Types
interface ImportRow {
  id: number
  codeBarres: string
  referenceInterne: string
  designation: string
  rayon: string
  famille: string
  marque: string
  prixAchat: number
  prixVente: number
  stock: number
  status: 'valid' | 'warning' | 'error'
  errors: string[]
  warnings: string[]
}

const ArticleImport = ({ onBack }: ArticleImportProps) => {
  const t = useT()
  const fileInputRef = useRef<HTMLInputElement>(null)

  // State
  const [activeStep, setActiveStep] = useState(0)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [importData, setImportData] = useState<ImportRow[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [importProgress, setImportProgress] = useState(0)

  const [importResults, setImportResults] = useState({
    total: 0,
    success: 0,
    errors: 0,
    warnings: 0
  })

  // Steps
  const steps = [
    {
      label: t('article.import.steps.upload'),
      icon: 'tabler-upload'
    },
    {
      label: t('article.import.steps.validate'),
      icon: 'tabler-check'
    },
    {
      label: t('article.import.steps.import'),
      icon: 'tabler-database-import'
    },
    {
      label: t('article.import.steps.complete'),
      icon: 'tabler-check-circle'
    }
  ]

  // Mock data for preview
  const mockImportData: ImportRow[] = [
    {
      id: 1,
      codeBarres: '1234567890123',
      referenceInterne: 'REF001',
      designation: 'Smartphone Galaxy S24',
      rayon: 'Électronique',
      famille: 'Téléphones',
      marque: 'Samsung',
      prixAchat: 450.0,
      prixVente: 699.0,
      stock: 25,
      status: 'valid',
      errors: [],
      warnings: []
    },
    {
      id: 2,
      codeBarres: '2345678901234',
      referenceInterne: 'REF002',
      designation: 'T-shirt Cotton Bio',
      rayon: 'Vêtements',
      famille: 'Hauts',
      marque: 'EcoWear',
      prixAchat: 8.5,
      prixVente: 19.9,
      stock: 150,
      status: 'warning',
      errors: [],
      warnings: ["Prix de vente faible par rapport au prix d'achat"]
    },
    {
      id: 3,
      codeBarres: '',
      referenceInterne: 'REF003',
      designation: '',
      rayon: 'Alimentaire',
      famille: 'Produits Laitiers',
      marque: 'NatureBio',
      prixAchat: 0.45,
      prixVente: 0.89,
      stock: 200,
      status: 'error',
      errors: ['Code-barres manquant', 'Désignation manquante'],
      warnings: []
    }
  ]

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (file) {
      setUploadedFile(file)

      // Simulate file processing
      setTimeout(() => {
        setImportData(mockImportData)
        setActiveStep(1)
      }, 1000)
    }
  }

  // Handle drag and drop
  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]

    if (file && (file.type === 'text/csv' || file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      setUploadedFile(file)
      setTimeout(() => {
        setImportData(mockImportData)
        setActiveStep(1)
      }, 1000)
    }
  }

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }

  // Validate data
  const handleValidate = () => {
    setIsProcessing(true)

    // Simulate validation
    setTimeout(() => {
      const results = {
        total: importData.length,
        success: importData.filter(row => row.status === 'valid').length,
        errors: importData.filter(row => row.status === 'error').length,
        warnings: importData.filter(row => row.status === 'warning').length
      }

      setImportResults(results)
      setIsProcessing(false)
      setActiveStep(2)
    }, 2000)
  }

  // Start import
  const handleImport = () => {
    setIsProcessing(true)
    setImportProgress(0)

    // Simulate import progress
    const interval = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          setActiveStep(3)

          return 100
        }

        return prev + 10
      })
    }, 200)
  }

  // Reset import
  const handleReset = () => {
    setActiveStep(0)
    setUploadedFile(null)
    setImportData([])
    setImportProgress(0)
    setImportResults({ total: 0, success: 0, errors: 0, warnings: 0 })

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Render step content
  const renderStepContent = () => {
    switch (activeStep) {
      case 0: // Upload
        return (
          <Box>
            <Box
              className='border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors cursor-pointer'
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
            >
              <i className='tabler-cloud-upload text-6xl text-gray-400 mbe-4' />
              <Typography variant='h6' className='mbe-2'>
                {t('article.import.upload.title')}
              </Typography>
              <Typography variant='body2' color='text.secondary' className='mbe-4'>
                {t('article.import.upload.subtitle')}
              </Typography>
              <Button variant='contained' startIcon={<i className='tabler-upload' />}>
                {t('article.import.upload.selectFile')}
              </Button>
              <input
                ref={fileInputRef}
                type='file'
                accept='.csv,.xlsx,.xls'
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </Box>

            <Alert severity='info' className='mts-4'>
              <AlertTitle>{t('article.import.upload.requirements.title')}</AlertTitle>
              <ul className='mts-2'>
                <li>{t('article.import.upload.requirements.formats')}</li>
                <li>{t('article.import.upload.requirements.columns')}</li>
                <li>{t('article.import.upload.requirements.encoding')}</li>
              </ul>
            </Alert>

            <Box className='mts-4'>
              <Button variant='outlined' startIcon={<i className='tabler-download' />} fullWidth>
                {t('article.import.upload.downloadTemplate')}
              </Button>
            </Box>
          </Box>
        )

      case 1: // Validate
        return (
          <Box>
            <Alert severity='info' className='mbe-4'>
              <AlertTitle>{t('article.import.validate.title')}</AlertTitle>
              {t('article.import.validate.subtitle')}
            </Alert>

            {uploadedFile && (
              <Card variant='outlined' className='mbe-4'>
                <CardContent>
                  <Box className='flex items-center gap-3'>
                    <i className='tabler-file-text text-2xl text-primary' />
                    <Box>
                      <Typography variant='body1' className='font-medium'>
                        {uploadedFile.name}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {(uploadedFile.size / 1024).toFixed(1)} KB • {importData.length}{' '}
                        {t('article.import.validate.rows')}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            )}

            <TableContainer component={Paper} variant='outlined'>
              <Table size='small'>
                <TableHead>
                  <TableRow>
                    <TableCell>{t('article.import.table.status')}</TableCell>
                    <TableCell>{t('article.fields.codeBarres')}</TableCell>
                    <TableCell>{t('article.fields.referenceInterne')}</TableCell>
                    <TableCell>{t('article.fields.designation')}</TableCell>
                    <TableCell>{t('article.fields.rayon')}</TableCell>
                    <TableCell>{t('article.fields.prixVente')}</TableCell>
                    <TableCell>{t('article.fields.stock')}</TableCell>
                    <TableCell>{t('article.import.table.issues')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {importData.map(row => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <Chip
                          size='small'
                          icon={
                            <i
                              className={`tabler-${
                                row.status === 'valid' ? 'check' : row.status === 'warning' ? 'alert-triangle' : 'x'
                              }`}
                            />
                          }
                          label={t(`article.import.status.${row.status}`)}
                          color={row.status === 'valid' ? 'success' : row.status === 'warning' ? 'warning' : 'error'}
                          variant='tonal'
                        />
                      </TableCell>
                      <TableCell>{row.codeBarres || '-'}</TableCell>
                      <TableCell>{row.referenceInterne}</TableCell>
                      <TableCell>{row.designation || '-'}</TableCell>
                      <TableCell>{row.rayon}</TableCell>
                      <TableCell>{row.prixVente.toFixed(2)} €</TableCell>
                      <TableCell>{row.stock}</TableCell>
                      <TableCell>
                        {row.errors.length > 0 && (
                          <Box className='mbe-1'>
                            {row.errors.map((error, index) => (
                              <Typography key={index} variant='caption' color='error.main' display='block'>
                                • {error}
                              </Typography>
                            ))}
                          </Box>
                        )}
                        {row.warnings.length > 0 && (
                          <Box>
                            {row.warnings.map((warning, index) => (
                              <Typography key={index} variant='caption' color='warning.main' display='block'>
                                • {warning}
                              </Typography>
                            ))}
                          </Box>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box className='mts-4'>
              <Button
                variant='contained'
                onClick={handleValidate}
                disabled={isProcessing}
                startIcon={
                  isProcessing ? <i className='tabler-loader-2 animate-spin' /> : <i className='tabler-check' />
                }
                fullWidth
              >
                {isProcessing ? t('article.import.validate.validating') : t('article.import.validate.validate')}
              </Button>
            </Box>
          </Box>
        )

      case 2: // Import
        return (
          <Box>
            <Grid container spacing={4} className='mbe-6'>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-primary'>
                      {importResults.total}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.results.total')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-success'>
                      {importResults.success}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.results.valid')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-warning'>
                      {importResults.warnings}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.results.warnings')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-error'>
                      {importResults.errors}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.results.errors')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {importResults.errors > 0 && (
              <Alert severity='error' className='mbe-4'>
                <AlertTitle>{t('article.import.alerts.errorsFound')}</AlertTitle>
                {t('article.import.alerts.errorsDescription')}
              </Alert>
            )}

            {importResults.warnings > 0 && (
              <Alert severity='warning' className='mbe-4'>
                <AlertTitle>{t('article.import.alerts.warningsFound')}</AlertTitle>
                {t('article.import.alerts.warningsDescription')}
              </Alert>
            )}

            {isProcessing && (
              <Box className='mbe-4'>
                <Box className='flex items-center justify-between mbe-2'>
                  <Typography variant='body2'>{t('article.import.progress.importing')}...</Typography>
                  <Typography variant='body2'>{importProgress}%</Typography>
                </Box>
                <LinearProgress variant='determinate' value={importProgress} />
              </Box>
            )}

            <Box className='flex gap-2'>
              <Button
                variant='contained'
                onClick={handleImport}
                disabled={isProcessing || importResults.errors > 0}
                startIcon={
                  isProcessing ? (
                    <i className='tabler-loader-2 animate-spin' />
                  ) : (
                    <i className='tabler-database-import' />
                  )
                }
                sx={{ flex: 1 }}
              >
                {isProcessing ? t('article.import.progress.importing') : t('article.import.import.start')}
              </Button>
              <Button variant='outlined' onClick={() => setActiveStep(1)} disabled={isProcessing}>
                {t('common.actions.back')}
              </Button>
            </Box>
          </Box>
        )

      case 3: // Complete
        return (
          <Box className='text-center'>
            <i className='tabler-check-circle text-6xl text-success mbe-4' />
            <Typography variant='h5' className='font-bold mbe-2'>
              {t('article.import.complete.title')}
            </Typography>
            <Typography variant='body1' color='text.secondary' className='mbe-6'>
              {t('article.import.complete.subtitle')}
            </Typography>

            <Grid container spacing={4} className='mbe-6'>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card variant='outlined'>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-success'>
                      {importResults.success}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.complete.imported')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card variant='outlined'>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-warning'>
                      {importResults.warnings}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.complete.warnings')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Card variant='outlined'>
                  <CardContent className='text-center'>
                    <Typography variant='h4' className='font-bold text-error'>
                      {importResults.errors}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {t('article.import.complete.skipped')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Box className='flex gap-2 justify-center'>
              <Button variant='contained' onClick={onBack}>
                {t('article.import.complete.backToList')}
              </Button>
              <Button variant='outlined' onClick={handleReset}>
                {t('article.import.complete.importMore')}
              </Button>
            </Box>
          </Box>
        )

      default:
        return null
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        <Box>
          <Typography variant='h5' className='font-bold flex items-center gap-2'>
            <i className='tabler-file-import text-primary' />
            {t('article.import.title')}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {t('article.import.subtitle')}
          </Typography>
        </Box>
        <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={onBack}>
          {t('common.actions.back')}
        </Button>
      </Box>

      <Card>
        <CardHeader title={t('article.import.process.title')} />
        <CardContent>
          {/* Stepper */}
          <Stepper activeStep={activeStep} className='mbe-6'>
            {steps.map((step, index) => (
              <Step key={index}>
                <StepLabel
                  StepIconComponent={({ active, completed }) => (
                    <Box
                      className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        active || completed ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      <i className={`${step.icon} text-sm`} />
                    </Box>
                  )}
                >
                  {step.label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Step Content */}
          {renderStepContent()}
        </CardContent>
      </Card>
    </Box>
  )
}

export default ArticleImport
