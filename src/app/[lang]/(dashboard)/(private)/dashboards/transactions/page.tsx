'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Autocomplete from '@mui/material/Autocomplete'
import Paper from '@mui/material/Paper'

// Types - Updated to match database schema
type Account = {
  id_ste: string
  id_compte: string
  domaine_id: string
  libelle_compte: string
  banque: {
    nom_banque: string
    rib: string
  } | null
  solde: number
  type: 'caisse' | 'banque'
  est_active: boolean
  pays_id: string
  devise_id: string
}

type TransactionType = {
  id_transaction: string
  domaine_id: string
  source: string
  source_id: string
  date_transaction: string
  heure: string
  type_transaction: string
  type_reglement: string
  montant: number
  montant_calculer: number
  numero_justificatif: string
  date_validation: string
  est_valide: boolean
  etat: string
  observation: string
  debit: string
  beneficiaire: string
  beneficiaire_id: string
  credit: string
  compte_id: string
  encaissement: number
  decaissement: number
}

// Updated accounts data - Tunisian banking context
const accounts: Account[] = [
  {
    id_ste: '1',
    id_compte: 'CAISSE_001',
    domaine_id: 'DOM_CAISSE',
    libelle_compte: 'Caisse Principale Tunis',
    banque: null,
    solde: 18750.45,
    type: 'caisse',
    est_active: true,
    pays_id: 'TN',
    devise_id: 'TND'
  },
  {
    id_ste: '1',
    id_compte: 'CAISSE_002',
    domaine_id: 'DOM_CAISSE',
    libelle_compte: 'Caisse Tickets Restaurant',
    banque: null,
    solde: 3200.0,
    type: 'caisse',
    est_active: true,
    pays_id: 'TN',
    devise_id: 'TND'
  },
  {
    id_ste: '1',
    id_compte: 'BANK_001',
    domaine_id: 'DOM_BANQUE',
    libelle_compte: 'Compte Courant Principal',
    banque: {
      nom_banque: 'Banque Internationale Arabe de Tunisie (BIAT)',
      rib: '08 018 0001234567890123 45'
    },
    solde: 567890.75,
    type: 'banque',
    est_active: true,
    pays_id: 'TN',
    devise_id: 'TND'
  },
  {
    id_ste: '1',
    id_compte: 'BANK_002',
    domaine_id: 'DOM_BANQUE',
    libelle_compte: 'Compte Épargne Entreprise',
    banque: {
      nom_banque: 'Société Tunisienne de Banque (STB)',
      rib: '10 004 0009876543210987 21'
    },
    solde: 234567.2,
    type: 'banque',
    est_active: true,
    pays_id: 'TN',
    devise_id: 'TND'
  },
  {
    id_ste: '1',
    id_compte: 'BANK_003',
    domaine_id: 'DOM_BANQUE',
    libelle_compte: 'Compte Devise EUR',
    banque: {
      nom_banque: 'Attijari Bank',
      rib: '04 020 0005555444433332 89'
    },
    solde: 45680.5,
    type: 'banque',
    est_active: true,
    pays_id: 'TN',
    devise_id: 'EUR'
  },
  {
    id_ste: '1',
    id_compte: 'BANK_004',
    domaine_id: 'DOM_BANQUE',
    libelle_compte: 'Compte Bancaire Sfax',
    banque: {
      nom_banque: 'Banque de Tunisie (BT)',
      rib: '01 001 0007777888899990 67'
    },
    solde: 125400.3,
    type: 'banque',
    est_active: true,
    pays_id: 'TN',
    devise_id: 'TND'
  }
]

