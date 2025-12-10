export interface ServicePackage {
  id: number
  business_id: number
  business_unit_id?: number | null
  name: string
  description?: string | null
  total_price: number
  discount_amount: number
  is_active: boolean
  items_count?: number | null
  updated_at?: string | null
}
