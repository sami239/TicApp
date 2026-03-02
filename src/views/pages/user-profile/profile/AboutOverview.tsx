'use client'

// React Imports
import { useState, useCallback, useMemo } from 'react'

// Add these imports at the top of your component
import { FormControlLabel, Checkbox } from '@mui/material'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import MenuItem from '@mui/material/MenuItem'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'

// Icon Imports

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

type Data = {
  client_number: number
  cmd_number: number
  devis_number: number
  prep_number: number
  livraison_number: number
  facture_number: number
  avoir_number: number
  sortie_number: number
  retour_number: number
  transfert_number: number
  taxe_fodec: number
  taxe_transport: number
  article_reference: string
  timbre_fiscal: number
  taxe_tpe: number
  livraison_label: unknown
  devis_label: unknown
  cmd_label: unknown
  client_start: unknown
  transfert_start: string
  retour_start: unknown
  sortie_start: string
  avoir_start: string
  facture_start: string
  livraison_start: string
  prep_start: string
  devis_start: string
  cmd_start: string
  print_fc_bl_fc: boolean
  avoir_label: unknown
  facture_label: unknown
  print_bl_bs: boolean
  retour_label: unknown
  numero_ticket_compteur: boolean
  max_compteur: number
  format_ticket: number
  nom_comm: string
  activite_comm: string
  email: string
  telephone: string
  adresse: string
  pays: string
  ville: string
  matr_fisc: string
  id: string
  id_depot: string
  fax: string
  gsm: string
  code_tva: string
  code_cat: string
  n_etab_sec: string
  resp_finan: string
  register_comm: string
  code_douane: string
  compte_bancaire: string
  banque: string
  compte_postale: string
  logo: string
  site_web: string
  origine_march: string
}

type PasswordData = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  )
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  }
}

// Variables
const donnéesInitiales: Data = {
  // Company Information
  nom_comm: 'TechCorp Solutions',
  activite_comm: 'Développement de logiciels et services informatiques',
  email: 'contact@techcorp.com',
  site_web: 'https://www.techcorp.tn',
  id: 'TC2025001',
  origine_march: 'Marché local et export',

  // Contact Information
  telephone: '+216 71 123 456',
  gsm: '+216 98 765 432',
  fax: '+216 71 123 457',
  resp_finan: 'Ahmed Ben Salem',

  // Address Information
  adresse: '15 Avenue Habib Bourguiba, Centre Ville',
  ville: 'Tunis',
  pays: 'tunisie',

  // Legal Information
  register_comm: 'RC123456',
  matr_fisc: '0123456789ABC',
  code_tva: 'TN123456789',
  code_douane: 'TN001234',
  code_cat: 'CAT001',
  id_depot: 'DEP789456',
  n_etab_sec: 'ETAB2025',

  // Banking Information
  compte_bancaire: 'TN59 1234 5678 9012 3456 7890 12',
  banque: 'Banque Internationale Arabe de Tunisie',
  compte_postale: 'CCP 12345678',

  // Additional Information
  logo: '/images/logos/techcorp-logo.png',

  // Document Numbering - Prefixes
  cmd_start: 'CMD',
  devis_start: 'DV',
  prep_start: 'PR',
  livraison_start: 'BL',
  facture_start: 'FC',
  avoir_start: 'AV',
  sortie_start: 'BS',
  retour_start: 'BR',
  transfert_start: 'BT',
  client_start: 'CLI',

  // Document Numbering - Starting Numbers
  cmd_number: 1,
  devis_number: 1,
  prep_number: 1,
  livraison_number: 1,
  facture_number: 1,
  avoir_number: 1,
  sortie_number: 1,
  retour_number: 1,
  transfert_number: 1,
  client_number: 1,

  // Print Labels
  cmd_label: 'Commande',
  devis_label: 'Devis',
  livraison_label: 'Bon de livraison',
  facture_label: 'Facture',
  avoir_label: 'Avoir',
  retour_label: 'Bon de retour',

  // Print Options
  print_bl_bs: false,
  print_fc_bl_fc: false,
  numero_ticket_compteur: false,
  max_compteur: 0,
  format_ticket: 1,

  // Fiscal Configuration
  article_reference: 'ART',
  taxe_transport: 7,
  taxe_fodec: 1,
  taxe_tpe: 6,
  timbre_fiscal: 0.0
}