// Updated transactions data with more realistic Tunisian context
const initialTransactions: TransactionType[] = [
  {
    id_transaction: 'TXN_001',
    domaine_id: 'DOM_TRESORERIE',
    source: 'CAISSE_001',
    source_id: 'CAISSE_001',
    date_transaction: '2025-01-31',
    heure: '09:15',
    type_transaction: 'VERSEMENT_CAISSE_BANQUE',
    type_reglement: 'ESPECES',
    montant: 8500.0,
    montant_calculer: 8500.0,
    numero_justificatif: 'VER240131001',
    date_validation: '2025-01-31',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Versement quotidien caisse principale vers BIAT',
    debit: 'CAISSE_001',
    beneficiaire: 'Compte Courant Principal',
    beneficiaire_id: 'BANK_001',
    credit: 'BANK_001',
    compte_id: 'CAISSE_001',
    encaissement: 0,
    decaissement: 8500.0
  },
  {
    id_transaction: 'TXN_002',
    domaine_id: 'DOM_TRESORERIE',
    source: 'BANK_001',
    source_id: 'BANK_001',
    date_transaction: '2025-01-31',
    heure: '10:30',
    type_transaction: 'VIREMENT_BANCAIRE',
    type_reglement: 'VIREMENT',
    montant: 25000.0,
    montant_calculer: 24975.0,
    numero_justificatif: 'VIR240131002',
    date_validation: '2025-01-31',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Virement BIAT vers STB - Approvisionnement épargne',
    debit: 'BANK_001',
    beneficiaire: 'Compte Épargne Entreprise',
    beneficiaire_id: 'BANK_002',
    credit: 'BANK_002',
    compte_id: 'BANK_001',
    encaissement: 0,
    decaissement: 25000.0
  },
  {
    id_transaction: 'TXN_003',
    domaine_id: 'DOM_TRESORERIE',
    source: 'BANK_002',
    source_id: 'BANK_002',
    date_transaction: '2025-01-31',
    heure: '14:45',
    type_transaction: 'RETRAIT_BANQUE_CAISSE',
    type_reglement: 'RETRAIT',
    montant: 5000.0,
    montant_calculer: 4995.0,
    numero_justificatif: 'RET240131003',
    date_validation: '2025-01-31',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Retrait STB pour alimentation caisse',
    debit: 'BANK_002',
    beneficiaire: 'Caisse Principale Tunis',
    beneficiaire_id: 'CAISSE_001',
    credit: 'CAISSE_001',
    compte_id: 'BANK_002',
    encaissement: 0,
    decaissement: 5000.0
  },
  {
    id_transaction: 'TXN_004',
    domaine_id: 'DOM_VENTE',
    source: 'CLIENT',
    source_id: 'CLI001',
    date_transaction: '2025-01-31',
    heure: '16:20',
    type_transaction: 'RECETTE_VENTE',
    type_reglement: 'ESPECES',
    montant: 3750.5,
    montant_calculer: 3750.5,
    numero_justificatif: 'FAC240131045',
    date_validation: '2025-01-31',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Encaissement vente - Ahmed Ben Salem',
    debit: 'CLI001',
    beneficiaire: 'Caisse Principale Tunis',
    beneficiaire_id: 'CAISSE_001',
    credit: 'CAISSE_001',
    compte_id: 'CAISSE_001',
    encaissement: 3750.5,
    decaissement: 0
  },
  {
    id_transaction: 'TXN_005',
    domaine_id: 'DOM_TRESORERIE',
    source: 'BANK_001',
    source_id: 'BANK_001',
    date_transaction: '2025-01-30',
    heure: '11:00',
    type_transaction: 'FRAIS_BANCAIRE',
    type_reglement: 'PRELEVEMENT',
    montant: 45.0,
    montant_calculer: 45.0,
    numero_justificatif: 'FRAIS240130001',
    date_validation: '2025-01-30',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Frais de tenue de compte mensuel BIAT',
    debit: 'BANK_001',
    beneficiaire: 'BIAT',
    beneficiaire_id: 'BIAT_FRAIS',
    credit: 'EXTERNE',
    compte_id: 'BANK_001',
    encaissement: 0,
    decaissement: 45.0
  },
  {
    id_transaction: 'TXN_006',
    domaine_id: 'DOM_VENTE',
    source: 'CLIENT',
    source_id: 'CLI002',
    date_transaction: '2025-01-30',
    heure: '09:45',
    type_transaction: 'CHEQUE_CLIENT',
    type_reglement: 'CHEQUE',
    montant: 12500.0,
    montant_calculer: 12500.0,
    numero_justificatif: 'CHQ240130001',
    date_validation: '2025-01-30',
    est_valide: true,
    etat: 'EN_ATTENTE',
    observation: 'Chèque SARL TechnoSoft - Attijari Bank',
    debit: 'CLI002',
    beneficiaire: 'Compte Courant Principal',
    beneficiaire_id: 'BANK_001',
    credit: 'BANK_001',
    compte_id: 'BANK_001',
    encaissement: 12500.0,
    decaissement: 0
  },
  {
    id_transaction: 'TXN_007',
    domaine_id: 'DOM_ACHAT',
    source: 'FOURNISSEUR',
    source_id: 'FOUR005',
    date_transaction: '2025-01-29',
    heure: '15:30',
    type_transaction: 'PAIEMENT_FOURNISSEUR',
    type_reglement: 'VIREMENT',
    montant: 18750.0,
    montant_calculer: 18725.0,
    numero_justificatif: 'PAY240129001',
    date_validation: '2025-01-29',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Paiement facture fournisseur - Distribution Plus',
    debit: 'BANK_001',
    beneficiaire: 'Distribution Plus SUARL',
    beneficiaire_id: 'FOUR005',
    credit: 'EXTERNE',
    compte_id: 'BANK_001',
    encaissement: 0,
    decaissement: 18750.0
  },
  {
    id_transaction: 'TXN_008',
    domaine_id: 'DOM_TRESORERIE',
    source: 'CAISSE_002',
    source_id: 'CAISSE_002',
    date_transaction: '2025-01-29',
    heure: '12:15',
    type_transaction: 'ALIMENTATION_TICKETS',
    type_reglement: 'TICKETS_RESTO',
    montant: 800.0,
    montant_calculer: 800.0,
    numero_justificatif: 'TIC240129001',
    date_validation: '2025-01-29',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Recharge tickets restaurant employés',
    debit: 'BANK_001',
    beneficiaire: 'Caisse Tickets Restaurant',
    beneficiaire_id: 'CAISSE_002',
    credit: 'CAISSE_002',
    compte_id: 'BANK_001',
    encaissement: 0,
    decaissement: 800.0
  },
  {
    id_transaction: 'TXN_009',
    domaine_id: 'DOM_TRESORERIE',
    source: 'EXTERNE',
    source_id: 'CHANGE_EUR',
    date_transaction: '2025-01-28',
    heure: '10:20',
    type_transaction: 'CHANGE_DEVISE',
    type_reglement: 'CHANGE',
    montant: 15000.0,
    montant_calculer: 49500.0,
    numero_justificatif: 'CHG240128001',
    date_validation: '2025-01-28',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Change 15000 EUR → 49500 TND (taux: 3.30)',
    debit: 'BANK_003',
    beneficiaire: 'Compte Courant Principal',
    beneficiaire_id: 'BANK_001',
    credit: 'BANK_001',
    compte_id: 'BANK_003',
    encaissement: 49500.0,
    decaissement: 15000.0
  },
  {
    id_transaction: 'TXN_010',
    domaine_id: 'DOM_PERSONNEL',
    source: 'SALAIRES',
    source_id: 'PAIE202501',
    date_transaction: '2025-01-27',
    heure: '08:00',
    type_transaction: 'VIREMENT_SALAIRES',
    type_reglement: 'VIREMENT_MULTIPLE',
    montant: 85000.0,
    montant_calculer: 84850.0,
    numero_justificatif: 'SAL240127001',
    date_validation: '2025-01-27',
    est_valide: true,
    etat: 'VALIDE',
    observation: 'Virement salaires janvier 2025 - 15 employés',
    debit: 'BANK_001',
    beneficiaire: 'Employés',
    beneficiaire_id: 'MULT_EMP',
    credit: 'EXTERNE',
    compte_id: 'BANK_001',
    encaissement: 0,
    decaissement: 85000.0
  }
]

