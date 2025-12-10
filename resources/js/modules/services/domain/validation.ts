import { z } from 'zod'

export const ServiceSchema = z.object({
  id: z.number(),
  business_id: z.number().optional().nullable(),
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  duration_minutes: z.number(),
  price: z.number(),
  price_promotional: z.number().optional().nullable(),
  is_active: z.boolean(),
  is_package_only: z.boolean().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateServiceInput = z.object({
  business_id: z.number(),
  name: z.string().min(1),
  description: z.string().optional(),
  duration_minutes: z.number(),
  price: z.number(),
  price_promotional: z.number().optional(),
  is_active: z.boolean(),
  is_package_only: z.boolean().optional()
})

export const UpdateServiceInput = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  duration_minutes: z.number().optional(),
  price: z.number().optional(),
  price_promotional: z.number().optional(),
  is_active: z.boolean().optional(),
  is_package_only: z.boolean().optional()
})
