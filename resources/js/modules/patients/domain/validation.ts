import { z } from 'zod'

export const PatientSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  // Campos do user (relacionamento)
  name: z.string().optional().nullable(),
  full_name: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  cpf: z.string().optional().nullable(),
  birth_date: z.string().optional().nullable(),
  avatar_url: z.string().optional().nullable(),
  is_active: z.boolean().optional(),
  initials: z.string().optional().nullable(),
  // Campos específicos de user_patients
  emergency_contact_name: z.string().optional().nullable(),
  emergency_contact_phone: z.string().optional().nullable(),
  notes_private: z.string().optional().nullable(),
  notes_public: z.string().optional().nullable(),
  origin: z.string().optional().nullable(),
  origin_lookup_id: z.number().optional().nullable(),
  // Endereço
  address_street: z.string().optional().nullable(),
  address_number: z.string().optional().nullable(),
  address_complement: z.string().optional().nullable(),
  address_neighborhood: z.string().optional().nullable(),
  address_city: z.string().optional().nullable(),
  address_state: z.string().optional().nullable(),
  address_zip_code: z.string().optional().nullable(),
  // Timestamps
  created_at: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable(),
  deleted_at: z.string().optional().nullable(),
})

export const CreatePatientInput = z.object({
  user_id: z.number().min(1, 'O usuário é obrigatório'),
  emergency_contact_name: z.string().max(255).optional(),
  emergency_contact_phone: z.string().max(20).regex(/^\+?\d{10,15}$/, 'Telefone inválido').optional(),
  notes_private: z.string().optional(),
  notes_public: z.string().optional(),
  origin: z.string().max(255).optional(),
  origin_lookup_id: z.number().optional(),
  address_street: z.string().max(255).optional(),
  address_number: z.string().max(20).optional(),
  address_complement: z.string().max(255).optional(),
  address_neighborhood: z.string().max(255).optional(),
  address_city: z.string().max(255).optional(),
  address_state: z.string().max(2).optional(),
  address_zip_code: z.string().max(10).optional(),
})

export const UpdatePatientInput = z.object({
  user_id: z.number().min(1).optional(),
  emergency_contact_name: z.string().max(255).optional(),
  emergency_contact_phone: z.string().max(20).regex(/^\+?\d{10,15}$/, 'Telefone inválido').optional(),
  notes_private: z.string().optional(),
  notes_public: z.string().optional(),
  origin: z.string().max(255).optional(),
  origin_lookup_id: z.number().optional(),
  address_street: z.string().max(255).optional(),
  address_number: z.string().max(20).optional(),
  address_complement: z.string().max(255).optional(),
  address_neighborhood: z.string().max(255).optional(),
  address_city: z.string().max(255).optional(),
  address_state: z.string().max(2).optional(),
  address_zip_code: z.string().max(10).optional(),
})
