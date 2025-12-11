export type SaleItem = {
  id: number
  business_id: number
  business_unit_id?: number | null
  sale_id: number
  service_id?: number | null
  quantity: number
  unit_price: number
  total_price: number
  created_at?: string | null
  updated_at?: string | null
}

