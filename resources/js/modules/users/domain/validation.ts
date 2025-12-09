import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number(),
  business_id: z.number().optional().nullable(),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  role: z.string().optional().nullable(),
  initials: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateUserInput = z.object({
  business_id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  role: z.string().optional()
})

export const UpdateUserInput = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  role: z.string().optional()
})
