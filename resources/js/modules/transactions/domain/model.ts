export type Transaction = {
  id: number
  business_id: number
  business_unit_id?: number | null
  sale_id: number
  amount: number
  payment_method?: string | null
  status_lookup_id?: number | null
  status?: string | null
  transaction_date?: string | null
  created_at?: string | null
  updated_at?: string | null
}