const TransactionsPage = () => {
  // States
  const [selectedOperation, setSelectedOperation] = useState('')
  const [transactions, setTransactions] = useState<TransactionType[]>(initialTransactions)
  const [openModal, setOpenModal] = useState(false)
  const [modalType, setModalType] = useState('')

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    montant: '',
    compteSource: '',
    compteBeneficiaire: '',
    libelle: '',
    reference: ''
  })

  // Menu operations
  const operations = [
    {
      id: 'versement-caisse-banque',
      label: 'Versement Caisse/Banque',
      icon: 'tabler-arrow-up-circle',
      color: '#7367F0'
    },
    { id: 'virement-banque', label: 'Virement Banque/Banque', icon: 'tabler-arrows-exchange', color: '#28C76F' },
    { id: 'retrait-banque', label: 'Retrait Banque/Caisse', icon: 'tabler-arrow-down-circle', color: '#FF9F43' },
    { id: 'frais-bancaire', label: 'Frais Bancaire', icon: 'tabler-receipt', color: '#EA5455' },
    { id: 'ajouter-recette', label: 'Ajouter Recette de Caisse', icon: 'tabler-circle-plus', color: '#00CFE8' },
    { id: 'importer-cheque', label: 'Importer Chèque Client', icon: 'tabler-file-import', color: '#8A2BE2' },
    { id: 'autre-retrait', label: 'Autre Retrait', icon: 'tabler-arrows-sort', color: '#FFA500' },
    { id: 'initialiser', label: 'Initialiser, Augmenter', icon: 'tabler-refresh', color: '#32CD32' }
  ]

  const handleOperationClick = (operationId: string) => {
    setSelectedOperation(operationId)
    setModalType(operationId)
    setOpenModal(true)
  }

  const handleCloseModal = () => {
    setOpenModal(false)
    setFormData({
      date: new Date().toISOString().split('T')[0],
      montant: '',
      compteSource: '',
      compteBeneficiaire: '',
      libelle: '',
      reference: ''
    })
  }

  const handleValidate = () => {
    // Find source and beneficiary accounts
    const sourceAccount = accounts.find(a => a.libelle_compte === formData.compteSource)
    const beneficiaryAccount = accounts.find(a => a.libelle_compte === formData.compteBeneficiaire)

    // Create new transaction with proper schema structure
    const newTransaction: TransactionType = {
      id_transaction: `TXN_${Date.now()}`,
      domaine_id: 'DOM_TRESORERIE',
      source: sourceAccount?.id_compte || '',
      source_id: sourceAccount?.id_compte || '',
      date_transaction: formData.date,
      heure: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      type_transaction: modalType.toUpperCase().replace('-', '_'),
      type_reglement: modalType.includes('cheque') ? 'CHEQUE' : modalType.includes('virement') ? 'VIREMENT' : 'ESPECES',
      montant: parseFloat(formData.montant) || 0,
      montant_calculer: parseFloat(formData.montant) || 0,
      numero_justificatif: `${modalType.substring(0, 3).toUpperCase()}${Date.now()}`,
      date_validation: formData.date,
      est_valide: true,
      etat: 'VALIDE',
      observation: formData.libelle,
      debit: sourceAccount?.id_compte || '',
      beneficiaire: beneficiaryAccount?.libelle_compte || '',
      beneficiaire_id: beneficiaryAccount?.id_compte || '',
      credit: beneficiaryAccount?.id_compte || '',
      compte_id: sourceAccount?.id_compte || '',
      encaissement:
        modalType.includes('recette') || modalType.includes('retrait') ? parseFloat(formData.montant) || 0 : 0,
      decaissement:
        modalType.includes('versement') || modalType.includes('virement') || modalType.includes('frais')
          ? parseFloat(formData.montant) || 0
          : 0
    }

    setTransactions([newTransaction, ...transactions])
    handleCloseModal()
  }

  const getModalTitle = () => {
    const titles: { [key: string]: string } = {
      'versement-caisse-banque': 'Versement Caisse vers Banque',
      'virement-banque': 'Virement Bancaire',
      'retrait-banque': 'Retrait Banque vers Caisse',
      'frais-bancaire': 'Frais Bancaire',
      'ajouter-recette': 'Ajouter Recette de Caisse',
      'importer-cheque': 'Importer Chèque Client',
      'autre-retrait': 'Autre Retrait',
      initialiser: 'Initialiser/Augmenter Compte'
    }

    return titles[modalType] || 'Transaction'
  }

  const getFilteredAccounts = (type?: 'source' | 'beneficiaire') => {
    if (modalType === 'versement-caisse-banque') {
      return type === 'source' ? accounts.filter(a => a.type === 'caisse') : accounts.filter(a => a.type === 'banque')
    }

    if (modalType === 'virement-banque') {
      return accounts.filter(a => a.type === 'banque')
    }

    if (modalType === 'retrait-banque') {
      return type === 'source' ? accounts.filter(a => a.type === 'banque') : accounts.filter(a => a.type === 'caisse')
    }

    return accounts
  }

  return (
    <Grid container spacing={3}>
      {/* Menu des opérations */}
      <Grid size={{ xs: 12, md: 3 }}>
        <Card>
          <CardHeader title='Opérations Bancaires' />
          <CardContent sx={{ p: 0 }}>
            <List>
              {operations.map(operation => (
                <ListItem key={operation.id} disablePadding>
                  <ListItemButton
                    onClick={() => handleOperationClick(operation.id)}
                    selected={selectedOperation === operation.id}
                  >
                    <ListItemIcon>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: `${operation.color}20`,
                          color: operation.color
                        }}
                      >
                        <i className={operation.icon} style={{ fontSize: '1rem' }} />
                      </Box>
                    </ListItemIcon>
                    <ListItemText primary={operation.label} primaryTypographyProps={{ variant: 'body2' }} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>

      {/* Zone principale */}
      <Grid size={{ xs: 12, md: 9 }}>
        {/* Période et filtres */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box display='flex' alignItems='center' gap={2} flexWrap='wrap'>
              <TextField
                type='date'
                label='Du'
                size='small'
                defaultValue='2025-01-31'
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                type='date'
                label='Au'
                size='small'
                defaultValue='2025-01-31'
                InputLabelProps={{ shrink: true }}
              />
              <Button variant='contained' size='small'>
                Période
              </Button>
              <Button variant='outlined' size='small' startIcon={<i className='tabler-search' />}>
                Rechercher
              </Button>
              <Button variant='outlined' size='small' startIcon={<i className='tabler-download' />}>
                Extrait
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Comptes */}
        <Card sx={{ mb: 3 }}>
          <CardHeader title='Comptes' />
          <CardContent>
            <TableContainer component={Paper} variant='outlined'>
              <Table size='small'>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Nom</TableCell>
                    <TableCell>RIB</TableCell>
                    <TableCell align='right'>Solde</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {accounts.map(account => (
                    <TableRow key={account.id_compte}>
                      <TableCell>{account.id_compte}</TableCell>
                      <TableCell>
                        <Box display='flex' alignItems='center' gap={1}>
                          <i className={account.type === 'caisse' ? 'tabler-cash' : 'tabler-building-bank'} />
                          <Box>
                            <Typography variant='body2' fontWeight='medium'>
                              {account.libelle_compte}
                            </Typography>
                            {account.banque && (
                              <Typography variant='caption' color='text.secondary'>
                                {account.banque.nom_banque}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2' sx={{ fontFamily: 'monospace' }}>
                          {account.banque?.rib || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell align='right'>
                        <Typography variant='body2' color={account.solde >= 0 ? 'success.main' : 'error.main'}>
                          {account.solde.toLocaleString('fr-FR', {
                            style: 'currency',
                            currency: account.devise_id === 'EUR' ? 'EUR' : 'TND',
                            currencyDisplay: 'code'
                          })}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Transactions */}
        <Card>
          <CardHeader title='Transactions' />
          <CardContent>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Heure</TableCell>
                    <TableCell>Justificatif</TableCell>
                    <TableCell>Source</TableCell>
                    <TableCell>Bénéficiaire</TableCell>
                    <TableCell>Libellé</TableCell>
                    <TableCell align='right'>Encaissement</TableCell>
                    <TableCell align='right'>Décaissement</TableCell>
                    <TableCell>État</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.map(transaction => (
                    <TableRow key={transaction.id_transaction}>
                      <TableCell>
                        <Typography variant='body2'>
                          {new Date(transaction.date_transaction).toLocaleDateString('fr-FR')}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{transaction.heure}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2' sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                          {transaction.numero_justificatif}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{transaction.source}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{transaction.beneficiaire}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant='body2'>{transaction.observation}</Typography>
                          <Chip
                            label={transaction.type_transaction.replace('_', ' ')}
                            size='small'
                            color='primary'
                            variant='outlined'
                            sx={{ fontSize: '0.7rem', height: '20px' }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell align='right'>
                        {transaction.encaissement > 0 && (
                          <Typography color='success.main' variant='body2'>
                            +
                            {transaction.encaissement.toLocaleString('fr-FR', {
                              style: 'currency',
                              currency: 'TND',
                              currencyDisplay: 'code'
                            })}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell align='right'>
                        {transaction.decaissement > 0 && (
                          <Typography color='error.main' variant='body2'>
                            -
                            {transaction.decaissement.toLocaleString('fr-FR', {
                              style: 'currency',
                              currency: 'TND',
                              currencyDisplay: 'code'
                            })}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={transaction.etat}
                          size='small'
                          color={
                            transaction.etat === 'VALIDE'
                              ? 'success'
                              : transaction.etat === 'EN_ATTENTE'
                                ? 'warning'
                                : 'error'
                          }
                          variant='tonal'
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Totaux */}
            <Box display='flex' justifyContent='flex-end' mt={2} gap={4}>
              <Typography variant='body2'>
                <strong>Total Encaissements: </strong>
                <span style={{ color: 'green' }}>
                  {transactions
                    .reduce((sum, t) => sum + t.encaissement, 0)
                    .toLocaleString('fr-FR', { style: 'currency', currency: 'TND', currencyDisplay: 'code' })}
                </span>
              </Typography>
              <Typography variant='body2'>
                <strong>Total Décaissements: </strong>
                <span style={{ color: 'red' }}>
                  {transactions
                    .reduce((sum, t) => sum + t.decaissement, 0)
                    .toLocaleString('fr-FR', { style: 'currency', currency: 'TND', currencyDisplay: 'code' })}
                </span>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Modal pour les opérations */}
      <Dialog open={openModal} onClose={handleCloseModal} maxWidth='md' fullWidth>
        <DialogTitle>{getModalTitle()}</DialogTitle>
        <DialogContent>
          <Box display='flex' flexDirection='column' gap={3} pt={2}>
            <TextField
              type='date'
              label='Date'
              value={formData.date}
              onChange={e => setFormData({ ...formData, date: e.target.value })}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label='Montant à Transférer'
              type='number'
              value={formData.montant}
              onChange={e => setFormData({ ...formData, montant: e.target.value })}
              fullWidth
              InputProps={{
                endAdornment: 'TND'
              }}
            />

            <Autocomplete
              options={getFilteredAccounts('source')}
              getOptionLabel={option => `${option.libelle_compte} (${option.id_compte})`}
              renderInput={params => <TextField {...params} label='Compte Source' />}
              onChange={(_, value) => setFormData({ ...formData, compteSource: value?.libelle_compte || '' })}
            />

            {(modalType === 'versement-caisse-banque' ||
              modalType === 'virement-banque' ||
              modalType === 'retrait-banque') && (
              <Autocomplete
                options={getFilteredAccounts('beneficiaire')}
                getOptionLabel={option => `${option.libelle_compte} (${option.id_compte})`}
                renderInput={params => <TextField {...params} label='Compte Bénéficiaire' />}
                onChange={(_, value) => setFormData({ ...formData, compteBeneficiaire: value?.libelle_compte || '' })}
              />
            )}

            <TextField
              label='Libellé'
              value={formData.libelle}
              onChange={e => setFormData({ ...formData, libelle: e.target.value })}
              fullWidth
              multiline
              rows={2}
            />

            <TextField
              label='Référence'
              value={formData.reference}
              onChange={e => setFormData({ ...formData, reference: e.target.value })}
              fullWidth
            />

            {formData.compteSource && (
              <Box display='flex' justifyContent='space-between' alignItems='center' p={2} borderRadius={1}>
                <Typography variant='h6'>Solde Compte Source:</Typography>
                <Typography variant='h6' color='primary'>
                  {(() => {
                    const account = accounts.find(a => a.libelle_compte === formData.compteSource)

                    return account
                      ? account.solde.toLocaleString('fr-FR', {
                          style: 'currency',
                          currency: account.devise_id === 'EUR' ? 'EUR' : 'TND',
                          currencyDisplay: 'code'
                        })
                      : '0,000'
                  })()}
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} variant='outlined'>
            Annuler
          </Button>
          <Button variant='contained' onClick={handleValidate} disabled={!formData.compteSource || !formData.montant}>
            Valider
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default TransactionsPage
