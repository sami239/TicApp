'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

import { useParams } from 'next/navigation'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CardHeader from '@mui/material/CardHeader'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Grid from '@mui/material/Grid2'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import type { TextFieldProps } from '@mui/material/TextField'

// Third-party Imports
import classnames from 'classnames'
import { rankItem } from '@tanstack/match-sorter-utils'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
  getPaginationRowModel,
  getSortedRowModel
} from '@tanstack/react-table'
import type { ColumnDef, FilterFn } from '@tanstack/table-core'
import type { RankingInfo } from '@tanstack/match-sorter-utils'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@/components/TablePaginationComponent'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

declare module '@tanstack/table-core' {
  interface FilterFns {
    fuzzy: FilterFn<unknown>
  }
  interface FilterMeta {
    itemRank: RankingInfo
  }
}

// Default translations
const defaultTranslations = {
  fournisseur: {
    title: 'Liste des Fournisseurs',
    subtitle: 'Gestion et suivi des fournisseurs',
    fields: {
      code: 'Code Fournisseur',
      nomComplet: 'Nom Complet',
      email: 'Email',
      telephone: 'Téléphone',
      telephone2: 'Téléphone 2',
      telephone3: 'Téléphone 3',
      region: 'Région',
      typeFournisseur: 'Type Fournisseur',
      montantAchats: "Montant d'Achats",
      commandesCount: 'Nb Commandes',
      status: 'Statut',
      derniereCommande: 'Dernière Commande',
      adresse: 'Adresse',
      delegation: 'Délégation',
      secteur: 'Secteur',
      categorie: 'Catégorie',
      matriculeFiscal: 'Matricule Fiscal',
      cin: 'CIN',
      dateNaissance: 'Date de Naissance',
      contact: 'Contact Principal',
      activiteCommerciale: 'Activité Commerciale',
      compteBancaire: 'Compte Bancaire',
      observation: 'Observation',
      delaiPaiement: 'Délai de Paiement',
      conditions: 'Conditions'
    },
    placeholders: {
      search: 'Rechercher un fournisseur...',
      code: 'Ex: FOUR001',
      nomComplet: 'Nom de la société ou du fournisseur',
      email: 'exemple@email.com',
      telephone: '+216 XX XXX XXX',
      telephone2: 'Téléphone secondaire',
      telephone3: 'Téléphone tertiaire',
      adresse: 'Adresse complète du fournisseur',
      delegation: 'Délégation',
      secteur: 'Secteur',
      matriculeFiscal: 'Matricule fiscal',
      cin: 'Numéro CIN',
      activiteCommerciale: "Secteur d'activité",
      compteBancaire: 'RIB ou IBAN',
      observation: 'Notes et commentaires...',
      delaiPaiement: 'Ex: 30 jours',
      conditions: 'Conditions particulières...'
    },
    labels: {
      commandes: 'commandes'
    },
    actions: {
      newFournisseur: 'Nouveau Fournisseur',
      viewCommandes: 'Voir Commandes',
      activate: 'Activer',
      deactivate: 'Désactiver'
    },
    modal: {
      createTitle: 'Créer un Nouveau Fournisseur',
      editTitle: 'Modifier le Fournisseur',
      sections: {
        basicInfo: 'Informations de Base',
        contactInfo: 'Informations de Contact',
        locationInfo: 'Informations de Localisation',
        businessInfo: 'Informations Commerciales',
        personalInfo: 'Informations Personnelles',
        additionalInfo: 'Informations Supplémentaires',
        fournisseurParams: 'Paramètres Fournisseur',
        statistics: 'Statistiques'
      }
    },
    params: {
      horsFacturation: 'Hors Facturation',
      sansRedevance: 'Sans taux de redevance',
      nonAssujetti: 'Non assujetti à la TVA',
      inactif: 'Inactif'
    }
  },
  common: {
    status: {
      active: 'Actif',
      inactive: 'Inactif'
    },
    actions: {
      create: 'Créer',
      update: 'Modifier',
      cancel: 'Annuler',
      delete: 'Supprimer',
      view: 'Voir',
      duplicate: 'Dupliquer'
    },
    labels: {
      actions: 'Actions',
      moreOptions: "Plus d'options",
      copy: 'Copie',
      never: 'Jamais'
    }
  }
}

