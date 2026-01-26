import { Patient } from '@modules/patients/domain/model'
import { User } from '@modules/auth/domain/model'
import { Service } from '@modules/services/domain/model'

export interface Appointment {
  id: number
  business_id: number
  business_unit_id?: number | null
  user_patient_id?: number | null
  user_id?: number | null
  service_id?: number | null
  sale_item_id?: number | null
  start_time: string
  end_time: string
  service_start_time?: string | null
  service_end_time?: string | null
  status_lookup_id?: number | null
  source?: string | null
  notes_private?: string | null
  notes_public?: string | null
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  
  // Relations
  user_patient?: Patient | null
  user?: User | null
  service?: Service | null
}

