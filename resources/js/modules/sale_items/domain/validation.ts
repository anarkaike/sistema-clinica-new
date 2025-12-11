import { z } from 'zod'

export const SaleItemSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  sale_id: z.number(),
  service_id: z.number().optional().nullable(),
  quantity: z.number(),
  unit_price: z.number(),
  total_price: z.number(),
  created_at: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateSaleItemInput = z.object({
  business_id: z.number(),
  business_unit_id: z.number().optional(),
  sale_id: z.number(),
  service_id: z.number().optional(),
  quantity: z.number().min(1),
  unit_price: z.number().min(0),
  total_price: z.number().min(0)
})

export const UpdateSaleItemInput = z.object({
  service_id: z.number().optional(),
  quantity: z.number().min(1).optional(),
  unit_price: z.number().min(0).optional(),
  total_price: z.number().min(0).optional()
})

