import { z } from 'zod'

export const BusinessUnitSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  name: z.string(),
  email: z.string().email().nullable().optional(),
  phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  timezone: z.string().nullable().optional(),
  opening_time: z.string().nullable().optional(),
  closing_time: z.string().nullable().optional(),
  currency: z.string().nullable().optional(),
  tax_rate: z.number().nullable().optional(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  deleted_at: z.string().datetime().nullable().optional(),
})

export const CreateBusinessUnitInput = BusinessUnitSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
  deleted_at: true,
})

export const UpdateBusinessUnitInput = BusinessUnitSchema.partial().omit({
  id: true,
  created_at: true,
  updated_at: true,
  deleted_at: true,
})

