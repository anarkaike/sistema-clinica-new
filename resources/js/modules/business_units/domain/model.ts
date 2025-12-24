import type { Business } from '@modules/businesses/domain/model'

export interface BusinessUnit {
  id: number
  business_id: number
  name: string
  email?: string | null
  phone?: string | null
  address?: string | null
  timezone?: string | null
  opening_time?: string | null
  closing_time?: string | null
  currency?: string | null
  tax_rate?: number | null
  created_at: string
  updated_at: string
  deleted_at?: string | null
  business?: Business
}

