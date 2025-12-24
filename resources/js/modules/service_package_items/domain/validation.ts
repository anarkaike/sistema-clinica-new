import { z } from 'zod'

export const ServicePackageItemSchema = z.object({
  id: z.number(),
  service_package_id: z.number(),
  service_id: z.number(),
  quantity: z.number().min(1),
  unit_price: z.number().min(0),
  discount_amount: z.number().min(0).optional().nullable(),
  total_price: z.number().min(0),
  sessions_included: z.number().min(1).optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateServicePackageItemInput = z.object({
  service_package_id: z.number(),
  service_id: z.number(),
  quantity: z.number().min(1),
  unit_price: z.number().min(0),
  discount_amount: z.number().min(0).optional(),
  sessions_included: z.number().min(1).optional(),
})

export const UpdateServicePackageItemInput = z.object({
  service_id: z.number().optional(),
  quantity: z.number().min(1).optional(),
  unit_price: z.number().min(0).optional(),
  discount_amount: z.number().min(0).optional(),
  sessions_included: z.number().min(1).optional(),
})

