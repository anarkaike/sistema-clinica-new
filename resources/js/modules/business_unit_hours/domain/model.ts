import type { BusinessUnit } from '@modules/business_units/domain/model'

export interface BusinessUnitHour {
  id: number
  business_unit_id: number
  day_of_week: number
  opening_time: string
  closing_time: string
  is_closed: boolean
  created_at: string
  updated_at: string
  business_unit?: BusinessUnit
}


