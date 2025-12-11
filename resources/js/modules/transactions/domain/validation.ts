import { z } from 'zod'

export const TransactionSchema = z.object({
  id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  sale_id: z.number(),
  amount: z.number(),
  payment_method: z.string().optional().nullable(),
  status: z.string().optional().nullable(),
  transaction_date: z.string().optional().nullable(),
  created_at: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateTransactionInput = z.object({
  business_id: z.number(),
  business_unit_id: z.number().optional(),
  sale_id: z.number(),
  amount: z.number().min(0),
  payment_method: z.string().optional(),
  status: z.string().optional(),
  transaction_date: z.string().optional()
})

export const UpdateTransactionInput = z.object({
  amount: z.number().min(0).optional(),
  payment_method: z.string().optional(),
  status: z.string().optional(),
  transaction_date: z.string().optional()
})

