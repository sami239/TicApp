'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import TablePagination from '@mui/material/TablePagination'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid2'
import Box from '@mui/material/Box'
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
import type { ColumnDef, FilterFn } from '@tanstack/react-table'
import type { RankingInfo } from '@tanstack/match-sorter-utils'

// Component Imports
import OptionMenu from '@core/components/option-menu'
import CustomAvatar from '@core/components/mui/Avatar'
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@/components/TablePaginationComponent'
import Form from '@components/Form'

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

// Types
type RoleType = {
  id: string
  name: string
  description: string
  usersCount: number
  permissions: string[]
  status: 'active' | 'inactive'
  createdAt: string
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
}

// Module permissions data with CRUD structure
type ModulePermission = {
  id: string
  module: string
  description: string
  category: string
  permissions: {
    create: string
    read: string
    update: string
    delete: string
  }
}

const modulePermissions: ModulePermission[] = [
  {
    id: 'articles',
    module: 'Articles',
    description: 'Gestion des articles et produits',
    category: 'inventory',
    permissions: {
      create: 'articles_create',
      read: 'articles_read',
      update: 'articles_update',
      delete: 'articles_delete'
    }
  },
  {
    id: 'clients',
    module: 'Clients',
    description: 'Gestion des clients',
    category: 'commercial',
    permissions: {
      create: 'clients_create',
      read: 'clients_read',
      update: 'clients_update',
      delete: 'clients_delete'
    }
  },
  {
    id: 'fournisseurs',
    module: 'Fournisseurs',
    description: 'Gestion des fournisseurs',
    category: 'purchase',
    permissions: {
      create: 'suppliers_create',
      read: 'suppliers_read',
      update: 'suppliers_update',
      delete: 'suppliers_delete'
    }
  },
  {
    id: 'ventes',
    module: 'Ventes',
    description: 'Documents de vente',
    category: 'sales',
    permissions: {
      create: 'sales_create',
      read: 'sales_read',
      update: 'sales_update',
      delete: 'sales_delete'
    }
  },
  {
    id: 'achats',
    module: 'Achats',
    description: "Documents d'achat",
    category: 'purchase',
    permissions: {
      create: 'purchases_create',
      read: 'purchases_read',
      update: 'purchases_update',
      delete: 'purchases_delete'
    }
  },
  {
    id: 'stock',
    module: 'Stock',
    description: 'Gestion des stocks',
    category: 'inventory',
    permissions: {
      create: 'stock_create',
      read: 'stock_read',
      update: 'stock_update',
      delete: 'stock_delete'
    }
  },
  {
    id: 'caisse',
    module: 'Caisse',
    description: 'Caisse commerciale',
    category: 'commercial',
    permissions: {
      create: 'cashier_create',
      read: 'cashier_read',
      update: 'cashier_update',
      delete: 'cashier_delete'
    }
  },
  {
    id: 'rapports',
    module: 'Rapports',
    description: 'Rapports et statistiques',
    category: 'reporting',
    permissions: {
      create: 'reports_create',
      read: 'reports_read',
      update: 'reports_update',
      delete: 'reports_delete'
    }
  },
  {
    id: 'comptabilite',
    module: 'Comptabilité',
    description: 'Gestion comptable',
    category: 'financial',
    permissions: {
      create: 'accounting_create',
      read: 'accounting_read',
      update: 'accounting_update',
      delete: 'accounting_delete'
    }
  },
  {
    id: 'parametres',
    module: 'Paramètres',
    description: 'Configuration système',
    category: 'system',
    permissions: {
      create: 'settings_create',
      read: 'settings_read',
      update: 'settings_update',
      delete: 'settings_delete'
    }
  },
  {
    id: 'utilisateurs',
    module: 'Utilisateurs',
    description: 'Gestion des utilisateurs',
    category: 'system',
    permissions: {
      create: 'users_create',
      read: 'users_read',
      update: 'users_update',
      delete: 'users_delete'
    }
  },
  {
    id: 'roles',
    module: 'Rôles',
    description: 'Gestion des rôles',
    category: 'system',
    permissions: {
      create: 'roles_create',
      read: 'roles_read',
      update: 'roles_update',
      delete: 'roles_delete'
    }
  }
]

