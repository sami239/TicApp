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

// Hook Imports
import { useT } from '@/hooks/useTranslations'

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

// Default translations fallback
const defaultTranslations = {
  client: {
    title: 'Liste des Clients',
    subtitle: 'Gestion et suivi de la clientèle',
    fields: {
      code: 'Code Client',
      nomComplet: 'Nom Complet',
      email: 'Email',
      telephone: 'Téléphone',
      telephone2: 'Téléphone 2',
      telephone3: 'Téléphone 3',
      region: 'Région',
      typeClient: 'Type Client',
      chiffreAffaires: "Chiffre d'Affaires",
      commandesCount: 'Nb Commandes',
      status: 'Statut',
      dernierCommande: 'Dernière Commande',
      adresse: 'Adresse',
      delegation: 'Délégation',
      secteur: 'Secteur',
      categorie: 'Catégorie',
      matriculeFiscal: 'Matricule Fiscal',
      cin: 'CIN',
      dateNaissance: 'Date de Naissance',
      vendeur: 'Vendeur',
      activiteCommerciale: 'Activité Commerciale',
      compteBancaire: 'Compte Bancaire',
      observation: 'Observation'
    },
    placeholders: {
      search: 'Rechercher un client...',
      code: 'Ex: CLI001',
      nomComplet: 'Nom et prénom ou raison sociale',
      email: 'exemple@email.com',
      telephone: '+216 XX XXX XXX',
      telephone2: 'Téléphone secondaire',
      telephone3: 'Téléphone tertiaire',
      adresse: 'Adresse complète du client',
      delegation: 'Délégation',
      secteur: 'Secteur',
      matriculeFiscal: 'Matricule fiscal',
      cin: 'Numéro CIN',
      activiteCommerciale: "Secteur d'activité",
      compteBancaire: 'RIB ou IBAN',
      observation: 'Notes et commentaires...'
    },
    labels: {
      commandes: 'commandes'
    },
    actions: {
      newClient: 'Nouveau Client',
      viewCommandes: 'Voir Commandes',
      activate: 'Activer',
      deactivate: 'Désactiver'
    },
    modal: {
      createTitle: 'Créer un Nouveau Client',
      editTitle: 'Modifier le Client',
      sections: {
        basicInfo: 'Informations de Base',
        contactInfo: 'Informations de Contact',
        locationInfo: 'Informations de Localisation',
        businessInfo: 'Informations Commerciales',
        personalInfo: 'Informations Personnelles',
        additionalInfo: 'Informations Supplémentaires',
        clientParams: 'Paramètres Client',
        statistics: 'Statistiques'
      }
    },
    params: {
      horsFacturation: 'Hors Facturation',
      sansRedevance: 'Sans taux de redevance (Si taux de redevance 1% activé)',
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

// Translation helper function with fallback
const getTranslation = (t: any, key: string): string => {
  try {
    const value = t(key)

    if (value && value !== key && !value.startsWith('Missing translation')) {
      return value
    }
  } catch (error) {
    // Fallback to default translation
  }

  // Navigate through the default translations object
  const keys = key.split('.')
  let result: any = defaultTranslations

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k]
    } else {
      return key // Return the key itself if no translation found
    }
  }

  return typeof result === 'string' ? result : key
}

// Types
type ClientType = {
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
  chiffreAffaires: number
  dernierCommande: string
  vendeur: string
  typeClient: 'particulier' | 'professionnel' | 'grossiste'
}