// Translation helper function
const getTranslation = (t: any, key: string): string => {
  try {
    const value = t(key)

    if (value && value !== key && !value.startsWith('Missing translation')) {
      return value
    }
  } catch (error) {
    // Fallback to default translation
  }

  const keys = key.split('.')
  let result: any = defaultTranslations

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k]
    } else {
      return key
    }
  }

  return typeof result === 'string' ? result : key
}

// Types
type FournisseurType = {
  id: string
  code: string
  nomComplet: string
  email: string
  telephone: string
  adresse: string
  region: string
  categorie: string
  matriculeFiscal: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
  commandesCount: number
  montantAchats: number
  derniereCommande: string
  contact: string
  typeFournisseur: 'fabricant' | 'distributeur' | 'service' | 'import'
  delaiPaiement: string
}

// Dummy data
const fournisseursData: FournisseurType[] = [
  {
    id: '1',
    code: 'FOUR001',
    nomComplet: 'TechnoSoft Solutions SARL',
    email: 'contact@technosoft.tn',
    telephone: '+216 71 234 567',
    adresse: 'Zone Industrielle, Ariana',
    region: 'Ariana',
    categorie: 'Technologie',
    matriculeFiscal: '1234567890',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-03-10',
    commandesCount: 45,
    montantAchats: 125000,
    derniereCommande: '2024-03-08',
    contact: 'Ahmed Khalil',
    typeFournisseur: 'fabricant',
    delaiPaiement: '30 jours'
  },
  {
    id: '2',
    code: 'FOUR002',
    nomComplet: 'Distribution Electroplus',
    email: 'commercial@electroplus.tn',
    telephone: '+216 73 456 789',
    adresse: 'Avenue de la République, Sfax',
    region: 'Sfax',
    categorie: 'Électronique',
    matriculeFiscal: '0987654321',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-03-12',
    commandesCount: 67,
    montantAchats: 89000,
    derniereCommande: '2024-03-11',
    contact: 'Fatma Ben Salem',
    typeFournisseur: 'distributeur',
    delaiPaiement: '45 jours'
  },
  {
    id: '3',
    code: 'FOUR003',
    nomComplet: 'Services Maintenance Pro',
    email: 'info@maintenancepro.tn',
    telephone: '+216 22 345 678',
    adresse: 'Rue Habib Bourguiba, Tunis',
    region: 'Tunis',
    categorie: 'Services',
    matriculeFiscal: '1122334455',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-03-05',
    commandesCount: 23,
    montantAchats: 35000,
    derniereCommande: '2024-03-01',
    contact: 'Omar Mansouri',
    typeFournisseur: 'service',
    delaiPaiement: '15 jours'
  },
  {
    id: '4',
    code: 'FOUR004',
    nomComplet: 'Import Export Méditerranée',
    email: 'contact@import-med.tn',
    telephone: '+216 74 567 890',
    adresse: 'Port de Rades, Ben Arous',
    region: 'Ben Arous',
    categorie: 'Import',
    matriculeFiscal: '5566778899',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-03-15',
    commandesCount: 89,
    montantAchats: 185000,
    derniereCommande: '2024-03-14',
    contact: 'Sami Bouaziz',
    typeFournisseur: 'import',
    delaiPaiement: '60 jours'
  },
  {
    id: '5',
    code: 'FOUR005',
    nomComplet: 'Matériaux Construction Plus',
    email: 'vente@construction-plus.tn',
    telephone: '+216 25 678 901',
    adresse: 'Zone Industrielle, Monastir',
    region: 'Monastir',
    categorie: 'Construction',
    matriculeFiscal: '9988776655',
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-28',
    commandesCount: 12,
    montantAchats: 25000,
    derniereCommande: '2024-02-25',
    contact: 'Nadia Triki',
    typeFournisseur: 'fabricant',
    delaiPaiement: '30 jours'
  },
  {
    id: '6',
    code: 'FOUR006',
    nomComplet: 'Alimentaire Frais Tunisie',
    email: 'commande@alimentaire-frais.tn',
    telephone: '+216 76 789 012',
    adresse: 'Marché Central, Sousse',
    region: 'Sousse',
    categorie: 'Alimentaire',
    matriculeFiscal: '4433221100',
    status: 'active',
    createdAt: '2024-02-15',
    updatedAt: '2024-03-18',
    commandesCount: 156,
    montantAchats: 95000,
    derniereCommande: '2024-03-16',
    contact: 'Hichem Belhaj',
    typeFournisseur: 'distributeur',
    delaiPaiement: '7 jours'
  }
]