const passwordInitiales: PasswordData = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
}

const DétailsCompte = () => {
  // Hook de traduction
  const t = useT()

  // États
  const [tabValue, setTabValue] = useState(0)
  const [donnéesFormulaire, setDonnéesFormulaire] = useState<Data>(donnéesInitiales)
  const [passwordData, setPasswordData] = useState<PasswordData>(passwordInitiales)

  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Fonction pour gérer les changements d'onglets
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }

  // Fonction pour gérer les changements du formulaire
  const gérerChangementFormulaire = useCallback((champ: keyof Data, valeur: Data[keyof Data]) => {
    setDonnéesFormulaire(prev => ({ ...prev, [champ]: valeur }))
  }, [])

  // Fonction pour gérer les changements du mot de passe
  const gérerChangementPassword = useCallback((champ: keyof PasswordData, valeur: string) => {
    setPasswordData(prev => ({ ...prev, [champ]: valeur }))
  }, [])

  // Fonction pour réinitialiser le formulaire
  const réinitialiserFormulaire = useCallback(() => {
    setDonnéesFormulaire(donnéesInitiales)
  }, [])

  // Fonction pour réinitialiser le mot de passe
  const réinitialiserPassword = useCallback(() => {
    setPasswordData(passwordInitiales)
  }, [])

  // Options des pays mémorisées
  const optionsPays = useMemo(
    () => [
      { valeur: 'tunisie', libellé: t('account.countries.tunisia', 'Tunisie') },
      { valeur: 'france', libellé: t('account.countries.france', 'France') },
      { valeur: 'algerie', libellé: t('account.countries.algeria', 'Algérie') },
      { valeur: 'maroc', libellé: t('account.countries.morocco', 'Maroc') },
      { valeur: 'libye', libellé: t('account.countries.libya', 'Libye') },
      { valeur: 'usa', libellé: t('account.countries.usa', 'États-Unis') },
      { valeur: 'uk', libellé: t('account.countries.uk', 'Royaume-Uni') },
      { valeur: 'allemagne', libellé: t('account.countries.germany', 'Allemagne') },
      { valeur: 'espagne', libellé: t('account.countries.spain', 'Espagne') },
      { valeur: 'italie', libellé: t('account.countries.italy', 'Italie') },
      { valeur: 'canada', libellé: t('account.countries.canada', 'Canada') },
      { valeur: 'australie', libellé: t('account.countries.australia', 'Australie') }
    ],
    [t]
  )

  // Add this state to your component (alongside your existing state)
  const [] = useState({
    selectedUser: '',
    role: '',
    department: '',
    position: '',
    permissions: {
      canViewFinancials: false,
      canEditFinancials: false,
      canDeleteFinancials: false,
      canViewUsers: false,
      canCreateUsers: false,
      canEditUsers: false,
      canAccessSettings: false,
      canViewReports: false,
      canExportData: false
    },
    isActive: true,
    notes: ''
  })

  return (
    <Card>
      <CardContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label='company information tabs'>
            <Tab label={t('tabs.company', 'Entreprise')} {...a11yProps(0)} />
            <Tab label={t('tabs.contact', 'Contact')} {...a11yProps(1)} />
            <Tab label={t('tabs.address', 'Adresse')} {...a11yProps(2)} />
            <Tab label={t('tabs.legal', 'Légal')} {...a11yProps(3)} />
            <Tab label={t('tabs.banking', 'Bancaire')} {...a11yProps(4)} />
            <Tab label={t('tabs.additional', 'Divers')} {...a11yProps(5)} />
            <Tab label={t('tabs.documents', 'Numérotation des documents')} {...a11yProps(6)} />
            <Tab label={t('tabs.fiscal', 'Configuration fiscale')} {...a11yProps(7)} />
            <Tab label={t('tabs.security', 'Sécurité')} {...a11yProps(8)} />
          </Tabs>
        </Box>

        {/* Company Information Tab */}
        <TabPanel value={tabValue} index={0}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('company.sections.general', "Informations générales de l'entreprise")}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.commercialName', 'Nom commercial')}
                  value={donnéesFormulaire.nom_comm}
                  placeholder={t('company.placeholders.commercialName', 'Nom de votre entreprise')}
                  onChange={e => gérerChangementFormulaire('nom_comm', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.commercialActivity', 'Activité commerciale')}
                  value={donnéesFormulaire.activite_comm}
                  placeholder={t('company.placeholders.commercialActivity', "Secteur d'activité")}
                  onChange={e => gérerChangementFormulaire('activite_comm', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.email', 'Adresse e-mail')}
                  value={donnéesFormulaire.email}
                  placeholder={t('company.placeholders.email', 'contact@entreprise.com')}
                  onChange={e => gérerChangementFormulaire('email', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.website', 'Site web')}
                  value={donnéesFormulaire.site_web}
                  placeholder={t('company.placeholders.website', 'https://www.entreprise.com')}
                  onChange={e => gérerChangementFormulaire('site_web', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.id', 'Identifiant entreprise')}
                  value={donnéesFormulaire.id}
                  placeholder={t('company.placeholders.id', 'TC2025001')}
                  onChange={e => gérerChangementFormulaire('id', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.marketOrigin', 'Origine du marché')}
                  value={donnéesFormulaire.origine_march}
                  placeholder={t('company.placeholders.marketOrigin', 'Marché local et export')}
                  onChange={e => gérerChangementFormulaire('origine_march', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('company.actions.save', 'Enregistrer les informations')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('company.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Contact Information Tab */}
        <TabPanel value={tabValue} index={1}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('company.sections.contact', 'Coordonnées de contact')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.phone', 'Téléphone fixe')}
                  value={donnéesFormulaire.telephone}
                  placeholder={t('company.placeholders.phone', '+216 71 123 456')}
                  onChange={e => gérerChangementFormulaire('telephone', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.gsm', 'Téléphone mobile')}
                  value={donnéesFormulaire.gsm}
                  placeholder={t('company.placeholders.gsm', '+216 98 765 432')}
                  onChange={e => gérerChangementFormulaire('gsm', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.fax', 'Fax')}
                  value={donnéesFormulaire.fax}
                  placeholder={t('company.placeholders.fax', '+216 71 123 457')}
                  onChange={e => gérerChangementFormulaire('fax', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.financialResponsible', 'Responsable financier')}
                  value={donnéesFormulaire.resp_finan}
                  placeholder={t('company.placeholders.financialResponsible', 'Ahmed Ben Salem')}
                  onChange={e => gérerChangementFormulaire('resp_finan', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('company.actions.save', 'Enregistrer les informations')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('company.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Address Tab */}
        <TabPanel value={tabValue} index={2}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('company.sections.address', "Adresse de l'entreprise")}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.address', 'Adresse complète')}
                  value={donnéesFormulaire.adresse}
                  placeholder={t('company.placeholders.address', '15 Avenue Habib Bourguiba')}
                  onChange={e => gérerChangementFormulaire('adresse', e.target.value)}
                  multiline
                  rows={3}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.city', 'Ville')}
                  value={donnéesFormulaire.ville}
                  placeholder={t('company.placeholders.city', 'Tunis')}
                  onChange={e => gérerChangementFormulaire('ville', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  select
                  fullWidth
                  label={t('company.fields.country', 'Pays')}
                  value={donnéesFormulaire.pays}
                  onChange={e => gérerChangementFormulaire('pays', e.target.value)}
                >
                  {optionsPays.map(option => (
                    <MenuItem key={option.valeur} value={option.valeur}>
                      {option.libellé}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('company.actions.save', 'Enregistrer les informations')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('company.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Legal Information Tab */}
        <TabPanel value={tabValue} index={3}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('company.sections.legal', 'Informations légales et fiscales')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.commercialRegister', 'Registre commercial')}
                  value={donnéesFormulaire.register_comm}
                  placeholder={t('company.placeholders.commercialRegister', 'RC123456')}
                  onChange={e => gérerChangementFormulaire('register_comm', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.fiscalNumber', 'Matricule fiscal')}
                  value={donnéesFormulaire.matr_fisc}
                  placeholder={t('company.placeholders.fiscalNumber', '0123456789ABC')}
                  onChange={e => gérerChangementFormulaire('matr_fisc', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.vatCode', 'Code TVA')}
                  value={donnéesFormulaire.code_tva}
                  placeholder={t('company.placeholders.vatCode', 'TN123456789')}
                  onChange={e => gérerChangementFormulaire('code_tva', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.customsCode', 'Code douane')}
                  value={donnéesFormulaire.code_douane}
                  placeholder={t('company.placeholders.customsCode', 'TN001234')}
                  onChange={e => gérerChangementFormulaire('code_douane', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.categoryCode', 'Code catégorie')}
                  value={donnéesFormulaire.code_cat}
                  placeholder={t('company.placeholders.categoryCode', 'CAT001')}
                  onChange={e => gérerChangementFormulaire('code_cat', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.depositId', 'ID dépôt')}
                  value={donnéesFormulaire.id_depot}
                  placeholder={t('company.placeholders.depositId', 'DEP789456')}
                  onChange={e => gérerChangementFormulaire('id_depot', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.secondaryEstablishment', 'N° établissement secondaire')}
                  value={donnéesFormulaire.n_etab_sec}
                  placeholder={t('company.placeholders.secondaryEstablishment', 'ETAB2025')}
                  onChange={e => gérerChangementFormulaire('n_etab_sec', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('company.actions.save', 'Enregistrer les informations')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('company.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Banking Information Tab */}
        <TabPanel value={tabValue} index={4}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('company.sections.banking', 'Informations bancaires')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.bankAccount', 'Compte bancaire (IBAN)')}
                  value={donnéesFormulaire.compte_bancaire}
                  placeholder={t('company.placeholders.bankAccount', 'TN59 1234 5678 9012 3456 7890 12')}
                  onChange={e => gérerChangementFormulaire('compte_bancaire', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.bank', 'Banque')}
                  value={donnéesFormulaire.banque}
                  placeholder={t('company.placeholders.bank', 'Banque Internationale Arabe de Tunisie')}
                  onChange={e => gérerChangementFormulaire('banque', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.postalAccount', 'Compte postal (CCP)')}
                  value={donnéesFormulaire.compte_postale}
                  placeholder={t('company.placeholders.postalAccount', 'CCP 12345678')}
                  onChange={e => gérerChangementFormulaire('compte_postale', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('company.actions.save', 'Enregistrer les informations')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('company.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Additional Information Tab */}
        <TabPanel value={tabValue} index={5}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('company.sections.additional', 'Informations complémentaires')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomTextField
                  fullWidth
                  label={t('company.fields.logo', 'URL du logo')}
                  value={donnéesFormulaire.logo}
                  placeholder={t('company.placeholders.logo', '/images/logos/entreprise-logo.png')}
                  onChange={e => gérerChangementFormulaire('logo', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('company.actions.save', 'Enregistrer les informations')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('company.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Document Numbering Tab */}
        <TabPanel value={tabValue} index={6}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('documents.sections.numbering', 'Début des numérotations de documents')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.command', 'Commande')}
                  value={donnéesFormulaire.cmd_start || 'CMD'}
                  placeholder='CMD'
                  onChange={e => gérerChangementFormulaire('cmd_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.commandNumber', 'Numérotation Commande')}
                  value={donnéesFormulaire.cmd_number || 1}
                  onChange={e => gérerChangementFormulaire('cmd_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.quote', 'Devis')}
                  value={donnéesFormulaire.devis_start || 'DV'}
                  placeholder='DV'
                  onChange={e => gérerChangementFormulaire('devis_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.quoteNumber', 'Numérotation Devis')}
                  value={donnéesFormulaire.devis_number || 1}
                  onChange={e => gérerChangementFormulaire('devis_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.preparation', 'Bon de Préparation')}
                  value={donnéesFormulaire.prep_start || 'PR'}
                  placeholder='PR'
                  onChange={e => gérerChangementFormulaire('prep_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.preparationNumber', 'Numérotation Préparation')}
                  value={donnéesFormulaire.prep_number || 1}
                  onChange={e => gérerChangementFormulaire('prep_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.delivery', 'Bon de livraison')}
                  value={donnéesFormulaire.livraison_start || 'BL'}
                  placeholder='BL'
                  onChange={e => gérerChangementFormulaire('livraison_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.deliveryNumber', 'Numérotation Livraison')}
                  value={donnéesFormulaire.livraison_number || 1}
                  onChange={e => gérerChangementFormulaire('livraison_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.invoice', 'Facture')}
                  value={donnéesFormulaire.facture_start || 'FC'}
                  placeholder='FC'
                  onChange={e => gérerChangementFormulaire('facture_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.invoiceNumber', 'Numérotation Facture')}
                  value={donnéesFormulaire.facture_number || 1}
                  onChange={e => gérerChangementFormulaire('facture_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.avoir', 'Avoir')}
                  value={donnéesFormulaire.avoir_start || 'AV'}
                  placeholder='AV'
                  onChange={e => gérerChangementFormulaire('avoir_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.avoirNumber', 'Numérotation Avoir')}
                  value={donnéesFormulaire.avoir_number || 1}
                  onChange={e => gérerChangementFormulaire('avoir_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.exitSlip', 'Bon de sortie')}
                  value={donnéesFormulaire.sortie_start || 'BS'}
                  placeholder='BS'
                  onChange={e => gérerChangementFormulaire('sortie_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.exitSlipNumber', 'Numérotation Sortie')}
                  value={donnéesFormulaire.sortie_number || 1}
                  onChange={e => gérerChangementFormulaire('sortie_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.returnSlip', 'Bon de retour')}
                  value={donnéesFormulaire.retour_start}
                  placeholder={t('documents.placeholders.returnSlip', 'BR')}
                  onChange={e => gérerChangementFormulaire('retour_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.returnSlipNumber', 'Numérotation Retour')}
                  value={donnéesFormulaire.retour_number || 1}
                  onChange={e => gérerChangementFormulaire('retour_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.transferSlip', 'Bon de transfert')}
                  value={donnéesFormulaire.transfert_start || 'BT'}
                  placeholder='BT'
                  onChange={e => gérerChangementFormulaire('transfert_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.transferSlipNumber', 'Numérotation Transfert')}
                  value={donnéesFormulaire.transfert_number || 1}
                  onChange={e => gérerChangementFormulaire('transfert_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  label={t('documents.fields.client', 'Client')}
                  value={donnéesFormulaire.client_start}
                  placeholder={t('documents.placeholders.client', 'CLI')}
                  onChange={e => gérerChangementFormulaire('client_start', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('documents.fields.clientNumber', 'Numérotation Client')}
                  value={donnéesFormulaire.client_number || 1}
                  onChange={e => gérerChangementFormulaire('client_number', parseInt(e.target.value) || 1)}
                  InputProps={{
                    inputProps: { min: '1' }
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}></Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4 mts-6'>
                  {t('printing.sections.settings', "Libellé d'impression")}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('printing.fields.command', 'Commande')}
                  value={donnéesFormulaire.cmd_label}
                  placeholder={t('printing.placeholders.command', 'Commande')}
                  onChange={e => gérerChangementFormulaire('cmd_label', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('printing.fields.quote', 'Devis')}
                  value={donnéesFormulaire.devis_label}
                  placeholder={t('printing.placeholders.quote', 'Devis')}
                  onChange={e => gérerChangementFormulaire('devis_label', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('printing.fields.delivery', 'Bon de livraison')}
                  value={donnéesFormulaire.livraison_label}
                  placeholder={t('printing.placeholders.delivery', 'Bon de livraison')}
                  onChange={e => gérerChangementFormulaire('livraison_label', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('printing.fields.invoice', 'Facture')}
                  value={donnéesFormulaire.facture_label}
                  placeholder={t('printing.placeholders.invoice', 'Facture')}
                  onChange={e => gérerChangementFormulaire('facture_label', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('printing.fields.avoir', 'Avoir')}
                  value={donnéesFormulaire.avoir_label}
                  placeholder={t('printing.placeholders.avoir', 'Avoir')}
                  onChange={e => gérerChangementFormulaire('avoir_label', e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('printing.fields.returnSlip', 'Bon de retour')}
                  value={donnéesFormulaire.retour_label}
                  placeholder={t('printing.placeholders.returnSlip', 'Bon de retour')}
                  onChange={e => gérerChangementFormulaire('retour_label', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4 mts-6'>
                  {t('printing.sections.options', 'Options d"impression')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={donnéesFormulaire.print_bl_bs || false}
                      onChange={e => gérerChangementFormulaire('print_bl_bs', e.target.checked)}
                      name='print_bl_bs'
                    />
                  }
                  label={t('printing.options.blToBs', 'Imprimer BL ->BS')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={donnéesFormulaire.print_fc_bl_fc || false}
                      onChange={e => gérerChangementFormulaire('print_fc_bl_fc', e.target.checked)}
                      name='print_fc_bl_fc'
                    />
                  }
                  label={t('printing.options.fcToBl', 'Imprimer FC ->BL/FC')}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={donnéesFormulaire.numero_ticket_compteur || false}
                      onChange={e => gérerChangementFormulaire('numero_ticket_compteur', e.target.checked)}
                      name='numero_ticket_compteur'
                    />
                  }
                  label={t('printing.options.ticketCounter', 'Numéro ticket avec compteur')}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('printing.fields.maxCounter', 'Le maximum du compteur')}
                  value={donnéesFormulaire.max_compteur || 0}
                  onChange={e => gérerChangementFormulaire('max_compteur', parseInt(e.target.value) || 0)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  select
                  fullWidth
                  label={t('printing.fields.ticketFormat', 'Format Ticket')}
                  value={donnéesFormulaire.format_ticket || 1}
                  onChange={e => gérerChangementFormulaire('format_ticket', parseInt(e.target.value))}
                >
                  <MenuItem value={1}>Format 1</MenuItem>
                  <MenuItem value={2}>Format 2</MenuItem>
                  <MenuItem value={3}>Format 3</MenuItem>
                </CustomTextField>
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('documents.actions.save', 'Enregistrer les paramètres')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('documents.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Fiscal Configuration Tab */}
        <TabPanel value={tabValue} index={7}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('fiscal.sections.article', 'Préfixe Article')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label={t('fiscal.fields.articleReference', 'Référence Article')}
                  value={donnéesFormulaire.article_reference || 'ART'}
                  placeholder='ART'
                  onChange={e => gérerChangementFormulaire('article_reference', e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4 mts-6'>
                  {t('fiscal.sections.taxes', 'Taxe Fixe')}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('fiscal.fields.transportTax', 'Taxe de transport %')}
                  value={donnéesFormulaire.taxe_transport || 7}
                  onChange={e => gérerChangementFormulaire('taxe_transport', parseFloat(e.target.value) || 0)}
                  InputProps={{
                    endAdornment: <InputAdornment position='end'>%</InputAdornment>
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('fiscal.fields.fodecTax', 'Taxe FODEC %')}
                  value={donnéesFormulaire.taxe_fodec || 1}
                  onChange={e => gérerChangementFormulaire('taxe_fodec', parseFloat(e.target.value) || 0)}
                  InputProps={{
                    endAdornment: <InputAdornment position='end'>%</InputAdornment>
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('fiscal.fields.tpeTax', 'Taxe TPE %')}
                  value={donnéesFormulaire.taxe_tpe || 6}
                  onChange={e => gérerChangementFormulaire('taxe_tpe', parseFloat(e.target.value) || 0)}
                  InputProps={{
                    endAdornment: <InputAdornment position='end'>%</InputAdornment>
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type='number'
                  label={t('fiscal.fields.fiscalStamp', 'Timbre Fiscal')}
                  value={donnéesFormulaire.timbre_fiscal || 0.0}
                  onChange={e => gérerChangementFormulaire('timbre_fiscal', parseFloat(e.target.value) || 0)}
                  InputProps={{
                    inputProps: { step: '0.001', min: '0' }
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button variant='contained' type='submit'>
                  {t('fiscal.actions.save', 'Enregistrer la configuration fiscale')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserFormulaire}>
                  {t('fiscal.actions.reset', 'Réinitialiser')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>

        {/* Security/Password Tab */}
        <TabPanel value={tabValue} index={8}>
          <form onSubmit={e => e.preventDefault()}>
            <Grid container spacing={6}>
              <Grid size={{ xs: 12 }}>
                <Typography variant='h6' className='mbe-4'>
                  {t('security.sections.password', 'Changer le mot de passe')}
                </Typography>
                <Typography variant='body2' color='text.secondary' className='mbe-6'>
                  {t(
                    'security.description',
                    'Pour des raisons de sécurité, veuillez saisir votre mot de passe actuel pour confirmer les modifications.'
                  )}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <CustomTextField
                  fullWidth
                  type={showCurrentPassword ? 'text' : 'password'}
                  label={t('security.fields.currentPassword', 'Mot de passe actuel')}
                  value={passwordData.currentPassword}
                  placeholder={t('security.placeholders.currentPassword', 'Saisissez votre mot de passe actuel')}
                  onChange={e => gérerChangementPassword('currentPassword', e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          aria-label='toggle password visibility'
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          edge='end'
                        ></IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type={showNewPassword ? 'text' : 'password'}
                  label={t('security.fields.newPassword', 'Nouveau mot de passe')}
                  value={passwordData.newPassword}
                  placeholder={t('security.placeholders.newPassword', 'Minimum 8 caractères')}
                  onChange={e => gérerChangementPassword('newPassword', e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          aria-label='toggle password visibility'
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          edge='end'
                        ></IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  type={showConfirmPassword ? 'text' : 'password'}
                  label={t('security.fields.confirmPassword', 'Confirmer le mot de passe')}
                  value={passwordData.confirmPassword}
                  placeholder={t('security.placeholders.confirmPassword', 'Confirmez le nouveau mot de passe')}
                  onChange={e => gérerChangementPassword('confirmPassword', e.target.value)}
                  error={
                    passwordData.confirmPassword !== '' && passwordData.newPassword !== passwordData.confirmPassword
                  }
                  helperText={
                    passwordData.confirmPassword !== '' && passwordData.newPassword !== passwordData.confirmPassword
                      ? t('security.errors.passwordMismatch', 'Les mots de passe ne correspondent pas')
                      : ''
                  }
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          aria-label='toggle password visibility'
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          edge='end'
                        ></IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12 }} className='flex gap-4 flex-wrap'>
                <Button
                  variant='contained'
                  type='submit'
                  disabled={
                    !passwordData.currentPassword ||
                    !passwordData.newPassword ||
                    !passwordData.confirmPassword ||
                    passwordData.newPassword !== passwordData.confirmPassword
                  }
                >
                  {t('security.actions.changePassword', 'Changer le mot de passe')}
                </Button>
                <Button variant='tonal' type='reset' color='secondary' onClick={réinitialiserPassword}>
                  {t('security.actions.reset', 'Annuler')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </TabPanel>
      </CardContent>
    </Card>
  )
}

export default DétailsCompte
