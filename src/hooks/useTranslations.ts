'use client'

import { useState, useEffect, useCallback } from 'react'

import { useParams } from 'next/navigation'

type Dictionary = Record<string, any>
type InterpolationParams = Record<string, string | number>

// Cache et état global
const dictionaryCache = new Map<string, Dictionary>()
let isLoading = false

// Dictionnaire de fallback en cas d'erreur
const fallbackDictionary: Dictionary = {
  navigation: {
    analytics: 'Analytics',
    dashboards: 'Dashboards',
    crm: 'CRM'
  },
  analytics: {
    averageDailySales: 'Average Daily Sales',
    totalSalesThisMonth: 'Total Sales This Month'
  },
  common: {
    loading: 'Loading...',
    error: 'Error',
    save: 'Save'
  },
  company: {
    activity: 'Software development and IT services',
    since: 'Since {{year}}',
    logoAlt: 'Company Logo'
  },
  cities: {
    tunis: 'Tunis'
  },
  countries: {
    tunisie: 'Tunisia'
  }
}

const loadDictionary = async (locale: string): Promise<Dictionary> => {
  // Éviter les appels multiples simultanés
  if (isLoading) {
    return new Promise(resolve => {
      const checkCache = () => {
        if (dictionaryCache.has(locale)) {
          resolve(dictionaryCache.get(locale)!)
        } else {
          setTimeout(checkCache, 50)
        }
      }

      checkCache()
    })
  }

  isLoading = true

  try {
    // Essayer de charger le dictionnaire pour la locale demandée
    let dictionary: Dictionary

    switch (locale) {
      case 'ar':
        dictionary = await import('@/data/dictionaries/ar.json')
        break
      case 'fr':
        dictionary = await import('@/data/dictionaries/fr.json')
        break
      default:
        dictionary = await import('@/data/dictionaries/en.json')
    }

    const result = dictionary.default || dictionary

    dictionaryCache.set(locale, result)

    return result
  } catch (error) {
    console.warn(`Could not load dictionary for locale: ${locale}, using fallback`)
    dictionaryCache.set(locale, fallbackDictionary)

    return fallbackDictionary
  } finally {
    isLoading = false
  }
}

// Fonction utilitaire pour l'interpolation
const interpolateString = (template: string, params: InterpolationParams = {}): string => {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return params[key]?.toString() || match
  })
}

export const useTranslations = () => {
  const params = useParams()
  const [dictionary, setDictionary] = useState<Dictionary>(fallbackDictionary)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const locale = (params?.lang as string) || 'en'

  useEffect(() => {
    const initDictionary = async () => {
      try {
        setError(null)

        // Vérifier le cache d'abord
        if (dictionaryCache.has(locale)) {
          setDictionary(dictionaryCache.get(locale)!)
          setLoading(false)

          return
        }

        // Charger le dictionnaire
        const dict = await loadDictionary(locale)

        setDictionary(dict)
      } catch (err) {
        setError(`Failed to load translations for ${locale}`)
        setDictionary(fallbackDictionary)
      } finally {
        setLoading(false)
      }
    }

    initDictionary()
  }, [locale])

  const t = useCallback(
    (
      key: string,
      fallbackOrParams?: string | InterpolationParams,
      interpolationParams?: InterpolationParams
    ): string => {
      if (!dictionary) return typeof fallbackOrParams === 'string' ? fallbackOrParams : key

      const keys = key.split('.')
      let value: any = dictionary

      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k]
        } else {
          // Si pas trouvé, utiliser le fallback
          const fallback = typeof fallbackOrParams === 'string' ? fallbackOrParams : key
          const params = typeof fallbackOrParams === 'object' ? fallbackOrParams : interpolationParams

          return params ? interpolateString(fallback, params) : fallback
        }
      }

      if (typeof value === 'string') {
        // Déterminer les paramètres d'interpolation
        const params = typeof fallbackOrParams === 'object' ? fallbackOrParams : interpolationParams

        return params ? interpolateString(value, params) : value
      }

      return typeof fallbackOrParams === 'string' ? fallbackOrParams : key
    },
    [dictionary]
  )

  // Fonction pour vérifier si la langue est RTL
  const isRTL = useCallback(() => {
    return locale === 'ar'
  }, [locale])

  // Fonction pour obtenir la direction du texte
  const getTextDirection = useCallback(() => {
    return isRTL() ? 'rtl' : 'ltr'
  }, [isRTL])

  return {
    t,
    dictionary,
    locale,
    loading,
    error,
    isRTL: isRTL(),
    textDirection: getTextDirection()
  }
}

// Hook simplifié pour juste la fonction t
export const useT = () => {
  const { t } = useTranslations()

  return t
}

// Hook avec informations supplémentaires
export const useLocale = () => {
  const { locale, loading, error, isRTL, textDirection } = useTranslations()

  return { locale, loading, error, isRTL, textDirection }
}
