import type { SocieteType } from '@/types/pages/societeTypes'

// Clean phone numbers to remove Unicode characters
export const cleanPhoneNumbers = (data: Partial<SocieteType>): Partial<SocieteType> => {
  const cleaned = { ...data }

  if (cleaned.fax) {
    cleaned.fax = cleaned.fax.replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F\uFEFF\u200B-\u200D]/g, '')
  }

  if (cleaned.gsm) {
    cleaned.gsm = cleaned.gsm.replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F\uFEFF\u200B-\u200D]/g, '')
  }

  return cleaned
}

// Generate unique ID
export const generateSocieteId = (): string => {
  return 'SOC' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 3).toUpperCase()
}

// Validate required fields
export const validateSociete = (data: Partial<SocieteType>): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  if (!data.nom_comm || data.nom_comm.trim() === '') {
    errors.nom_comm = 'Le nom commercial est obligatoire'
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Format email invalide'
  }

  if (data.fax && !/^[\+]?[0-9\s\-\(\)]{8,20}$/.test(data.fax)) {
    errors.fax = 'Format de fax invalide'
  }

  if (data.gsm && !/^[\+]?[0-9\s\-\(\)]{8,20}$/.test(data.gsm)) {
    errors.gsm = 'Format de GSM invalide'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