const categories = {
  inventory: 'Gestion de Stock',
  commercial: 'Commercial',
  purchase: 'Achats',
  sales: 'Ventes',
  reporting: 'Rapports',
  financial: 'Financier',
  system: 'Système'
}

// Sample roles data with CRUD permissions
const rolesData: RoleType[] = [
  {
    id: '1',
    name: 'Administrateur',
    description: 'Accès complet au système avec tous les privilèges',
    usersCount: 2,
    permissions: [
      'articles_create',
      'articles_read',
      'articles_update',
      'articles_delete',
      'clients_create',
      'clients_read',
      'clients_update',
      'clients_delete',
      'users_create',
      'users_read',
      'users_update',
      'users_delete'
    ],
    status: 'active',
    createdAt: '2024-01-15',
    color: 'primary'
  },
  {
    id: '2',
    name: 'Gestionnaire',
    description: 'Gestion des ventes, stocks et opérations commerciales',
    usersCount: 5,
    permissions: [
      'articles_read',
      'articles_update',
      'clients_create',
      'clients_read',
      'clients_update',
      'sales_create',
      'sales_read',
      'sales_update',
      'stock_read',
      'stock_update'
    ],
    status: 'active',
    createdAt: '2024-01-20',
    color: 'success'
  },
  {
    id: '3',
    name: 'Caissier',
    description: 'Accès aux caisses commerciales et gestion des ventes',
    usersCount: 8,
    permissions: [
      'articles_read',
      'clients_read',
      'sales_create',
      'sales_read',
      'cashier_create',
      'cashier_read',
      'cashier_update'
    ],
    status: 'active',
    createdAt: '2024-02-01',
    color: 'warning'
  },
  {
    id: '4',
    name: 'Commercial',
    description: 'Gestion des clients et des ventes',
    usersCount: 6,
    permissions: [
      'articles_read',
      'clients_create',
      'clients_read',
      'clients_update',
      'sales_create',
      'sales_read',
      'sales_update'
    ],
    status: 'active',
    createdAt: '2024-02-10',
    color: 'secondary'
  },
  {
    id: '5',
    name: 'Magasinier',
    description: 'Gestion des stocks et mouvements de marchandises',
    usersCount: 4,
    permissions: ['articles_read', 'articles_update', 'stock_create', 'stock_read', 'stock_update', 'purchases_read'],
    status: 'active',
    createdAt: '2024-02-15',
    color: 'error'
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

// Breadcrumb item type
type BreadcrumbItem = {
  label: string
  active?: boolean
  action?: () => void
}

// Column Definitions
const columnHelper = createColumnHelper<RoleType>()

const RoleManagementTable = () => {
  // States
  const [currentView, setCurrentView] = useState<'list' | 'create' | 'edit' | 'view'>('list')
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState<RoleType[]>(rolesData)
  const [globalFilter, setGlobalFilter] = useState('')
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null)
  const [rolePermissions, setRolePermissions] = useState<string[]>([])
  const [roleName, setRoleName] = useState('')
  const [roleDescription, setRoleDescription] = useState('')

  // Navigation handlers
  const handleCreateRole = () => {
    setSelectedRole(null)
    setRolePermissions([])
    setRoleName('')
    setRoleDescription('')
    setCurrentView('create')
  }

  const handleEditRole = (role: RoleType) => {
    setSelectedRole(role)
    setRolePermissions(role.permissions)
    setRoleName(role.name)
    setRoleDescription(role.description)
    setCurrentView('edit')
  }

  const handleViewRole = (role: RoleType) => {
    setSelectedRole(role)
    setRolePermissions(role.permissions)
    setRoleName(role.name)
    setRoleDescription(role.description)
    setCurrentView('view')
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedRole(null)
    setRolePermissions([])
    setRoleName('')
    setRoleDescription('')
  }

  const handleDuplicateRole = (role: RoleType) => {
    const newRole: RoleType = {
      ...role,
      id: Date.now().toString(),
      name: `${role.name} (Copie)`,
      usersCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }

    setData(prev => [...prev, newRole])
  }

  const handleDeleteRole = (roleId: string) => {
    setData(prev => prev.filter(role => role.id !== roleId))
  }

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    if (checked) {
      setRolePermissions(prev => [...prev, permissionId])
    } else {
      setRolePermissions(prev => prev.filter(id => id !== permissionId))
    }
  }

  const handleSaveRole = () => {
    if (selectedRole) {
      // Update existing role
      setData(prev =>
        prev.map(role =>
          role.id === selectedRole.id
            ? { ...role, name: roleName, description: roleDescription, permissions: rolePermissions }
            : role
        )
      )
    } else {
      // Create new role
      const newRole: RoleType = {
        id: Date.now().toString(),
        name: roleName,
        description: roleDescription,
        usersCount: 0,
        permissions: rolePermissions,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        color: 'primary'
      }

      setData(prev => [...prev, newRole])
    }

    handleBackToList()
  }

  // Breadcrumb rendering
  const renderBreadcrumb = () => {
    const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
      list: [{ label: 'Gestion des Rôles', active: true }],
      create: [
        { label: 'Gestion des Rôles', action: () => setCurrentView('list') },
        { label: 'Créer un Rôle', active: true }
      ],
      edit: [
        { label: 'Gestion des Rôles', action: () => setCurrentView('list') },
        { label: `Modifier: ${selectedRole?.name || ''}`, active: true }
      ],
      view: [
        { label: 'Gestion des Rôles', action: () => setCurrentView('list') },
        { label: `Voir: ${selectedRole?.name || ''}`, active: true }
      ]
    }

    const items = breadcrumbMap[currentView] || []

    return (
      <Box className='flex items-center gap-2 mbe-6'>
        {items.map((item, index) => (
          <Box key={index} className='flex items-center gap-2'>
            {index > 0 && <i className='tabler-chevron-right text-sm text-gray-400' />}
            {item.active ? (
              <Typography variant='body2' color='primary' className='font-medium'>
                {item.label}
              </Typography>
            ) : (
              <Button
                variant='text'
                size='small'
                className='p-0 min-w-auto text-sm text-gray-600 hover:text-primary'
                onClick={item.action}
              >
                {item.label}
              </Button>
            )}
          </Box>
        ))}
      </Box>
    )
  }

  // Render permissions in CRUD table format
  const renderPermissionsForm = (isReadOnly = false) => {
    const groupedModules = modulePermissions.reduce(
      (acc, module) => {
        const category = module.category

        if (!acc[category]) {
          acc[category] = []
        }

        acc[category].push(module)

        return acc
      },
      {} as Record<string, ModulePermission[]>
    )

    return (
      <Grid container spacing={4}>
        {Object.entries(groupedModules).map(([categoryKey, modules]) => (
          <Grid size={{ xs: 12 }} key={categoryKey}>
            <Card className='mbe-4'>
              <CardHeader
                title={categories[categoryKey as keyof typeof categories]}
                titleTypographyProps={{ variant: 'h6', className: 'font-medium' }}
                className='pb-2'
              />
              <CardContent>
                <div className='overflow-x-auto'>
                  <table className={tableStyles.table}>
                    <thead>
                      <tr>
                        <th>Module</th>
                        <th>Créer</th>
                        <th>Lire</th>
                        <th>Modifier</th>
                        <th>Supprimer</th>
                      </tr>
                    </thead>
                    <tbody className='border-be'>
                      {modules.map(module => (
                        <tr key={module.id}>
                          <td>
                            <div>
                              <Typography color='text.primary' className='font-medium'>
                                {module.module}
                              </Typography>
                              <Typography variant='body2' color='text.secondary'>
                                {module.description}
                              </Typography>
                            </div>
                          </td>
                          <td>
                            <Checkbox
                              checked={rolePermissions.includes(module.permissions.create)}
                              onChange={e =>
                                !isReadOnly && handlePermissionChange(module.permissions.create, e.target.checked)
                              }
                              disabled={isReadOnly}
                              name={module.permissions.create}
                              color='success'
                            />
                          </td>
                          <td>
                            <Checkbox
                              checked={rolePermissions.includes(module.permissions.read)}
                              onChange={e =>
                                !isReadOnly && handlePermissionChange(module.permissions.read, e.target.checked)
                              }
                              disabled={isReadOnly}
                              name={module.permissions.read}
                              color='primary'
                            />
                          </td>
                          <td>
                            <Checkbox
                              checked={rolePermissions.includes(module.permissions.update)}
                              onChange={e =>
                                !isReadOnly && handlePermissionChange(module.permissions.update, e.target.checked)
                              }
                              disabled={isReadOnly}
                              name={module.permissions.update}
                              color='warning'
                            />
                          </td>
                          <td>
                            <Checkbox
                              checked={rolePermissions.includes(module.permissions.delete)}
                              onChange={e =>
                                !isReadOnly && handlePermissionChange(module.permissions.delete, e.target.checked)
                              }
                              disabled={isReadOnly}
                              name={module.permissions.delete}
                              color='error'
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    )
  }

  // Create/Edit Form View
  const renderRoleForm = () => (
    <Card>
      <CardHeader
        title={currentView === 'create' ? 'Créer un nouveau rôle' : `Modifier le rôle: ${selectedRole?.name}`}
        subheader='Configurez les informations et permissions du rôle'
      />
      <CardContent>
        <Form>
          <Grid container spacing={6}>
            {/* Basic Info */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Nom du rôle'
                placeholder='Ex: Superviseur'
                value={roleName}
                onChange={e => setRoleName(e.target.value)}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Description'
                placeholder='Description du rôle'
                value={roleDescription}
                onChange={e => setRoleDescription(e.target.value)}
                multiline
                rows={2}
              />
            </Grid>

            {/* Permissions */}
            <Grid size={{ xs: 12 }}>
              <Typography variant='h6' className='mbe-4'>
                Autorisations et Permissions
              </Typography>
              <Typography variant='body2' color='text.secondary' className='mbe-6'>
                Sélectionnez les permissions appropriées pour ce rôle.
              </Typography>
              {renderPermissionsForm()}
            </Grid>

            {/* Action Buttons */}
            <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
              <Button variant='contained' onClick={handleSaveRole}>
                {currentView === 'create' ? 'Créer le rôle' : 'Modifier le rôle'}
              </Button>
              <Button variant='tonal' color='secondary' onClick={handleBackToList}>
                Annuler
              </Button>
            </Grid>
          </Grid>
        </Form>
      </CardContent>
    </Card>
  )

  // View Role Details
  const renderRoleView = () => (
    <Card>
      <CardHeader
        title={`Détails du rôle: ${selectedRole?.name}`}
        subheader='Informations et permissions du rôle'
        action={
          <Button
            variant='outlined'
            startIcon={<i className='tabler-edit' />}
            onClick={() => selectedRole && handleEditRole(selectedRole)}
          >
            Modifier
          </Button>
        }
      />
      <CardContent>
        <Grid container spacing={6}>
          {/* Role Info */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant='body2' color='text.secondary' className='mbe-1'>
              Nom du rôle
            </Typography>
            <Typography variant='h6' className='mbe-4'>
              {selectedRole?.name}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant='body2' color='text.secondary' className='mbe-1'>
              Description
            </Typography>
            <Typography variant='body1' className='mbe-4'>
              {selectedRole?.description}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant='body2' color='text.secondary' className='mbe-1'>
              Utilisateurs assignés
            </Typography>
            <Typography variant='body1' className='mbe-4'>
              {selectedRole?.usersCount} utilisateur{(selectedRole?.usersCount || 0) > 1 ? 's' : ''}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant='body2' color='text.secondary' className='mbe-1'>
              Statut
            </Typography>
            <Chip
              label={selectedRole?.status === 'active' ? 'Actif' : 'Inactif'}
              size='small'
              color={selectedRole?.status === 'active' ? 'success' : 'error'}
              variant='tonal'
              className='mbe-4'
            />
          </Grid>

          {/* Permissions */}
          <Grid size={{ xs: 12 }}>
            <Typography variant='h6' className='mbe-4'>
              Permissions Assignées
            </Typography>
            {renderPermissionsForm(true)}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )

  // Hooks
  const columns = useMemo<ColumnDef<RoleType, any>[]>(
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
      columnHelper.accessor('name', {
        header: 'Rôle',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            <CustomAvatar skin='light' color={row.original.color} size={34}>
              <i className='tabler-shield-check' />
            </CustomAvatar>
            <div className='flex flex-col'>
              <Typography className='font-medium' color='text.primary'>
                {row.original.name}
              </Typography>
              <Typography variant='body2' color='text.secondary'>
                {row.original.description}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('usersCount', {
        header: 'Utilisateurs',
        cell: ({ row }) => (
          <Typography color='text.primary'>
            {row.original.usersCount} utilisateur{row.original.usersCount > 1 ? 's' : ''}
          </Typography>
        )
      }),
      columnHelper.accessor('permissions', {
        header: 'Permissions',
        cell: ({ row }) => (
          <div className='flex flex-wrap gap-1'>
            {row.original.permissions.slice(0, 3).map(permission => {
              // Find the module and permission type
              const moduleInfo = modulePermissions.find(m => Object.values(m.permissions).includes(permission))

              if (!moduleInfo) return null

              const permissionType = Object.entries(moduleInfo.permissions).find(([value]) => value === permission)?.[0]

              const getPermissionColor = (type: string) => {
                switch (type) {
                  case 'create':
                    return 'success'
                  case 'read':
                    return 'primary'
                  case 'update':
                    return 'warning'
                  case 'delete':
                    return 'error'
                  default:
                    return 'default'
                }
              }

              const getPermissionLabel = (type: string) => {
                switch (type) {
                  case 'create':
                    return 'C'
                  case 'read':
                    return 'R'
                  case 'update':
                    return 'U'
                  case 'delete':
                    return 'D'
                  default:
                    return '?'
                }
              }

              return (
                <Chip
                  key={permission}
                  label={`${moduleInfo.module}(${getPermissionLabel(permissionType || '')})`}
                  size='small'
                  variant='outlined'
                  color={getPermissionColor(permissionType || '') as any}
                />
              )
            })}
            {row.original.permissions.length > 3 && (
              <Chip
                label={`+${row.original.permissions.length - 3}`}
                size='small'
                variant='outlined'
                color='secondary'
              />
            )}
          </div>
        ),
        enableSorting: false
      }),
      columnHelper.accessor('status', {
        header: 'Statut',
        cell: ({ row }) => (
          <Chip
            label={row.original.status === 'active' ? 'Actif' : 'Inactif'}
            size='small'
            color={row.original.status === 'active' ? 'success' : 'error'}
            variant='tonal'
          />
        )
      }),
      columnHelper.accessor('createdAt', {
        header: 'Date de création',
        cell: ({ row }) => (
          <Typography color='text.primary'>{new Date(row.original.createdAt).toLocaleDateString('fr-FR')}</Typography>
        )
      }),
      columnHelper.accessor('id', {
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <Button size='small' variant='outlined' color='primary' onClick={() => handleEditRole(row.original)}>
              Modifier
            </Button>
            <OptionMenu
              iconButtonProps={{ size: 'medium' }}
              iconClassName='text-textSecondary'
              options={[
                {
                  text: 'Voir détails',
                  icon: 'tabler-eye',
                  menuItemProps: { onClick: () => handleViewRole(row.original) }
                },
                {
                  text: 'Dupliquer',
                  icon: 'tabler-copy',
                  menuItemProps: { onClick: () => handleDuplicateRole(row.original) }
                },
                { divider: true },
                {
                  text: 'Supprimer',
                  icon: 'tabler-trash',
                  menuItemProps: {
                    className: 'text-error',
                    onClick: () => handleDeleteRole(row.original.id)
                  }
                }
              ]}
            />
          </div>
        ),
        enableSorting: false
      })
    ],
    []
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

  // Render List View
  const renderListView = () => (
    <Card>
      <CardHeader
        className='flex-wrap gap-x-4 gap-y-2'
        title='Gestion des Rôles'
        subheader='Gérez les rôles utilisateur et leurs autorisations'
        action={
          <div className='flex items-center gap-4'>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Rechercher un rôle...'
              size='small'
            />
            <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateRole}>
              Nouveau Rôle
            </Button>
          </div>
        }
      />

      <div className='overflow-x-auto'>
        <table className={tableStyles.table}>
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
  )

  // Main render function
  const renderCurrentView = () => {
    switch (currentView) {
      case 'create':
        return renderRoleForm()
      case 'edit':
        return renderRoleForm()
      case 'view':
        return renderRoleView()
      default:
        return renderListView()
    }
  }

  return (
    <Box className='p-6'>
      {/* Header */}
      <Box className='flex items-center justify-between mbe-6'>
        {currentView !== 'list' && (
          <Button variant='outlined' startIcon={<i className='tabler-arrow-left' />} onClick={handleBackToList}>
            Retour à la liste
          </Button>
        )}
      </Box>

      {/* Breadcrumb */}
      {renderBreadcrumb()}

      {/* Current View */}
      {renderCurrentView()}
    </Box>
  )
}

export default RoleManagementTable
