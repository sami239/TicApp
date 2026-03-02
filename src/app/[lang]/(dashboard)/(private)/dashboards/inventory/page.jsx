// src/app/[lang]/(dashboard)/inventory/page.jsx

import InventoryManager from '@views/inventory/InventoryManager'

// 1. Définir les langues supportées (Standard Vuexy)
export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'fr' }, { lang: 'ar' }]
}

// 2. Optionnel: Forcer le rendu dynamique si vous utilisez des cookies/localStorage
export const dynamic = 'force-dynamic'

const InventoryPage = () => {
  return <InventoryManager />
}

export default InventoryPage
