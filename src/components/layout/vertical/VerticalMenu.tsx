// src/components/layout/vertical/VerticalMenu.tsx
'use client'

// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'
import Divider from '@mui/material/Divider' // Assurez-vous d'importer Divider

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
        {/* SECTION 1 : DASHBOARDS */}
        <SubMenu label={dictionary['navigation'].dashboards} icon={<i className='tabler-smart-home' />}>
          {<MenuItem href={`/${locale}/dashboards/crm`}>{dictionary['navigation'].crm}</MenuItem>}
          <MenuItem href={`/${locale}/dashboards/analytics`}>{dictionary['navigation'].analytics}</MenuItem>
        </SubMenu>

        {/* SECTION 2 : ANALYSE & SUPERVISION */}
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
        </SubMenu>

        {/* SECTION 3 : STOCK & LOGISTIQUE */}
        <SubMenu
          label={dictionary['navigation'].StockCatalogue || 'Stock & Logistique'}
          icon={<i className='tabler-package' />}
        >
          {/* CATALOGUE */}
          <MenuItem href={`/${locale}/dashboards/Articles`}>
            {dictionary['navigation'].Articles || 'Catalogue Articles'}
          </MenuItem>

          {/* FAMILLES */}
          <MenuItem href={`/${locale}/dashboards/famille`}>
            {dictionary['navigation'].familles || 'Familles Articles'}
          </MenuItem>

          <Divider sx={{ m: 0 }} />

          {/* GESTION DES FLUX */}
          <SubMenu label='Gestion des Flux'>
            <MenuItem href={`/${locale}/dashboards/bon-sortie`}>
              {dictionary['navigation'].bonSortie || 'Bons de Sortie/Retour'}
            </MenuItem>

            <MenuItem href={`/${locale}/dashboards/stock2`}>
              {dictionary['navigation'].stockInitial || 'Stock Actuel/Initial'}
            </MenuItem>
          </SubMenu>

          {/* --- NOUVEAU : GESTION DES SESSIONS --- */}
          <SubMenu label='Gestion Sessions' icon={<i className='tabler-device-desktop-analytics' />}>
            <MenuItem href={`/${locale}/dashboards/sessions`}>{'Session de Ventes '}</MenuItem>
            <MenuItem href={`/${locale}/dashboards/history`}>{'Historique Clôtures'}</MenuItem>
          </SubMenu>

          <Divider sx={{ m: 0 }} />
          {/* ✅ NOUVELLE PAGE : Import Règlements */}
          <MenuItem href={`/${locale}/dashboards/import-reglements`} icon={<i className='tabler-download' />}>
            {dictionary['navigation'].importReglements || 'Import Règlements'}
          </MenuItem>

          <MenuItem icon={<i className='tabler-cash-register' />} href={`/${locale}/dashboards/Clotures`}>
            {dictionary['navigation'].Cloture || 'Clôtures de Caisse'}
          </MenuItem>
          <Divider sx={{ m: 0 }} />
          {/* CONFIGURATION LOGISTIQUE */}
          <SubMenu label='Configuration Logistique' icon={<i className='tabler-settings-2' />}>
            <MenuItem href={`/${locale}/dashboards/listeBanque`} icon={<i className='tabler-building-bank' />}>
              {'Banques'}
            </MenuItem>
            <MenuItem href={`/${locale}/dashboards/Secteur`} icon={<i className='tabler-map-pin' />}>
              {'Secteurs & Villes'}
            </MenuItem>
            <MenuItem href={`/${locale}/dashboards/Presentoir`} icon={<i className='tabler-box-multiple' />}>
              {'Présentoirs'}
            </MenuItem>
            <MenuItem href={`/${locale}/dashboards/Category`} icon={<i className='tabler-list-check' />}>
              {'Boutons Catégories'}
            </MenuItem>
            {/* Ajout Vendeurs/Véhicules si ce n'était pas encore là */}
            <MenuItem href={`/${locale}/dashboards/logictique`} icon={<i className='tabler-user' />}>
              {'Vendeurs & Véhicules'}
            </MenuItem>
          </SubMenu>
        </SubMenu>
      </Menu>
    </ScrollWrapper>
  )
}

export default VerticalMenu
