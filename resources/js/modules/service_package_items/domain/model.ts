export interface ServicePackageItem {
  id: number
  service_package_id: number
  service_id: number
  quantity: number
  unit_price: number
  discount_amount: number
  total_price: number
  sessions_included?: number | null // Quantidade de sessões incluídas do procedimento no pacote
  created_at?: string | null
  updated_at?: string | null
}

