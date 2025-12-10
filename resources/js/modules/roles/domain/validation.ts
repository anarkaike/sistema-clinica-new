import { z } from 'zod'

export const RoleSchema = z.object({
  id: z.number(),
  role_name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreateRoleInput = z.object({
  role_name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional()
})

export const UpdateRoleInput = z.object({
  role_name: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional()
})
