import { z } from 'zod'

export const PatientSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  name: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  emergency_contact_name: z.string().optional().nullable(),
  emergency_contact_phone: z.string().optional().nullable(),
  origin: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable()
})

export const CreatePatientInput = z.object({
  user_id: z.number(),
  emergency_contact_name: z.string().optional(),
  emergency_contact_phone: z.string().optional(),
  origin: z.string().optional()
})

export const UpdatePatientInput = z.object({
  emergency_contact_name: z.string().optional(),
  emergency_contact_phone: z.string().optional(),
  origin: z.string().optional()
})
