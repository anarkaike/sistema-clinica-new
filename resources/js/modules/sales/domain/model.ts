export type Sale = {
  id: number
  business_id: number
  business_unit_id?: number | null
  user_patient_id?: number | null
  total_amount: number
  discount_amount: number
  final_amount: number
  status?: string | null
  notes?: string | null
  created_at?: string | null
  updated_at?: string | null
  pre_sale_recommendations?: string | null
  pos_sale_recommendations?: string | null
  professionals?: any[] | null
}

