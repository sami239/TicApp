'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

// Component Imports
import ExpenseList from '@/components/depense/ExpenseList'
import ExpenseForm from '@/components/depense/ExpenseForm'
import ExpenseCard from '@/components/depense/ExpenseCard'

// Types
export type ExpenseType = {
  id: string
  type: string
  date: string
  justification: string
  observation: string
  montantHT: number
  montantTAX: number
  montantTTC: number
  avecJustification: boolean
  reglement: {
    type: string
    caisse: boolean
    date: string
    montant: number
    observationReg: string
    details: Array<{
      date: string
      type: string
      montant: number
      echeance: string
      observation: string
      caissier: string
    }>
  }
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

// Dummy Data
export const expensesData: ExpenseType[] = [
  {
    id: '1',
    type: 'Carburant',
    date: '2024-06-24',
    justification: 'Achat carburant véhicule de service',
    observation: 'Station-service Total - Autoroute A1',
    montantHT: 85.5,
    montantTAX: 17.1,
    montantTTC: 102.6,
    avecJustification: true,
    reglement: {
      type: 'ESPECE',
      caisse: true,
      date: '2024-06-24',
      montant: 102.6,
      observationReg: 'Paiement en espèces',
      details: [
        {
          date: '2024-06-24',
          type: 'ESPECE',
          montant: 102.6,
          echeance: '2024-06-24',
          observation: 'Paiement immédiat',
          caissier: 'Jean Dupont'
        }
      ]
    },
    status: 'active',
    createdAt: '2024-06-24',
    updatedAt: '2024-06-24'
  },
  {
    id: '2',
    type: 'Fournitures Bureau',
    date: '2024-06-23',
    justification: 'Achat matériel bureautique',
    observation: 'Papier A4, stylos, classeurs pour le service comptabilité',
    montantHT: 45.83,
    montantTAX: 9.17,
    montantTTC: 55.0,
    avecJustification: true,
    reglement: {
      type: 'CARTE',
      caisse: false,
      date: '2024-06-23',
      montant: 55.0,
      observationReg: 'Paiement par carte bancaire',
      details: [
        {
          date: '2024-06-23',
          type: 'CARTE',
          montant: 55.0,
          echeance: '2024-06-23',
          observation: 'CB **** 1234',
          caissier: 'Marie Martin'
        }
      ]
    },
    status: 'active',
    createdAt: '2024-06-23',
    updatedAt: '2024-06-23'
  },
  {
    id: '3',
    type: 'Repas Client',
    date: '2024-06-22',
    justification: 'Déjeuner affaires avec client ABC Corp',
    observation: 'Restaurant Le Gourmet - 3 personnes',
    montantHT: 125.0,
    montantTAX: 12.5,
    montantTTC: 137.5,
    avecJustification: true,
    reglement: {
      type: 'VIREMENT',
      caisse: false,
      date: '2024-06-25',
      montant: 137.5,
      observationReg: 'Virement bancaire différé',
      details: [
        {
          date: '2024-06-25',
          type: 'VIREMENT',
          montant: 137.5,
          echeance: '2024-06-25',
          observation: 'Virement IBAN FR76...',
          caissier: 'Paul Dubois'
        }
      ]
    },
    status: 'active',
    createdAt: '2024-06-22',
    updatedAt: '2024-06-22'
  },
  {
    id: '4',
    type: 'Maintenance',
    date: '2024-06-21',
    justification: 'Réparation photocopieur bureau',
    observation: 'Intervention technicien - Remplacement tambour',
    montantHT: 220.0,
    montantTAX: 44.0,
    montantTTC: 264.0,
    avecJustification: true,
    reglement: {
      type: 'CHEQUE',
      caisse: false,
      date: '2024-06-21',
      montant: 264.0,
      observationReg: 'Chèque n° 1234567',
      details: [
        {
          date: '2024-06-21',
          type: 'CHEQUE',
          montant: 264.0,
          echeance: '2024-06-21',
          observation: 'Chèque 1234567',
          caissier: 'Sophie Leroy'
        }
      ]
    },
    status: 'active',
    createdAt: '2024-06-21',
    updatedAt: '2024-06-21'
  },
  {
    id: '5',
    type: 'Transport',
    date: '2024-06-20',
    justification: 'Taxi aéroport mission Paris',
    observation: 'Aller-retour aéroport Charles de Gaulle',
    montantHT: 65.45,
    montantTAX: 6.55,
    montantTTC: 72.0,
    avecJustification: false,
    reglement: {
      type: 'ESPECE',
      caisse: true,
      date: '2024-06-20',
      montant: 72.0,
      observationReg: 'Avance sur frais',
      details: [
        {
          date: '2024-06-20',
          type: 'ESPECE',
          montant: 72.0,
          echeance: '2024-06-20',
          observation: 'Sans justificatif',
          caissier: 'Marc Durand'
        }
      ]
    },
    status: 'inactive',
    createdAt: '2024-06-20',
    updatedAt: '2024-06-24'
  }
]

type ViewMode = 'list' | 'form' | 'card'

const ExpenseManagementPage = () => {
  // Translation function with default FR fallbacks
  const t = (key: string, params?: Record<string, any>) => {
    const translations: Record<string, string> = {
      // Expense main translations
      'expense.title': 'Gestion des Dépenses',
      'expense.subtitle': 'Gérez vos dépenses et justificatifs efficacement',
      'expense.newExpense': 'Nouvelle Dépense',

      // Common translations
      'common.actions.back': 'Retour',
      'common.actions.edit': 'Modifier',
      'common.actions.view': 'Voir',
      'common.actions.create': 'Créer',
      'common.actions.update': 'Mettre à jour',
      'common.actions.cancel': 'Annuler',
      'common.actions.delete': 'Supprimer',
      'common.status.active': 'Actif',
      'common.status.inactive': 'Inactif'
    }

    let translation = translations[key] || key

    if (params) {
      Object.keys(params).forEach(param => {
        translation = translation.replace(`{${param}}`, params[param])
      })
    }

    return translation
  }

  // States
  const [expenses, setExpenses] = useState<ExpenseType[]>(expensesData)
  const [currentView, setCurrentView] = useState<ViewMode>('list')
  const [selectedExpense, setSelectedExpense] = useState<ExpenseType | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  // Handlers
  const handleCreateExpense = () => {
    setSelectedExpense(null)
    setIsEditing(false)
    setCurrentView('form')
  }

  const handleEditExpense = (expense: ExpenseType) => {
    setSelectedExpense(expense)
    setIsEditing(true)
    setCurrentView('form')
  }

  const handleViewExpense = (expense: ExpenseType) => {
    setSelectedExpense(expense)
    setIsEditing(false)
    setCurrentView('card')
  }

  const handleSaveExpense = (expenseData: Partial<ExpenseType>) => {
    if (isEditing && selectedExpense) {
      // Update existing expense
      setExpenses(prev =>
        prev.map(expense =>
          expense.id === selectedExpense.id
            ? {
                ...expense,
                ...expenseData,
                updatedAt: new Date().toISOString().split('T')[0]
              }
            : expense
        )
      )
    } else {
      // Create new expense
      const newExpense: ExpenseType = {
        id: Date.now().toString(),
        type: '',
        date: new Date().toISOString().split('T')[0], // Today's date as default
        justification: '',
        observation: '',
        montantHT: 0,
        montantTAX: 0,
        montantTTC: 0,
        avecJustification: false,
        reglement: {
          type: 'ESPECE',
          caisse: false,
          date: new Date().toISOString().split('T')[0], // Today's date as default
          montant: 0,
          observationReg: '',
          details: []
        },
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        ...expenseData
      }

      setExpenses(prev => [...prev, newExpense])
    }

    setCurrentView('list')
    setSelectedExpense(null)
  }

  const handleDeleteExpense = (expenseId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette dépense ?')) {
      setExpenses(prev => prev.filter(expense => expense.id !== expenseId))
    }
  }

  const handleToggleStatus = (expenseId: string) => {
    setExpenses(prev =>
      prev.map(expense =>
        expense.id === expenseId
          ? {
              ...expense,
              status: expense.status === 'active' ? 'inactive' : 'active',
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : expense
      )
    )
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedExpense(null)
    setIsEditing(false)
  }

  return (
    <>
      {/* Header Card - Only show for list view */}
      {currentView === 'list' && (
        <Card>
          <CardHeader
            className='flex-wrap gap-x-4 gap-y-2'
            title={<Typography variant='h5'>{t('expense.title')}</Typography>}
            subheader={<Typography variant='body2'>{t('expense.subtitle')}</Typography>}
            action={
              <Button variant='contained' startIcon={<i className='tabler-plus' />} onClick={handleCreateExpense}>
                {t('expense.newExpense')}
              </Button>
            }
          />
        </Card>
      )}

      {/* Content */}
      <Box className={currentView === 'list' ? 'mts-6' : ''}>
        {currentView === 'list' && (
          <ExpenseList
            expenses={expenses}
            onEdit={handleEditExpense}
            onView={handleViewExpense}
            onDelete={handleDeleteExpense}
            onToggleStatus={handleToggleStatus}
            onCreate={handleCreateExpense}
            t={t}
          />
        )}

        {currentView === 'form' && (
          <ExpenseForm
            expense={selectedExpense}
            isEditing={isEditing}
            onSave={handleSaveExpense}
            onCancel={handleBackToList}
            t={t}
          />
        )}

        {currentView === 'card' && selectedExpense && (
          <ExpenseCard
            expense={selectedExpense}
            onEdit={() => handleEditExpense(selectedExpense)}
            onBack={handleBackToList}
            t={t}
          />
        )}
      </Box>
    </>
  )
}

export default ExpenseManagementPage
