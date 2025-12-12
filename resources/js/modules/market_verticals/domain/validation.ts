import { z } from 'zod'

export const MarketVerticalSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  key: z.string().min(1),
  is_active: z.boolean(),
  updated_at: z.string().optional().nullable()
})

export const CreateMarketVerticalInput = z.object({
  name: z.string().min(1),
  key: z.string().min(1),
  is_active: z.boolean().default(true)
})

export const UpdateMarketVerticalInput = z.object({
  name: z.string().min(1).optional(),
  key: z.string().min(1).optional(),
  is_active: z.boolean().optional()
})

