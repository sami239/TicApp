export type SocieteType = {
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

export type ApiResponse<T> = {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, string>
  pagination?: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
  }
}
