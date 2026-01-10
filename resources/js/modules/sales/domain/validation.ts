import { z } from 'zod'

export const SaleSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  user_patient_id: z.number().optional().nullable(),
  name: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  price: z.number().optional(),
  total_amount: z.number(),
  discount_amount: z.number(),
  final_amount: z.number(),
  status: z.string().optional().nullable(),
  is_active: z.boolean().optional(),
  notes: z.string().optional().nullable(),
  created_at: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable(),
  pre_sale_recommendations: z.string().optional().nullable(),
  pos_sale_recommendations: z.string().optional().nullable(),
  professionals: z.array(z.any()).optional().nullable()
})

export const CreateSaleInput = z.object({
  business_id: z.number(),
  business_unit_id: z.number().optional(),
  user_patient_id: z.number().optional(),
  name: z.string().optional(),
  description: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  price: z.number().optional(),
  total_amount: z.number(),
  discount_amount: z.number(),
  final_amount: z.number(),
  status: z.string().optional(),
  is_active: z.boolean().optional(),
  notes: z.string().optional(),
  pre_sale_recommendations: z.string().optional().nullable(),
  pos_sale_recommendations: z.string().optional().nullable(),
  professionals: z.array(z.any()).optional()
})

export const UpdateSaleInput = z.object({
  business_unit_id: z.number().optional(),
  user_patient_id: z.number().optional(),
  name: z.string().optional(),
  description: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  price: z.number().optional(),
  total_amount: z.number().optional(),
  discount_amount: z.number().optional(),
  final_amount: z.number().optional(),
  status: z.string().optional(),
  is_active: z.boolean().optional(),
  notes: z.string().optional(),
  pre_sale_recommendations: z.string().optional().nullable(),
  pos_sale_recommendations: z.string().optional().nullable(),
  professionals: z.array(z.any()).optional()
})