const fuzzyFilter: FilterFn<any> = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)

  addMeta({ itemRank })

  return itemRank.passed
}

const DebouncedInput = ({
  value: initialValue,
  onChange,
  debounce = 500,
  ...props
}: {
  value: string | number
  onChange: (value: string | number) => void
  debounce?: number
} & Omit<TextFieldProps, 'onChange'>) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)

    return () => clearTimeout(timeout)
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

// Column Definitions
const columnHelper = createColumnHelper<FournisseurType>()

const ListeFournisseurPage = () => {
  // Translation hook with fallback
  const t = (key: string) => getTranslation(null, key)

  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<FournisseurType[]>(fournisseursData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedFournisseur, setSelectedFournisseur] = useState<FournisseurType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuFournisseur, setMenuFournisseur] = useState<FournisseurType | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    nomComplet: '',
    email: '',
    telephone: '',
    telephone2: '',
    telephone3: '',
    adresse: '',
    region: '',
    delegation: '',
    secteur: '',
    categorie: '',
    matriculeFiscal: '',
    cin: '',
    dateNaissance: '',
    status: 'active' as 'active' | 'inactive',
    typeFournisseur: 'fabricant' as 'fabricant' | 'distributeur' | 'service' | 'import',
    contact: '',
    activiteCommerciale: '',
    compteBancaire: '',
    observation: '',
    delaiPaiement: '',
    conditions: '',
    horsFacturation: false,
    sansRedevance: false,
    nonAssujetti: false,
    inactif: false
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, fournisseur: FournisseurType) => {
    setAnchorEl(event.currentTarget)
    setMenuFournisseur(fournisseur)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuFournisseur(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<FournisseurType, any>[]>(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: table.getToggleAllRowsSelectedHandler()
            }}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: row.getToggleSelectedHandler()
            }}
          />
        )
      },
      columnHelper.accessor('code', {
        header: t('fournisseur.fields.code'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary'>
            {row.original.code}
          </Typography>
        )
      }),
      columnHelper.accessor('nomComplet', {
        header: t('fournisseur.fields.nomComplet'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className='w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center'>
              <i className='tabler-building text-secondary text-lg' />
            </div>
            <div className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
              <Typography className='font-medium' color='text.primary'>
                {row.original.nomComplet}
              </Typography>
              <Typography variant='body2' color='text.secondary'>
                {row.original.email}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('contact', {
        header: t('fournisseur.fields.contact'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-user text-primary text-sm' />
            <Typography color='text.primary'>{row.original.contact}</Typography>
          </div>
        )
      }),
      columnHelper.accessor('telephone', {
        header: t('fournisseur.fields.telephone'),
        cell: ({ row }) => <Typography color='text.primary'>{row.original.telephone}</Typography>
      }),
      columnHelper.accessor('region', {
        header: t('fournisseur.fields.region'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-map-pin text-secondary text-sm' />
            <Typography color='text.primary'>{row.original.region}</Typography>
          </div>
        )
      }),
      columnHelper.accessor('typeFournisseur', {
        header: t('fournisseur.fields.typeFournisseur'),
        cell: ({ row }) => (
          <Chip
            label={row.original.typeFournisseur}
            size='small'
            variant='outlined'
            color={
              row.original.typeFournisseur === 'fabricant'
                ? 'primary'
                : row.original.typeFournisseur === 'distributeur'
                  ? 'success'
                  : row.original.typeFournisseur === 'service'
                    ? 'warning'
                    : 'info'
            }
          />
        )
      }),
      columnHelper.accessor('montantAchats', {
        header: t('fournisseur.fields.montantAchats'),
        cell: ({ row }) => (
          <Typography color='text.primary' className='font-medium'>
            {new Intl.NumberFormat('fr-TN', {
              style: 'currency',
              currency: 'TND'
            }).format(row.original.montantAchats)}
          </Typography>
        )
      }),
      columnHelper.accessor('commandesCount', {
        header: t('fournisseur.fields.commandesCount'),
        cell: ({ row }) => (
          <Chip
            label={`${row.original.commandesCount} ${t('fournisseur.labels.commandes')}`}
            size='small'
            variant='outlined'
            color='secondary'
          />
        )
      }),
      columnHelper.accessor('status', {
        header: t('fournisseur.fields.status'),
        cell: ({ row }) => (
          <Chip
            label={row.original.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
            size='small'
            color={row.original.status === 'active' ? 'success' : 'error'}
            variant='tonal'
          />
        )
      }),
      columnHelper.accessor('delaiPaiement', {
        header: t('fournisseur.fields.delaiPaiement'),
        cell: ({ row }) => <Chip label={row.original.delaiPaiement} size='small' variant='outlined' color='info' />
      }),
      columnHelper.accessor('id', {
        header: t('common.labels.actions'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleEditFournisseur(row.original)}
              title={t('common.actions.update')}
            >
              <i className='tabler-edit' />
            </IconButton>
            <IconButton
              size='small'
              color='info'
              onClick={() => handleViewCommandes(row.original)}
              title={t('fournisseur.actions.viewCommandes')}
            >
              <i className='tabler-shopping-cart' />
            </IconButton>
            <IconButton
              size='small'
              onClick={e => handleMenuOpen(e, row.original)}
              title={t('common.labels.moreOptions')}
            >
              <i className='tabler-dots-vertical' />
            </IconButton>
          </div>
        ),
        enableSorting: false
      })
    ],
    [isRTL]
  )

  const table = useReactTable({
    data,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter
    },
    state: {
      rowSelection,
      globalFilter
    },
    initialState: {
      pagination: {
        pageSize: 10
      }
    },
    enableRowSelection: true,
    globalFilterFn: fuzzyFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
  })

  // Handle functions
  const handleCreateFournisseur = () => {
    setSelectedFournisseur(null)
    setIsEditing(false)
    setFormData({
      code: '',
      nomComplet: '',
      email: '',
      telephone: '',
      telephone2: '',
      telephone3: '',
      adresse: '',
      region: '',
      delegation: '',
      secteur: '',
      categorie: '',
      matriculeFiscal: '',
      cin: '',
      dateNaissance: '',
      status: 'active',
      typeFournisseur: 'fabricant',
      contact: '',
      activiteCommerciale: '',
      compteBancaire: '',
      observation: '',
      delaiPaiement: '',
      conditions: '',
      horsFacturation: false,
      sansRedevance: false,
      nonAssujetti: false,
      inactif: false
    })
    setOpenDialog(true)
  }

  const handleEditFournisseur = (fournisseur: FournisseurType) => {
    setSelectedFournisseur(fournisseur)
    setIsEditing(true)
    setFormData({
      code: fournisseur.code,
      nomComplet: fournisseur.nomComplet,
      email: fournisseur.email,
      telephone: fournisseur.telephone,
      telephone2: '',
      telephone3: '',
      adresse: fournisseur.adresse,
      region: fournisseur.region,
      delegation: '',
      secteur: '',
      categorie: fournisseur.categorie,
      matriculeFiscal: fournisseur.matriculeFiscal,
      cin: '',
      dateNaissance: '',
      status: fournisseur.status,
      typeFournisseur: fournisseur.typeFournisseur,
      contact: fournisseur.contact,
      activiteCommerciale: '',
      compteBancaire: '',
      observation: '',
      delaiPaiement: fournisseur.delaiPaiement,
      conditions: '',
      horsFacturation: false,
      sansRedevance: false,
      nonAssujetti: false,
      inactif: false
    })
    setOpenDialog(true)
  }

  const handleViewFournisseur = (fournisseur: FournisseurType) => {
    setSelectedFournisseur(fournisseur)
    setIsEditing(false)
    setFormData({
      code: fournisseur.code,
      nomComplet: fournisseur.nomComplet,
      email: fournisseur.email,
      telephone: fournisseur.telephone,
      telephone2: '',
      telephone3: '',
      adresse: fournisseur.adresse,
      region: fournisseur.region,
      delegation: '',
      secteur: '',
      categorie: fournisseur.categorie,
      matriculeFiscal: fournisseur.matriculeFiscal,
      cin: '',
      dateNaissance: '',
      status: fournisseur.status,
      typeFournisseur: fournisseur.typeFournisseur,
      contact: fournisseur.contact,
      activiteCommerciale: '',
      compteBancaire: '',
      observation: '',
      delaiPaiement: fournisseur.delaiPaiement,
      conditions: '',
      horsFacturation: false,
      sansRedevance: false,
      nonAssujetti: false,
      inactif: false
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleViewCommandes = (fournisseur: FournisseurType) => {
    window.location.href = `/${locale}/dashboards/liste-commande?fournisseur=${fournisseur.id}`
  }

  const handleDuplicateFournisseur = (fournisseur: FournisseurType) => {
    const newFournisseur: FournisseurType = {
      ...fournisseur,
      id: Date.now().toString(),
      code: `${fournisseur.code}_COPY`,
      nomComplet: `${fournisseur.nomComplet} (${t('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      commandesCount: 0,
      montantAchats: 0,
      derniereCommande: ''
    }

    setData(prev => [...prev, newFournisseur])
    handleMenuClose()
  }

  const handleToggleStatus = (fournisseurId: string) => {
    setData(prev =>
      prev.map(fournisseur =>
        fournisseur.id === fournisseurId
          ? {
              ...fournisseur,
              status: fournisseur.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : fournisseur
      )
    )
    handleMenuClose()
  }

  const handleDeleteFournisseur = (fournisseurId: string) => {
    setData(prev => prev.filter(fournisseur => fournisseur.id !== fournisseurId))
    handleMenuClose()
  }

  const handleSaveFournisseur = () => {
    if (isEditing && selectedFournisseur) {
      setData(prev =>
        prev.map(fournisseur =>
          fournisseur.id === selectedFournisseur.id
            ? {
                ...fournisseur,
                code: formData.code,
                nomComplet: formData.nomComplet,
                email: formData.email,
                telephone: formData.telephone,
                adresse: formData.adresse,
                region: formData.region,
                categorie: formData.categorie,
                matriculeFiscal: formData.matriculeFiscal,
                status: formData.status,
                typeFournisseur: formData.typeFournisseur,
                contact: formData.contact,
                delaiPaiement: formData.delaiPaiement,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : fournisseur
        )
      )
    } else {
      const newFournisseur: FournisseurType = {
        id: Date.now().toString(),
        code: formData.code,
        nomComplet: formData.nomComplet,
        email: formData.email,
        telephone: formData.telephone,
        adresse: formData.adresse,
        region: formData.region,
        categorie: formData.categorie,
        matriculeFiscal: formData.matriculeFiscal,
        status: formData.status,
        typeFournisseur: formData.typeFournisseur,
        contact: formData.contact,
        delaiPaiement: formData.delaiPaiement,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        commandesCount: 0,
        montantAchats: 0,
        derniereCommande: ''
      }

      setData(prev => [...prev, newFournisseur])
    }

    setOpenDialog(false)
    setSelectedFournisseur(null)
  }

  const handleFormChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}>
      <Card>
        <CardHeader
          className='flex-wrap gap-x-4 gap-y-2'
          title={
            <Typography variant='h5' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('fournisseur.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {t('fournisseur.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={t('fournisseur.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateFournisseur}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {t('fournisseur.actions.newFournisseur')}
              </Button>
            </div>
          }
        />

        <div className='overflow-x-auto'>
          <table className={tableStyles.table} dir={isRTL ? 'rtl' : 'ltr'}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>
                      {header.isPlaceholder ? null : (
                        <div
                          className={classnames({
                            'flex items-center': header.column.getIsSorted(),
                            'cursor-pointer select-none': header.column.getCanSort()
                          })}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <i className='tabler-chevron-up text-xl' />,
                            desc: <i className='tabler-chevron-down text-xl' />
                          }[header.column.getIsSorted() as 'asc' | 'desc'] ?? null}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table
                .getRowModel()
                .rows.slice(0, table.getState().pagination.pageSize)
                .map(row => {
                  return (
                    <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                      {row.getVisibleCells().map(cell => (
                        <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                      ))}
                    </tr>
                  )
                })}
            </tbody>
          </table>
        </div>
        <TablePagination
          component={() => <TablePaginationComponent table={table} />}
          count={table.getFilteredRowModel().rows.length}
          rowsPerPage={table.getState().pagination.pageSize}
          page={table.getState().pagination.pageIndex}
          onPageChange={(_, page) => {
            table.setPageIndex(page)
          }}
          onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
        />
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth='lg'
        fullWidth
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <DialogTitle dir={isRTL ? 'rtl' : 'ltr'}>
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${isEditing ? 'tabler-edit' : 'tabler-plus'} text-xl`} />
            <Typography>
              {isEditing
                ? `${t('fournisseur.modal.editTitle')} ${selectedFournisseur?.nomComplet}`
                : t('fournisseur.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className={`mbe-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <i className='tabler-building text-lg' />
                {t('fournisseur.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Code and Status */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.code')}
                value={formData.code}
                placeholder={t('fournisseur.placeholders.code')}
                onChange={e => handleFormChange('code', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {t('fournisseur.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedFournisseur !== null}
                      color='success'
                    />
                  }
                  label={
                    <Typography dir={isRTL ? 'rtl' : 'ltr'}>
                      {formData.status === 'active' ? t('common.status.active') : t('common.status.inactive')}
                    </Typography>
                  }
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                />
              </div>
            </Grid>

            {/* Nom Complet */}
            <Grid size={{ xs: 12, sm: 8 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.nomComplet')}
                value={formData.nomComplet}
                placeholder={t('fournisseur.placeholders.nomComplet')}
                onChange={e => handleFormChange('nomComplet', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Type Fournisseur */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedFournisseur !== null}>
                <InputLabel>{t('fournisseur.fields.typeFournisseur')}</InputLabel>
                <Select
                  value={formData.typeFournisseur}
                  label={t('fournisseur.fields.typeFournisseur')}
                  onChange={e => handleFormChange('typeFournisseur', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='fabricant'>Fabricant</MenuItem>
                  <MenuItem value='distributeur'>Distributeur</MenuItem>
                  <MenuItem value='service'>Prestataire de Services</MenuItem>
                  <MenuItem value='import'>Importateur</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Contact Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-phone text-lg' />
                {t('fournisseur.modal.sections.contactInfo')}
              </Typography>
            </Grid>

            {/* Contact Principal */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.contact')}
                value={formData.contact}
                onChange={e => handleFormChange('contact', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Email */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.email')}
                type='email'
                value={formData.email}
                placeholder={t('fournisseur.placeholders.email')}
                onChange={e => handleFormChange('email', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Téléphone Principal */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.telephone')}
                value={formData.telephone}
                placeholder={t('fournisseur.placeholders.telephone')}
                onChange={e => handleFormChange('telephone', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Délai de Paiement */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.delaiPaiement')}
                value={formData.delaiPaiement}
                placeholder={t('fournisseur.placeholders.delaiPaiement')}
                onChange={e => handleFormChange('delaiPaiement', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Location Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-map-pin text-lg' />
                {t('fournisseur.modal.sections.locationInfo')}
              </Typography>
            </Grid>

            {/* Région */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedFournisseur !== null}>
                <InputLabel>{t('fournisseur.fields.region')}</InputLabel>
                <Select
                  value={formData.region}
                  label={t('fournisseur.fields.region')}
                  onChange={e => handleFormChange('region', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='Tunis'>Tunis</MenuItem>
                  <MenuItem value='Ariana'>Ariana</MenuItem>
                  <MenuItem value='Ben Arous'>Ben Arous</MenuItem>
                  <MenuItem value='Sfax'>Sfax</MenuItem>
                  <MenuItem value='Sousse'>Sousse</MenuItem>
                  <MenuItem value='Monastir'>Monastir</MenuItem>
                  <MenuItem value='Nabeul'>Nabeul</MenuItem>
                  <MenuItem value='Bizerte'>Bizerte</MenuItem>
                  <MenuItem value='Gabès'>Gabès</MenuItem>
                  <MenuItem value='Autre'>Autre</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Catégorie */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedFournisseur !== null}>
                <InputLabel>{t('fournisseur.fields.categorie')}</InputLabel>
                <Select
                  value={formData.categorie}
                  label={t('fournisseur.fields.categorie')}
                  onChange={e => handleFormChange('categorie', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='Technologie'>Technologie</MenuItem>
                  <MenuItem value='Électronique'>Électronique</MenuItem>
                  <MenuItem value='Services'>Services</MenuItem>
                  <MenuItem value='Construction'>Construction</MenuItem>
                  <MenuItem value='Alimentaire'>Alimentaire</MenuItem>
                  <MenuItem value='Import'>Import</MenuItem>
                  <MenuItem value='Autre'>Autre</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Matricule Fiscal */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.matriculeFiscal')}
                value={formData.matriculeFiscal}
                placeholder={t('fournisseur.placeholders.matriculeFiscal')}
                onChange={e => handleFormChange('matriculeFiscal', e.target.value)}
                disabled={!isEditing && selectedFournisseur !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Adresse */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.adresse')}
                value={formData.adresse}
                placeholder={t('fournisseur.placeholders.adresse')}
                onChange={e => handleFormChange('adresse', e.target.value)}
                multiline
                rows={3}
                disabled={!isEditing && selectedFournisseur !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Additional Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-settings text-lg' />
                {t('fournisseur.modal.sections.additionalInfo')}
              </Typography>
            </Grid>

            {/* Conditions */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={t('fournisseur.fields.conditions')}
                value={formData.conditions}
                placeholder={t('fournisseur.placeholders.conditions')}
                onChange={e => handleFormChange('conditions', e.target.value)}
                multiline
                rows={3}
                disabled={!isEditing && selectedFournisseur !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Statistics Section (for editing existing suppliers) */}
            {selectedFournisseur && (
              <>
                <Grid size={{ xs: 12 }}>
                  <Typography
                    variant='h6'
                    className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <i className='tabler-chart-bar text-lg' />
                    {t('fournisseur.modal.sections.statistics')}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-secondary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-shopping-cart text-secondary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('fournisseur.fields.commandesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='secondary'>
                      {selectedFournisseur.commandesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-primary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-currency-dollar text-primary' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('fournisseur.fields.montantAchats')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='primary'>
                      {new Intl.NumberFormat('fr-TN', {
                        style: 'currency',
                        currency: 'TND'
                      }).format(selectedFournisseur.montantAchats)}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-success-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-calendar text-success' />
                      <Typography variant='body2' color='text.secondary'>
                        {t('fournisseur.fields.derniereCommande')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='success.main'>
                      {selectedFournisseur.derniereCommande
                        ? new Date(selectedFournisseur.derniereCommande).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')
                        : t('common.labels.never')}
                    </Typography>
                  </div>
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>

        <DialogActions className={`p-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {t('common.actions.cancel')}
          </Button>

          {(isEditing || selectedFournisseur === null) && (
            <Button
              onClick={handleSaveFournisseur}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.code || !formData.nomComplet || !formData.telephone || !formData.contact}
            >
              {isEditing ? t('common.actions.update') : t('common.actions.create')}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: isRTL ? 'left' : 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: isRTL ? 'left' : 'right'
        }}
        sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
      >
        <MenuItem onClick={() => menuFournisseur && handleViewFournisseur(menuFournisseur)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-eye mie-2' />
            <Typography>{t('common.actions.view')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFournisseur && handleViewCommandes(menuFournisseur)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-shopping-cart mie-2' />
            <Typography>{t('fournisseur.actions.viewCommandes')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFournisseur && handleDuplicateFournisseur(menuFournisseur)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-copy mie-2' />
            <Typography>{t('common.actions.duplicate')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuFournisseur && handleToggleStatus(menuFournisseur.id)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${menuFournisseur?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
            <Typography>
              {menuFournisseur?.status === 'active'
                ? t('fournisseur.actions.deactivate')
                : t('fournisseur.actions.activate')}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem
          onClick={() => menuFournisseur && handleDeleteFournisseur(menuFournisseur.id)}
          sx={{ color: 'error.main' }}
        >
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-trash mie-2' />
            <Typography>{t('common.actions.delete')}</Typography>
          </div>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default ListeFournisseurPage
