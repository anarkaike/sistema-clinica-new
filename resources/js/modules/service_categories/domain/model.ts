export interface ServiceCategory {
  id: number
  business_id: number
  business_unit_id?: number | null
  market_vertical_id?: number | null
  name: string
  image?: string | null
  color?: string | null
  icon?: string | null
  description?: string | null
  is_active: boolean
  created_at?: string
  updated_at?: string
  deleted_at?: string | null
}

