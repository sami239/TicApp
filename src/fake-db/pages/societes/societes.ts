import type { SocieteType } from '@/types/pages/societeTypes'

export const db: SocieteType[] = [
  {
    _id: '673abc123def456789',
    id: 'SOC12345678ABC',
    id_depot: 'DEPOT001',
    nom_comm: 'Société Innovante SARL',
    activite_comm: 'Commerce et distribution de produits électroniques',
    fax: '+216 71 234 567',
    gsm: '+216 98 123 456',
    pays: 'Tunisie',
    ville: 'Sfax',
    adresse: 'Avenue de la République, Immeuble El Nour, 3ème étage',
    matr_fisc: 'TN123456789',
    code_tva: 'TVA987654321',
    code_cat: 'ELEC',
    n_etab_sec: 'SEC001',
    resp_finan: 'Mohamed Ben Ahmed',
    register_comm: 'RC789456123',
    code_douane: 'DOU456789',
    compte_bancaire: '12345678901234567890',
    banque: 'Banque Internationale Arabe de Tunisie',
    compte_postale: 'CCP789123',
    logo: 'https://www.example.com/logo-societe.png',
    email: 'contact@societe-innovante.tn',
    site_web: 'https://www.societe-innovante.tn',
    origine_march: 'Marché national et international',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    _id: '673def456ghi789012',
    id: 'SOC87654321DEF',
    nom_comm: 'TechStart Tunisia',
    activite_comm: 'Développement de solutions logicielles',
    gsm: '+216 22 987 654',
    pays: 'Tunisie',
    ville: 'Tunis',
    adresse: 'Lac 2, Immeuble Business Center',
    matr_fisc: 'TN987654321',
    email: 'info@techstart.tn',
    site_web: 'https://www.techstart.tn',
    resp_finan: 'Amira Chakroun',
    banque: 'Banque de Tunisie',
    createdAt: '2024-01-20T14:15:00Z',
    updatedAt: '2024-01-20T14:15:00Z'
  }
]
