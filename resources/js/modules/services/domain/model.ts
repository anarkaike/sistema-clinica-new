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
  updated_at?: string | null
}
