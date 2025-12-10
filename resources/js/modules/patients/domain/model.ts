export interface Patient {
  id: number
  user_id: number
  name?: string | null
  email?: string | null
  phone?: string | null
  emergency_contact_name?: string | null
  emergency_contact_phone?: string | null
  origin?: string | null
  updated_at?: string | null
}
