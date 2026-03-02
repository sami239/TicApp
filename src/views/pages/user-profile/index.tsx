'use client'

// React Imports
import { useState } from 'react'
import type { ReactElement, SyntheticEvent } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'

// Hook Imports
import { useT } from '@/hooks/useTranslations'

// Component Imports
import UserProfileHeader from './UserProfileHeader'
import CustomTabList from '@core/components/mui/TabList'

// Page Components
import CompanyPage from './company/page'
import ContactPage from './contact/page'
import AddressPage from './address/page'

import LegalPage from './Legal/page'
import BankingPage from './Banking/page'
import AdditionalPage from './Additional/page'

import DocumentsPage from './Documents/page'

import FiscalPage from './Fiscal/page'
import SecurityPage from './Security/page'
import ProjectsPage from './projects/index'
import Connections from './teams/index'

//import ProjectsPage from './pages/ProjectsPage'

const UserProfile = () => {
  const t = useT()
  const [activeTab, setActiveTab] = useState('company')

  const handleChange = (event: SyntheticEvent, value: string) => {
    setActiveTab(value)
  }

  // Tab content mapping
  const tabContentList: { [key: string]: ReactElement } = {
    company: <CompanyPage />,
    contact: <ContactPage />,
    address: <AddressPage />,
    legal: <LegalPage />,
    banking: <BankingPage />,
    additional: <AdditionalPage />,
    documents: <DocumentsPage />,
    fiscal: <FiscalPage />,
    security: <SecurityPage />,
    projects: <ProjectsPage />,
    teams: <Connections />
  }

  return (
    <Grid container spacing={6}>
      <Grid size={{ xs: 12 }}>
        <UserProfileHeader />
      </Grid>
      <Grid size={{ xs: 12 }} className='flex flex-col gap-6'>
        <TabContext value={activeTab}>
          <CustomTabList onChange={handleChange} variant='scrollable' pill='true'>
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-building text-lg' />
                  {t('tabs.company', 'Entreprise')}
                </div>
              }
              value='company'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-phone text-lg' />
                  {t('tabs.contact', 'Contact')}
                </div>
              }
              value='contact'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-map-pin text-lg' />
                  {t('tabs.address', 'Adresse')}
                </div>
              }
              value='address'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-file-text text-lg' />
                  {t('tabs.legal', 'Légal')}
                </div>
              }
              value='legal'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-credit-card text-lg' />
                  {t('tabs.banking', 'Bancaire')}
                </div>
              }
              value='banking'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-dots text-lg' />
                  {t('tabs.additional', 'Divers')}
                </div>
              }
              value='additional'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-file-invoice text-lg' />
                  {t('tabs.documents', 'Numérotation des documents')}
                </div>
              }
              value='documents'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-calculator text-lg' />
                  {t('tabs.fiscal', 'Configuration fiscale')}
                </div>
              }
              value='fiscal'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-shield-lock text-lg' />
                  {t('tabs.security', 'Sécurité')}
                </div>
              }
              value='security'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-briefcase text-lg' />
                  {t('tabs.Role', 'Role')}
                </div>
              }
              value='projects'
            />
            <Tab
              label={
                <div className='flex items-center gap-1.5'>
                  <i className='tabler-briefcase text-lg' />
                  {t('tabs.Role', 'teams')}
                </div>
              }
              value='teams'
            />
          </CustomTabList>

          <TabPanel value={activeTab} className='p-0'>
            {tabContentList[activeTab]}
          </TabPanel>
        </TabContext>
      </Grid>
    </Grid>
  )
}

export default UserProfile
