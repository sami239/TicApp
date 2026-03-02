'use client'

// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Type Imports
import type { getDictionary } from '@/utils/getDictionary'
import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu'

// Component Imports
import { Menu, SubMenu, MenuItem } from '@menu/vertical-menu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'

type RenderExpandIconProps = {
  open?: boolean
  transitionDuration?: VerticalMenuContextProps['transitionDuration']
}

type Props = {
  dictionary: Awaited<ReturnType<typeof getDictionary>>
  scrollMenu: (container: any, isPerfectScrollbar: boolean) => void
}

const RenderExpandIcon = ({ open, transitionDuration }: RenderExpandIconProps) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ dictionary, scrollMenu }: Props) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const params = useParams()

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const { lang: locale } = params

  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  return (
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
            className: 'bs-full overflow-y-auto overflow-x-hidden',
            onScroll: container => scrollMenu(container, false)
          }
        : {
            options: { wheelPropagation: false, suppressScrollX: true },
            onScrollY: container => scrollMenu(container, true)
          })}
    >
      <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        {/* DASHBOARDS STANDARDS */}
        <SubMenu label={dictionary['navigation'].dashboards} icon={<i className='tabler-smart-home' />}>
          <MenuItem href={`/${locale}/dashboards/crm`}>{dictionary['navigation'].crm}</MenuItem>
          <MenuItem href={`/${locale}/dashboards/analytics`}>{dictionary['navigation'].analytics}</MenuItem>
        </SubMenu>

        {/* --- NOUVELLE SECTION : LOGISTIQUE & STOCK (MODULES DÉVELOPPÉS) --- */}
        <SubMenu
          label={dictionary['navigation'].Logistique || 'Logistique & Stock'}
          icon={<i className='tabler-package' />}
        >
          {/* 1. Synchronisation Tirbiha (Transferts) */}
          <MenuItem href={`/${locale}/dashboards/distribution`} icon={<i className='tabler-refresh' />}>
            {dictionary['navigation'].transferts || 'Import Transferts'}
          </MenuItem>

          {/* 2. Bon de Sortie (Création & Liste) */}
          <MenuItem href={`/${locale}/dashboards/bon-sortie`} icon={<i className='tabler-file-export' />}>
            {dictionary['navigation'].bonSortie || 'Bons de Sortie'}
          </MenuItem>

          {/* 3. État des Stocks (Initial vs Actuel) */}
          <MenuItem href={`/${locale}/dashboards/stock`} icon={<i className='tabler-chart-pie' />}>
            {dictionary['navigation'].stock || 'État des Stocks'}
          </MenuItem>

          {/* 4. Inventaire (Régularisation) */}
          <MenuItem href={`/${locale}/dashboards/inventory`} icon={<i className='tabler-clipboard-check' />}>
            {dictionary['navigation'].inventory || 'Régularisation Stock'}
          </MenuItem>
        </SubMenu>

        {/* --- SECTION ANALYSE & SUPERVISION --- */}
        <SubMenu
          label={dictionary['navigation'].Supervision || 'Analyse & Supervision'}
          icon={<i className='tabler-device-analytics' />}
        >
          <MenuItem href={`/${locale}/dashboards/objectifs`}>
            {dictionary['navigation'].objectifs || 'Objectifs'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/planification`}>
            {dictionary['navigation'].planification || 'Rapports de Visites'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/ajouter-planning`}>
            {dictionary['navigation'].ajouterPlanning || 'Gestion Tournées'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/clients`}>
            {dictionary['navigation'].clients || 'Répertoire Clients'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/ventes`}>
            {dictionary['navigation'].ventesDoc || 'Ventes par Doc'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/ventes-articles`}>
            {dictionary['navigation'].ventesArt || 'Ventes par Article'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/reglements`}>
            {dictionary['navigation'].reglements || 'Règlements'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/stockSession`}>
            {dictionary['navigation'].stockSession || 'Stock Session'}
          </MenuItem>
        </SubMenu>

        {/* --- GESTION ARTICLE --- */}
        <SubMenu
          label={dictionary['navigation'].GestionArticle || 'Gestion Article'}
          icon={<i className='tabler-settings' />}
        >
          <MenuItem href={`/${locale}/dashboards/liste-rayon`}>
            {dictionary['navigation'].listeRayon || 'Rayons'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/liste-famille`}>
            {dictionary['navigation'].listefamille || 'Familles'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/fiche-article`}>
            {dictionary['navigation'].ficheArticle || 'Articles'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/liste-taxe`}>{dictionary['navigation'].listeTaxe || 'Taxes'}</MenuItem>
        </SubMenu>

        {/* --- CLIENTS & DÉPENSES --- */}
        <SubMenu
          label={dictionary['navigation'].GestionClients || 'Gestion Clients'}
          icon={<i className='tabler-users' />}
        >
          <MenuItem href={`/${locale}/dashboards/liste-clients`}>
            {dictionary['navigation'].listeClients || 'Liste Clients'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/liste-fournisseur`}>
            {dictionary['navigation'].ListeFournisseur || 'Fournisseurs'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/deponse`}>{dictionary['navigation'].depense || 'Dépenses'}</MenuItem>
        </SubMenu>

        {/* --- DOCUMENTS & FINANCE --- */}
        <MenuItem icon={<i className='tabler-invoice' />} href={`/${locale}/dashboards/documents/factures`}>
          {dictionary['navigation'].facture || 'Factures'}
        </MenuItem>
        <MenuItem icon={<i className='tabler-file-search' />} href={`/${locale}/dashboards/documents`}>
          {dictionary['navigation'].documents || 'Sessions'}
        </MenuItem>

        <SubMenu label={dictionary['navigation'].Finance || 'Finance'} icon={<i className='tabler-building-bank' />}>
          <MenuItem href={`/${locale}/dashboards/listeBanque`}>
            {dictionary['navigation'].ListeBanque || 'Banques'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/listeCompte`}>
            {dictionary['navigation'].ListeCompte || 'Comptes'}
          </MenuItem>
          <MenuItem href={`/${locale}/dashboards/Tresorerie`}>
            {dictionary['navigation'].Tresorerie || 'Trésorerie'}
          </MenuItem>
        </SubMenu>

        {/* --- OPÉRATIONS --- */}
        <MenuItem icon={<i className='tabler-arrows-transfer-up' />} href={`/${locale}/dashboards/transactions`}>
          {dictionary['navigation'].transactions || 'Transactions'}
        </MenuItem>
        <MenuItem icon={<i className='tabler-cash-register' />} href={`/${locale}/dashboards/Cloture`}>
          {dictionary['navigation'].Cloture || 'Clôture'}
        </MenuItem>
      </Menu>
    </ScrollWrapper>
  )
}

export default VerticalMenu
