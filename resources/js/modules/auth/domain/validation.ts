import { z } from 'zod'

export const SessionUserSchema = z.object({
  id:                   z.number(),
  name:                 z.string().optional(),
  email:                z.string().email().optional(),
  business_id:          z.number().nullable().optional(),
  business_unit_id:     z.number().nullable().optional(),
  role:                 z.string().nullable().optional()
})

export const RegisterBusinessInput = z.object({
  business:             z.object({
    name:                   z.string().min(1),
    domain:                 z.string().optional(),
    slug:                   z.string().optional(),
    plan_id:                z.number().optional()
  }),
  unit:                 z.object({
    email:                  z.string().email(),
    name:                   z.string().optional(),
    timezone:               z.string().optional()
  }),
  user: z.object({
    name:               z.string().min(1),
    email:                  z.string().email(),
    password:               z.string().min(8),
    password_confirmation:  z.string().min(8)
  })
}).refine((data) => data.user.password === data.user.password_confirmation, {
  path: ['user', 'password_confirmation']
})
