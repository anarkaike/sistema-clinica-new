import { z } from 'zod'

export const BusinessUnitHourSchema = z.object({
  id: z.number(),
  business_unit_id: z.number(),
  day_of_week: z.number().min(0).max(6),
  opening_time: z.string(),
  closing_time: z.string(),
  is_closed: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
})

export const CreateBusinessUnitHourInput = BusinessUnitHourSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
})

export const UpdateBusinessUnitHourInput = BusinessUnitHourSchema.partial().omit({
  id: true,
  created_at: true,
  updated_at: true,
})


