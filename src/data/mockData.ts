// src/data/mockData.js

export const mockArticles = [
  {
    id: 'art-001',
    designation: 'Produit A',
    reference: 'REF001',
    prixUnitaire: 12.5,
    tauxTVA: 19,
    emplacement: 'A1-01',
    stockDisponible: 100
  },
  {
    id: 'art-002',
    designation: 'Produit B',
    reference: 'REF002',
    prixUnitaire: 8.75,
    tauxTVA: 19,
    emplacement: 'A1-02',
    stockDisponible: 75
  },
  {
    id: 'art-003',
    designation: 'Produit C',
    reference: 'REF003',
    prixUnitaire: 24.99,
    tauxTVA: 7,
    emplacement: 'B2-01',
    stockDisponible: 50
  },
  {
    id: 'art-004',
    designation: 'Produit D',
    reference: 'REF004',
    prixUnitaire: 15.0,
    tauxTVA: 19,
    emplacement: 'B2-02',
    stockDisponible: 120
  },
  {
    id: 'art-005',
    designation: 'Produit E',
    reference: 'REF005',
    prixUnitaire: 32.5,
    tauxTVA: 7,
    emplacement: 'C3-01',
    stockDisponible: 30
  }
]

export const mockDepots = [
  { id: 'dep-001', nom: 'Dépôt Principal', adresse: '123 Rue Principale, Tunis' },
  { id: 'dep-002', nom: 'Dépôt Secondaire', adresse: '456 Avenue Secondaire, Sousse' },
  { id: 'dep-003', nom: 'Dépôt Nord', adresse: '789 Boulevard Nord, Bizerte' }
]

export const mockClients = [
  {
    id: 'cli-001',
    nom: 'Client Entreprise A',
    email: 'contact@client-a.com',
    adresse: '12 Rue des Clients, Tunis',
    telephone: '70123456'
  },
  {
    id: 'cli-002',
    nom: 'Client Entreprise B',
    email: 'info@client-b.com',
    adresse: '34 Avenue des Affaires, Sfax',
    telephone: '98765432'
  },
  {
    id: 'cli-003',
    nom: 'Client Particulier',
    email: 'particulier@email.com',
    adresse: '56 Impasse Personnelle, Nabeul',
    telephone: '23123456'
  }
]

export const mockFournisseurs = [
  {
    id: 'four-001',
    nom: 'Fournisseur Global',
    email: 'contact@fournisseur.com',
    adresse: '789 Rue des Fournisseurs, Tunis',
    telephone: '50123456'
  },
  {
    id: 'four-002',
    nom: 'Grossiste Import',
    email: 'info@grossiste.com',
    adresse: '1010 Avenue Import, Sousse',
    telephone: '52123456'
  }
]

export const mockVendeurs = [
  { id: 'vend-001', nom: 'Mohamed Ali', email: 'm.ali@entreprise.com', telephone: '98123456' },
  { id: 'vend-002', nom: 'Fatma Ben Ammar', email: 'f.benammar@entreprise.com', telephone: '22123456' },
  { id: 'vend-003', nom: 'Samir Trabelsi', email: 's.trabelsi@entreprise.com', telephone: '96123456' }
]
