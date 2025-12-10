import { z } from 'zod'

export const ServicePackageSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  name: z.string().min(1),
  description: z.string().optional().nullable(),
  total_price: z.number(),
  discount_amount: z.number(),
  is_active: z.boolean(),
  items_count: z.number().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateServicePackageInput = z.object({
  business_id: z.number(),
  business_unit_id: z.number().optional(),
  name: z.string().min(1),
  description: z.string().optional(),
  total_price: z.number(),
  discount_amount: z.number(),
  is_active: z.boolean()
})

export const UpdateServicePackageInput = z.object({
  business_unit_id: z.number().optional(),
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  total_price: z.number().optional(),
  discount_amount: z.number().optional(),
  is_active: z.boolean().optional()
})
