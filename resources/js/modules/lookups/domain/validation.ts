import { z } from 'zod'

export const LookupSchema = z.object({
  lookup_id: z.number(),
  type: z.string(),
  value: z.string(),
  label: z.string(),
  display_order: z.number().optional(),
  is_active: z.boolean().optional(),
  metadata: z.any().optional(),
  color_hex: z.string().optional().nullable()
})
