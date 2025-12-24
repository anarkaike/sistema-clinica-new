export interface Patient {
  id: number
  user_id: number
  // Campos do user (relacionamento)
  name?: string | null
  full_name?: string | null
  email?: string | null
  phone?: string | null
  cpf?: string | null
  birth_date?: string | null
  avatar_url?: string | null
  is_active?: boolean
  initials?: string | null
  // Campos específicos de user_patients
  emergency_contact_name?: string | null
  emergency_contact_phone?: string | null
  notes_private?: string | null
  notes_public?: string | null
  origin?: string | null
  origin_lookup_id?: number | null
  // Endereço
  address_street?: string | null
  address_number?: string | null
  address_complement?: string | null
  address_neighborhood?: string | null
  address_city?: string | null
  address_state?: string | null
  address_zip_code?: string | null
  // Timestamps
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
}
