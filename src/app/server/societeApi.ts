// ==========================================
// 1. API Service Layer
// ==========================================
// Create: src/services/societeApi.ts

export interface SocieteData {
  _id?: string
  id?: string
  id_depot?: string
  nom_comm: string
  activite_comm?: string
  fax?: string
  gsm?: string
  pays?: string
  ville?: string
  adresse?: string
  matr_fisc?: string
  code_tva?: string
  code_cat?: string
  n_etab_sec?: string
  resp_finan?: string
  register_comm?: string
  code_douane?: string
  compte_bancaire?: string
  banque?: string
  compte_postale?: string
  logo?: string
  email?: string
  site_web?: string
  origine_march?: string
  createdAt?: string
  updatedAt?: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, string>
}

class SocieteApiService {
  private baseUrl: string

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
  }

  // Clean phone numbers before sending to API
  private cleanPhoneNumbers(data: Partial<SocieteData>): Partial<SocieteData> {
    const cleaned = { ...data }

    if (cleaned.fax) {
      cleaned.fax = cleaned.fax.replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F\uFEFF\u200B-\u200D]/g, '')
    }

    if (cleaned.gsm) {
      cleaned.gsm = cleaned.gsm.replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F\uFEFF\u200B-\u200D]/g, '')
    }

    return cleaned
  }

  // Get all societes with pagination and filters
  async getSocietes(params?: {
    page?: number
    limit?: number
    search?: string
    pays?: string
    ville?: string
    sort?: string
  }): Promise<ApiResponse<SocieteData[]>> {
    try {
      const queryParams = new URLSearchParams()

      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams.append(key, value.toString())
          }
        })
      }

      const response = await fetch(`${this.baseUrl}/societes?${queryParams}`)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch societes')
      }

      return result
    } catch (error) {
      console.error('Error fetching societes:', error)
      throw error
    }
  }

  // Get single societe by ID
  async getSocieteById(id: string): Promise<ApiResponse<SocieteData>> {
    try {
      const response = await fetch(`${this.baseUrl}/societes/${id}`)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch societe')
      }

      return result
    } catch (error) {
      console.error('Error fetching societe:', error)
      throw error
    }
  }

  // Create new societe
  async createSociete(data: Partial<SocieteData>): Promise<ApiResponse<SocieteData>> {
    try {
      const cleanedData = this.cleanPhoneNumbers(data)

      const response = await fetch(`${this.baseUrl}/societes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(cleanedData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to create societe')
      }

      return result
    } catch (error) {
      console.error('Error creating societe:', error)
      throw error
    }
  }

  // Update societe
  async updateSociete(id: string, data: Partial<SocieteData>): Promise<ApiResponse<SocieteData>> {
    try {
      const cleanedData = this.cleanPhoneNumbers(data)

      const response = await fetch(`${this.baseUrl}/societes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(cleanedData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to update societe')
      }

      return result
    } catch (error) {
      console.error('Error updating societe:', error)
      throw error
    }
  }

  // Load and update in one call (using your custom endpoint)
  async loadAndUpdateSociete(id: string, data?: Partial<SocieteData>): Promise<ApiResponse<any>> {
    try {
      const cleanedData = data ? this.cleanPhoneNumbers(data) : {}

      const response = await fetch(`${this.baseUrl}/societes/${id}/load-and-update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(cleanedData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load and update societe')
      }

      return result
    } catch (error) {
      console.error('Error in load and update:', error)
      throw error
    }
  }

  // Delete societe
  async deleteSociete(id: string): Promise<ApiResponse<SocieteData>> {
    try {
      const response = await fetch(`${this.baseUrl}/societes/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete societe')
      }

      return result
    } catch (error) {
      console.error('Error deleting societe:', error)
      throw error
    }
  }

  // Search by matricule fiscal
  async getSocieteByMatricule(matricule: string): Promise<ApiResponse<SocieteData>> {
    try {
      const response = await fetch(`${this.baseUrl}/societes/matricule/${matricule}`)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to find societe by matricule')
      }

      return result
    } catch (error) {
      console.error('Error searching by matricule:', error)
      throw error
    }
  }
}

export const societeApi = new SocieteApiService()