// Dummy data
// Updated dummy data to match the database schema
const clientsData: ClientType[] = [
  {
    id: '1',
    code: 'CLI001',
    nomComplet: 'Ahmed Ben Salem',
    email: 'ahmed.salem@email.com',
    telephone: '+216 20 123 456',
    adresse: '15 Avenue Habib Bourguiba, Cité El Khadra, Tunis 1003',
    region: 'Tunis',
    categorie: 'Particulier',
    matriculeFiscal: '1234567/A/M/000',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-03-10',
    commandesCount: 25,
    chiffreAffaires: 15750.5,
    dernierCommande: '2024-03-08',
    vendeur: 'Mohamed Ali Trabelsi',
    typeClient: 'particulier'
  },
  {
    id: '2',
    code: 'CLI002',
    nomComplet: 'SARL TechnoSoft',
    email: 'direction@technosoft.tn',
    telephone: '+216 71 234 567',
    adresse: 'Zone Industrielle Raoued, Lot 45, Ariana 2080',
    region: 'Ariana',
    categorie: 'Professionnel',
    matriculeFiscal: '0987654/B/A/000',
    status: 'active',
    createdAt: '2024-01-20',
    updatedAt: '2024-03-12',
    commandesCount: 67,
    chiffreAffaires: 125840.75,
    dernierCommande: '2024-03-11',
    vendeur: 'Fatma Khaled Ben Hassine',
    typeClient: 'professionnel'
  },
  {
    id: '3',
    code: 'CLI003',
    nomComplet: 'Leila Trabelsi',
    email: 'leila.trabelsi@gmail.com',
    telephone: '+216 22 345 678',
    adresse: 'Rue de la République, Cité Jardins, Sfax 3000',
    region: 'Sfax',
    categorie: 'Particulier',
    matriculeFiscal: '1122334/C/N/000',
    status: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-03-05',
    commandesCount: 18,
    chiffreAffaires: 9350.2,
    dernierCommande: '2024-03-01',
    vendeur: 'Omar Mansouri',
    typeClient: 'particulier'
  },
  {
    id: '4',
    code: 'CLI004',
    nomComplet: 'Distribution Plus SUARL',
    email: 'commercial@distributionplus.tn',
    telephone: '+216 73 456 789',
    adresse: 'Route de Sousse Km 2, Zone Commerciale, Monastir 5000',
    region: 'Monastir',
    categorie: 'Grossiste',
    matriculeFiscal: '5566778/D/A/000',
    status: 'active',
    createdAt: '2024-02-05',
    updatedAt: '2024-03-15',
    commandesCount: 234,
    chiffreAffaires: 485250.9,
    dernierCommande: '2024-03-14',
    vendeur: 'Sami Bouaziz',
    typeClient: 'grossiste'
  },
  {
    id: '5',
    code: 'CLI005',
    nomComplet: 'Karim Zaouali',
    email: 'k.zaouali@yahoo.fr',
    telephone: '+216 25 567 890',
    adresse: 'Avenue Farhat Hached, Centre Ville, Gabès 6000',
    region: 'Gabès',
    categorie: 'Particulier',
    matriculeFiscal: '9988776/E/N/000',
    status: 'inactive',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-28',
    commandesCount: 5,
    chiffreAffaires: 2450.0,
    dernierCommande: '2024-02-25',
    vendeur: 'Nadia Slim',
    typeClient: 'particulier'
  },
  {
    id: '6',
    code: 'CLI006',
    nomComplet: 'ELTEX Industries SARL',
    email: 'info@eltex-industries.tn',
    telephone: '+216 74 678 901',
    adresse: 'Technopole de Sousse, Bloc B2, Bureau 15, Sousse 4000',
    region: 'Sousse',
    categorie: 'Professionnel',
    matriculeFiscal: '4433221/F/A/000',
    status: 'active',
    createdAt: '2024-02-15',
    updatedAt: '2024-03-18',
    commandesCount: 89,
    chiffreAffaires: 198760.35,
    dernierCommande: '2024-03-16',
    vendeur: 'Hichem Belhaj',
    typeClient: 'professionnel'
  },
  {
    id: '7',
    code: 'CLI007',
    nomComplet: 'Mariem Hajji Ben Youssef',
    email: 'mariem.hajji@hotmail.com',
    telephone: '+216 26 789 012',
    adresse: 'Cité Olympique, Rue des Jasmins, Nabeul 8000',
    region: 'Nabeul',
    categorie: 'Particulier',
    matriculeFiscal: '7788990/G/N/000',
    status: 'active',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-20',
    commandesCount: 31,
    chiffreAffaires: 18950.4,
    dernierCommande: '2024-03-18',
    vendeur: 'Amina Ferchichi',
    typeClient: 'particulier'
  },
  {
    id: '8',
    code: 'CLI008',
    nomComplet: 'Société Méditerranéenne de Commerce',
    email: 'contact@smc-tunisia.com',
    telephone: '+216 70 345 678',
    adresse: 'Port Commercial, Zone Franche, Bizerte 7000',
    region: 'Bizerte',
    categorie: 'Grossiste',
    matriculeFiscal: '3344556/H/A/000',
    status: 'active',
    createdAt: '2024-01-10',
    updatedAt: '2024-03-22',
    commandesCount: 156,
    chiffreAffaires: 352800.75,
    dernierCommande: '2024-03-21',
    vendeur: 'Kamel Bouslama',
    typeClient: 'grossiste'
  },
  {
    id: '9',
    code: 'CLI009',
    nomComplet: 'Entreprise Agricole Ben Amara',
    email: 'benamara.agricole@gmail.com',
    telephone: '+216 27 456 789',
    adresse: 'Route de Tunis Km 15, Délégation Haffouz, Kairouan 3100',
    region: 'Kairouan',
    categorie: 'Professionnel',
    matriculeFiscal: '6677889/I/A/000',
    status: 'active',
    createdAt: '2024-01-25',
    updatedAt: '2024-03-12',
    commandesCount: 43,
    chiffreAffaires: 87650.2,
    dernierCommande: '2024-03-10',
    vendeur: 'Youssef Karray',
    typeClient: 'professionnel'
  },
  {
    id: '10',
    code: 'CLI010',
    nomComplet: 'Salma Ncib',
    email: 'salma.ncib@outlook.com',
    telephone: '+216 23 678 901',
    adresse: 'Cité Ennasr, Rue Ibn Khaldoun, Gafsa 2100',
    region: 'Gafsa',
    categorie: 'Particulier',
    matriculeFiscal: '2233445/J/N/000',
    status: 'active',
    createdAt: '2024-03-01',
    updatedAt: '2024-03-25',
    commandesCount: 7,
    chiffreAffaires: 4280.15,
    dernierCommande: '2024-03-23',
    vendeur: 'Riadh Chebbi',
    typeClient: 'particulier'
  },
  {
    id: '11',
    code: 'CLI011',
    nomComplet: 'Etablissement Touristique Les Oliviers',
    email: 'reservations@lesoliviers-hotel.tn',
    telephone: '+216 75 234 567',
    adresse: 'Zone Touristique, Route de la Corniche, Hammamet 8050',
    region: 'Nabeul',
    categorie: 'Professionnel',
    matriculeFiscal: '8899001/K/A/000',
    status: 'active',
    createdAt: '2024-01-08',
    updatedAt: '2024-03-28',
    commandesCount: 92,
    chiffreAffaires: 167340.8,
    dernierCommande: '2024-03-26',
    vendeur: 'Imen Boukhris',
    typeClient: 'professionnel'
  },
  {
    id: '12',
    code: 'CLI012',
    nomComplet: 'Moncef Jlassi',
    email: 'moncef.jlassi@yahoo.fr',
    telephone: '+216 28 789 123',
    adresse: 'Rue Mongi Slim, Cité Ennour, Kasserine 1200',
    region: 'Kasserine',
    categorie: 'Particulier',
    matriculeFiscal: '5544332/L/N/000',
    status: 'inactive',
    createdAt: '2024-01-30',
    updatedAt: '2024-02-15',
    commandesCount: 2,
    chiffreAffaires: 850.0,
    dernierCommande: '2024-02-10',
    vendeur: 'Farid Hammami',
    typeClient: 'particulier'
  },
  {
    id: '13',
    code: 'CLI013',
    nomComplet: 'Coopérative Agricole de Béja',
    email: 'coop.agricole.beja@gmail.com',
    telephone: '+216 78 567 890',
    adresse: 'Route Nationale 11, Km 3, Béja 9000',
    region: 'Béja',
    categorie: 'Grossiste',
    matriculeFiscal: '1122998/M/A/000',
    status: 'active',
    createdAt: '2024-02-12',
    updatedAt: '2024-03-30',
    commandesCount: 178,
    chiffreAffaires: 298650.45,
    dernierCommande: '2024-03-29',
    vendeur: 'Lotfi Dhaoui',
    typeClient: 'grossiste'
  },
  {
    id: '14',
    code: 'CLI014',
    nomComplet: 'Pharmacie Centrale Dr. Amri',
    email: 'pharmacie.amri@hotmail.com',
    telephone: '+216 76 345 678',
    adresse: 'Avenue de la Liberté, Centre Ville, Siliana 6100',
    region: 'Siliana',
    categorie: 'Professionnel',
    matriculeFiscal: '9988112/N/A/000',
    status: 'active',
    createdAt: '2024-02-25',
    updatedAt: '2024-03-27',
    commandesCount: 54,
    chiffreAffaires: 76450.3,
    dernierCommande: '2024-03-25',
    vendeur: 'Houda Rejeb',
    typeClient: 'professionnel'
  },
  {
    id: '15',
    code: 'CLI015',
    nomComplet: 'Café Restaurant Le Jasmin',
    email: 'lejasmin.restaurant@gmail.com',
    telephone: '+216 29 456 789',
    adresse: 'Medina de Mahdia, Rue du Port, Mahdia 5100',
    region: 'Mahdia',
    categorie: 'Professionnel',
    matriculeFiscal: '7766554/O/A/000',
    status: 'active',
    createdAt: '2024-03-05',
    updatedAt: '2024-03-31',
    commandesCount: 38,
    chiffreAffaires: 32180.6,
    dernierCommande: '2024-03-30',
    vendeur: 'Sonia Rekik',
    typeClient: 'professionnel'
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
const columnHelper = createColumnHelper<ClientType>()

const ListeClientPage = () => {
  // Translation hook with fallback
  const t = useT()
  const tr = (key: string) => getTranslation(t, key)

  const params = useParams()
  const locale = params?.lang as string
  const isRTL = locale === 'ar'

  // States
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<ClientType[]>(clientsData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedClient, setSelectedClient] = useState<ClientType | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [menuClient, setMenuClient] = useState<ClientType | null>(null)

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
    typeClient: 'particulier' as 'particulier' | 'professionnel' | 'grossiste',
    vendeur: '',
    activiteCommerciale: '',
    compteBancaire: '',
    observation: '',

    horsFacturation: false,
    sansRedevance: false,
    nonAssujetti: false,
    inactif: false
  })

  // Menu handlers
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, client: ClientType) => {
    setAnchorEl(event.currentTarget)
    setMenuClient(client)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setMenuClient(null)
  }

  // Hooks
  const columns = useMemo<ColumnDef<ClientType, any>[]>(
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
        header: tr('client.fields.code'),
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.code}
          </Typography>
        )
      }),
      columnHelper.accessor('nomComplet', {
        header: tr('client.fields.nomComplet'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className='w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center'>
              <i className='tabler-user text-primary text-lg' />
            </div>
            <div className={`flex flex-col ${isRTL ? 'text-right' : 'text-left'}`}>
              <Typography className='font-medium' color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
                {row.original.nomComplet}
              </Typography>
              <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                {row.original.email}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('telephone', {
        header: tr('client.fields.telephone'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {row.original.telephone}
          </Typography>
        )
      }),
      columnHelper.accessor('region', {
        header: tr('client.fields.region'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-map-pin text-secondary text-sm' />
            <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
              {row.original.region}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('typeClient', {
        header: tr('client.fields.typeClient'),
        cell: ({ row }) => (
          <Chip
            label={row.original.typeClient}
            size='small'
            variant='outlined'
            color={
              row.original.typeClient === 'grossiste'
                ? 'error'
                : row.original.typeClient === 'professionnel'
                  ? 'warning'
                  : 'info'
            }
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('chiffreAffaires', {
        header: tr('client.fields.chiffreAffaires'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'} className='font-medium'>
            {new Intl.NumberFormat('fr-TN', {
              style: 'currency',
              currency: 'TND'
            }).format(row.original.chiffreAffaires)}
          </Typography>
        )
      }),
      columnHelper.accessor('commandesCount', {
        header: tr('client.fields.commandesCount'),
        cell: ({ row }) => (
          <Chip
            label={`${row.original.commandesCount} ${tr('client.labels.commandes')}`}
            size='small'
            variant='outlined'
            color='secondary'
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('status', {
        header: tr('client.fields.status'),
        cell: ({ row }) => (
          <Chip
            label={row.original.status === 'active' ? tr('common.status.active') : tr('common.status.inactive')}
            size='small'
            color={row.original.status === 'active' ? 'success' : 'error'}
            variant='tonal'
            sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
          />
        )
      }),
      columnHelper.accessor('dernierCommande', {
        header: tr('client.fields.dernierCommande'),
        cell: ({ row }) => (
          <Typography color='text.primary' dir={isRTL ? 'rtl' : 'ltr'}>
            {new Date(row.original.dernierCommande).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')}
          </Typography>
        )
      }),
      columnHelper.accessor('id', {
        header: tr('common.labels.actions'),
        cell: ({ row }) => (
          <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <IconButton
              size='small'
              color='primary'
              onClick={() => handleEditClient(row.original)}
              title={tr('common.actions.update')}
            >
              <i className='tabler-edit' />
            </IconButton>
            <IconButton
              size='small'
              color='info'
              onClick={() => handleViewCommandes(row.original)}
              title={tr('client.actions.viewCommandes')}
            >
              <i className='tabler-shopping-cart' />
            </IconButton>
            <IconButton
              size='small'
              onClick={e => handleMenuOpen(e, row.original)}
              title={tr('common.labels.moreOptions')}
            >
              <i className='tabler-dots-vertical' />
            </IconButton>
          </div>
        ),
        enableSorting: false
      })
    ],
    [tr, isRTL]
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
  const handleCreateClient = () => {
    setSelectedClient(null)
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
      typeClient: 'particulier',
      vendeur: '',
      activiteCommerciale: '',
      compteBancaire: '',
      observation: '',
      horsFacturation: false,
      sansRedevance: false,
      nonAssujetti: false,
      inactif: false
    })
    setOpenDialog(true)
  }

  const handleEditClient = (client: ClientType) => {
    setSelectedClient(client)
    setIsEditing(true)
    setFormData({
      code: client.code,
      nomComplet: client.nomComplet,
      email: client.email,
      telephone: client.telephone,
      telephone2: '',
      telephone3: '',
      adresse: client.adresse,
      region: client.region,
      delegation: '',
      secteur: '',
      categorie: client.categorie,
      matriculeFiscal: client.matriculeFiscal,
      cin: '',
      dateNaissance: '',
      status: client.status,
      typeClient: client.typeClient,
      vendeur: client.vendeur,
      activiteCommerciale: '',
      compteBancaire: '',
      observation: '',
      horsFacturation: false,
      sansRedevance: false,
      nonAssujetti: false,
      inactif: false
    })
    setOpenDialog(true)
  }

  const handleViewClient = (client: ClientType) => {
    setSelectedClient(client)
    setIsEditing(false)
    setFormData({
      code: client.code,
      nomComplet: client.nomComplet,
      email: client.email,
      telephone: client.telephone,
      telephone2: '',
      telephone3: '',
      adresse: client.adresse,
      region: client.region,
      delegation: '',
      secteur: '',
      categorie: client.categorie,
      matriculeFiscal: client.matriculeFiscal,
      cin: '',
      dateNaissance: '',
      status: client.status,
      typeClient: client.typeClient,
      vendeur: client.vendeur,
      activiteCommerciale: '',
      compteBancaire: '',
      observation: '',
      horsFacturation: false,
      sansRedevance: false,
      nonAssujetti: false,
      inactif: false
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleViewCommandes = (client: ClientType) => {
    // Navigate to commandes page with client filter
    window.location.href = `/${locale}/dashboards/liste-commande?client=${client.id}`
  }

  const handleDuplicateClient = (client: ClientType) => {
    const newClient: ClientType = {
      ...client,
      id: Date.now().toString(),
      code: `${client.code}_COPY`,
      nomComplet: `${client.nomComplet} (${tr('common.labels.copy')})`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      commandesCount: 0,
      chiffreAffaires: 0,
      dernierCommande: ''
    }

    setData(prev => [...prev, newClient])
    handleMenuClose()
  }

  const handleToggleStatus = (clientId: string) => {
    setData(prev =>
      prev.map(client =>
        client.id === clientId
          ? {
              ...client,
              status: client.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : client
      )
    )
    handleMenuClose()
  }

  const handleDeleteClient = (clientId: string) => {
    setData(prev => prev.filter(client => client.id !== clientId))
    handleMenuClose()
  }

  const handleSaveClient = () => {
    if (isEditing && selectedClient) {
      // Update existing client
      setData(prev =>
        prev.map(client =>
          client.id === selectedClient.id
            ? {
                ...client,
                code: formData.code,
                nomComplet: formData.nomComplet,
                email: formData.email,
                telephone: formData.telephone,
                adresse: formData.adresse,
                region: formData.region,
                categorie: formData.categorie,
                matriculeFiscal: formData.matriculeFiscal,
                status: formData.status,
                typeClient: formData.typeClient,
                vendeur: formData.vendeur,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : client
        )
      )
    } else {
      // Create new client
      const newClient: ClientType = {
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
        typeClient: formData.typeClient,
        vendeur: formData.vendeur,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        commandesCount: 0,
        chiffreAffaires: 0,
        dernierCommande: ''
      }

      setData(prev => [...prev, newClient])
    }

    setOpenDialog(false)
    setSelectedClient(null)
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
              {tr('client.title')}
            </Typography>
          }
          subheader={
            <Typography variant='body2' dir={isRTL ? 'rtl' : 'ltr'}>
              {tr('client.subtitle')}
            </Typography>
          }
          action={
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder={tr('client.placeholders.search')}
                size='small'
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              />
              <Button
                variant='contained'
                startIcon={<i className='tabler-plus' />}
                onClick={handleCreateClient}
                sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
              >
                {tr('client.actions.newClient')}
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
                ? `${tr('client.modal.editTitle')} ${selectedClient?.nomComplet}`
                : tr('client.modal.createTitle')}
            </Typography>
          </div>
        </DialogTitle>

        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <Grid container spacing={6} className='mts-4'>
            {/* Basic Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className={`mbe-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <i className='tabler-user text-lg' />
                {tr('client.modal.sections.basicInfo')}
              </Typography>
            </Grid>

            {/* Code and Status */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.code')}
                value={formData.code}
                placeholder={tr('client.placeholders.code')}
                onChange={e => handleFormChange('code', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex flex-col gap-2'>
                <Typography variant='body2' color='text.secondary' dir={isRTL ? 'rtl' : 'ltr'}>
                  {tr('client.fields.status')}
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.status === 'active'}
                      onChange={e => handleFormChange('status', e.target.checked ? 'active' : 'inactive')}
                      disabled={!isEditing && selectedClient !== null}
                      color='success'
                    />
                  }
                  label={
                    <Typography dir={isRTL ? 'rtl' : 'ltr'}>
                      {formData.status === 'active' ? tr('common.status.active') : tr('common.status.inactive')}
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
                label={tr('client.fields.nomComplet')}
                value={formData.nomComplet}
                placeholder={tr('client.placeholders.nomComplet')}
                onChange={e => handleFormChange('nomComplet', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Type Client */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedClient !== null}>
                <InputLabel>{tr('client.fields.typeClient')}</InputLabel>
                <Select
                  value={formData.typeClient}
                  label={tr('client.fields.typeClient')}
                  onChange={e => handleFormChange('typeClient', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='particulier'>Particulier</MenuItem>
                  <MenuItem value='professionnel'>Professionnel</MenuItem>
                  <MenuItem value='grossiste'>Grossiste</MenuItem>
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
                {tr('client.modal.sections.contactInfo')}
              </Typography>
            </Grid>

            {/* Email */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.email')}
                type='email'
                value={formData.email}
                placeholder={tr('client.placeholders.email')}
                onChange={e => handleFormChange('email', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Téléphone Principal */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.telephone')}
                value={formData.telephone}
                placeholder={tr('client.placeholders.telephone')}
                onChange={e => handleFormChange('telephone', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                required
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Téléphones additionnels */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.telephone2')}
                value={formData.telephone2}
                placeholder={tr('client.placeholders.telephone2')}
                onChange={e => handleFormChange('telephone2', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.telephone3')}
                value={formData.telephone3}
                placeholder={tr('client.placeholders.telephone3')}
                onChange={e => handleFormChange('telephone3', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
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
                {tr('client.modal.sections.locationInfo')}
              </Typography>
            </Grid>

            {/* Région */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedClient !== null}>
                <InputLabel>{tr('client.fields.region')}</InputLabel>
                <Select
                  value={formData.region}
                  label={tr('client.fields.region')}
                  onChange={e => handleFormChange('region', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='Tunis'>Tunis</MenuItem>
                  <MenuItem value='Ariana'>Ariana</MenuItem>
                  <MenuItem value='Ben Arous'>Ben Arous</MenuItem>
                  <MenuItem value='Manouba'>Manouba</MenuItem>
                  <MenuItem value='Nabeul'>Nabeul</MenuItem>
                  <MenuItem value='Zaghouan'>Zaghouan</MenuItem>
                  <MenuItem value='Bizerte'>Bizerte</MenuItem>
                  <MenuItem value='Béja'>Béja</MenuItem>
                  <MenuItem value='Jendouba'>Jendouba</MenuItem>
                  <MenuItem value='Kef'>Kef</MenuItem>
                  <MenuItem value='Siliana'>Siliana</MenuItem>
                  <MenuItem value='Sousse'>Sousse</MenuItem>
                  <MenuItem value='Monastir'>Monastir</MenuItem>
                  <MenuItem value='Mahdia'>Mahdia</MenuItem>
                  <MenuItem value='Sfax'>Sfax</MenuItem>
                  <MenuItem value='Kairouan'>Kairouan</MenuItem>
                  <MenuItem value='Kasserine'>Kasserine</MenuItem>
                  <MenuItem value='Sidi Bouzid'>Sidi Bouzid</MenuItem>
                  <MenuItem value='Gabès'>Gabès</MenuItem>
                  <MenuItem value='Medenine'>Medenine</MenuItem>
                  <MenuItem value='Tataouine'>Tataouine</MenuItem>
                  <MenuItem value='Gafsa'>Gafsa</MenuItem>
                  <MenuItem value='Tozeur'>Tozeur</MenuItem>
                  <MenuItem value='Kebili'>Kebili</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Délégation */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.delegation')}
                value={formData.delegation}
                placeholder={tr('client.placeholders.delegation')}
                onChange={e => handleFormChange('delegation', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Secteur */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.secteur')}
                value={formData.secteur}
                placeholder={tr('client.placeholders.secteur')}
                onChange={e => handleFormChange('secteur', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Adresse */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.adresse')}
                value={formData.adresse}
                placeholder={tr('client.placeholders.adresse')}
                onChange={e => handleFormChange('adresse', e.target.value)}
                multiline
                rows={3}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Business Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-building text-lg' />
                {tr('client.modal.sections.businessInfo')}
              </Typography>
            </Grid>

            {/* Catégorie */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedClient !== null}>
                <InputLabel>{tr('client.fields.categorie')}</InputLabel>
                <Select
                  value={formData.categorie}
                  label={tr('client.fields.categorie')}
                  onChange={e => handleFormChange('categorie', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='Particulier'>Particulier</MenuItem>
                  <MenuItem value='Professionnel'>Professionnel</MenuItem>
                  <MenuItem value='Grossiste'>Grossiste</MenuItem>
                  <MenuItem value='Revendeur'>Revendeur</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Matricule Fiscal */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.matriculeFiscal')}
                value={formData.matriculeFiscal}
                placeholder={tr('client.placeholders.matriculeFiscal')}
                onChange={e => handleFormChange('matriculeFiscal', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Vendeur */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth disabled={!isEditing && selectedClient !== null}>
                <InputLabel>{tr('client.fields.vendeur')}</InputLabel>
                <Select
                  value={formData.vendeur}
                  label={tr('client.fields.vendeur')}
                  onChange={e => handleFormChange('vendeur', e.target.value)}
                  sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                >
                  <MenuItem value='Mohamed Ali'>Mohamed Ali</MenuItem>
                  <MenuItem value='Fatma Khaled'>Fatma Khaled</MenuItem>
                  <MenuItem value='Omar Mansouri'>Omar Mansouri</MenuItem>
                  <MenuItem value='Sami Bouaziz'>Sami Bouaziz</MenuItem>
                  <MenuItem value='Nadia Slim'>Nadia Slim</MenuItem>
                  <MenuItem value='Hichem Belhaj'>Hichem Belhaj</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Personal Information Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-id text-lg' />
                {tr('client.modal.sections.personalInfo')}
              </Typography>
            </Grid>

            {/* CIN */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.cin')}
                value={formData.cin}
                placeholder={tr('client.placeholders.cin')}
                onChange={e => handleFormChange('cin', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Date de Naissance */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.dateNaissance')}
                type='date'
                value={formData.dateNaissance}
                onChange={e => handleFormChange('dateNaissance', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputLabelProps={{
                  shrink: true
                }}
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
                {tr('client.modal.sections.additionalInfo')}
              </Typography>
            </Grid>

            {/* Activité Commerciale */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.activiteCommerciale')}
                value={formData.activiteCommerciale}
                placeholder={tr('client.placeholders.activiteCommerciale')}
                onChange={e => handleFormChange('activiteCommerciale', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Compte Bancaire */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.compteBancaire')}
                value={formData.compteBancaire}
                placeholder={tr('client.placeholders.compteBancaire')}
                onChange={e => handleFormChange('compteBancaire', e.target.value)}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Observation */}
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label={tr('client.fields.observation')}
                value={formData.observation}
                placeholder={tr('client.placeholders.observation')}
                onChange={e => handleFormChange('observation', e.target.value)}
                multiline
                rows={4}
                disabled={!isEditing && selectedClient !== null}
                InputProps={{
                  sx: { direction: isRTL ? 'rtl' : 'ltr' }
                }}
              />
            </Grid>

            {/* Client Parameters Section */}
            <Grid size={{ xs: 12 }}>
              <Typography
                variant='h6'
                className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                <i className='tabler-adjustments text-lg' />
                {tr('client.modal.sections.clientParams')}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <div className='space-y-3'>
                {[
                  { key: 'horsFacturation', label: tr('client.params.horsFacturation') },
                  { key: 'sansRedevance', label: tr('client.params.sansRedevance') },
                  { key: 'nonAssujetti', label: tr('client.params.nonAssujetti') },
                  { key: 'inactif', label: tr('client.params.inactif') }
                ].map(param => (
                  <FormControlLabel
                    key={param.key}
                    control={
                      <Checkbox
                        checked={formData[param.key as keyof typeof formData] as boolean}
                        onChange={e => handleFormChange(param.key, e.target.checked)}
                        disabled={!isEditing && selectedClient !== null}
                        color='primary'
                      />
                    }
                    label={<Typography dir={isRTL ? 'rtl' : 'ltr'}>{param.label}</Typography>}
                    sx={{ direction: isRTL ? 'rtl' : 'ltr' }}
                  />
                ))}
              </div>
            </Grid>

            {/* Statistics Section (for editing existing clients) */}
            {selectedClient && (
              <>
                <Grid size={{ xs: 12 }}>
                  <Typography
                    variant='h6'
                    className={`mbe-4 mts-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <i className='tabler-chart-bar text-lg' />
                    {tr('client.modal.sections.statistics')}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-secondary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-shopping-cart text-secondary' />
                      <Typography variant='body2' color='text.secondary'>
                        {tr('client.fields.commandesCount')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='secondary'>
                      {selectedClient.commandesCount}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-primary-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-currency-dollar text-primary' />
                      <Typography variant='body2' color='text.secondary'>
                        {tr('client.fields.chiffreAffaires')}
                      </Typography>
                    </div>
                    <Typography variant='h6' color='primary'>
                      {new Intl.NumberFormat('fr-TN', {
                        style: 'currency',
                        currency: 'TND'
                      }).format(selectedClient.chiffreAffaires)}
                    </Typography>
                  </div>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <div className='p-4 border rounded-lg bg-success-50' dir={isRTL ? 'rtl' : 'ltr'}>
                    <div className={`flex items-center gap-2 mbe-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <i className='tabler-calendar text-success' />
                      <Typography variant='body2' color='text.secondary'>
                        {tr('client.fields.dernierCommande')}
                      </Typography>
                    </div>
                    <Typography variant='body1' color='success.main'>
                      {selectedClient.dernierCommande
                        ? new Date(selectedClient.dernierCommande).toLocaleDateString(isRTL ? 'ar-SA' : 'fr-FR')
                        : tr('common.labels.never')}
                    </Typography>
                  </div>
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>

        <DialogActions className={`p-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
          <Button onClick={() => setOpenDialog(false)} variant='outlined' startIcon={<i className='tabler-x' />}>
            {tr('common.actions.cancel')}
          </Button>

          {(isEditing || selectedClient === null) && (
            <Button
              onClick={handleSaveClient}
              variant='contained'
              startIcon={<i className={`${isEditing ? 'tabler-device-floppy' : 'tabler-plus'}`} />}
              disabled={!formData.code || !formData.nomComplet || !formData.telephone}
            >
              {isEditing ? tr('common.actions.update') : tr('common.actions.create')}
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
        <MenuItem onClick={() => menuClient && handleViewClient(menuClient)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-eye mie-2' />
            <Typography>{tr('common.actions.view')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuClient && handleViewCommandes(menuClient)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-shopping-cart mie-2' />
            <Typography>{tr('client.actions.viewCommandes')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuClient && handleDuplicateClient(menuClient)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-copy mie-2' />
            <Typography>{tr('common.actions.duplicate')}</Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuClient && handleToggleStatus(menuClient.id)}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className={`${menuClient?.status === 'active' ? 'tabler-eye-off' : 'tabler-eye'} mie-2`} />
            <Typography>
              {menuClient?.status === 'active' ? tr('client.actions.deactivate') : tr('client.actions.activate')}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem onClick={() => menuClient && handleDeleteClient(menuClient.id)} sx={{ color: 'error.main' }}>
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <i className='tabler-trash mie-2' />
            <Typography>{tr('common.actions.delete')}</Typography>
          </div>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default ListeClientPage
