import { z } from 'zod'

export const SaleSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  user_patient_id: z.number().optional().nullable(),
  total_amount: z.number(),
  discount_amount: z.number(),
  final_amount: z.number(),
  status: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  created_at: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateSaleInput = z.object({
  business_id: z.number(),
  business_unit_id: z.number().optional(),
  user_patient_id: z.number().optional(),
  total_amount: z.number(),
  discount_amount: z.number(),
  final_amount: z.number(),
  status: z.string().optional(),
  notes: z.string().optional()
})

export const UpdateSaleInput = z.object({
  business_unit_id: z.number().optional(),
  user_patient_id: z.number().optional(),
  total_amount: z.number().optional(),
  discount_amount: z.number().optional(),
  final_amount: z.number().optional(),
  status: z.string().optional(),
  notes: z.string().optional()
})
