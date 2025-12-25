import { UserProfessional } from '@modules/user_professionals/domain/model'
import { ServiceCategory } from '@modules/service_categories/domain/model'

export interface Service {
  id: number
  business_id: number
  name: string
  image?: string | File | null
  description?: string | null
  duration_minutes: number
  price: number
  price_promotional?: number | null
  is_active: boolean
  is_package_only?: boolean
  category_id?: number | null
  category?: ServiceCategory | null
  min_sessions?: number | null
  max_sessions?: number | null
  session_frequency_notes?: string | null
  pre_service_recommendations?: string | null
  pos_service_recommendations?: string | null
  updated_at?: string | null
  professionals?: UserProfessional[]
}
