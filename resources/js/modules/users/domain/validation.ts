import { z } from 'zod'
import { passwordRules, passwordMatchRefinement } from '@/composables/usePasswordRules'

export const MembershipSchema = z.object({
  membership_id: z.number(),
  business_id: z.number(),
  business_unit_id: z.number().optional().nullable(),
  role_id: z.number(),
  status_lookup_id: z.number().optional().nullable(),
  role: z.object({
    id: z.number(),
    role_name: z.string(),
    slug: z.string(),
    description: z.string().optional().nullable(),
    is_admin_saas: z.boolean().optional(),
  }).optional().nullable(),
  business_unit: z.object({
    id: z.number(),
    business_id: z.number(),
    name: z.string(),
    email: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
  }).optional().nullable(),
}).optional().nullable()

export const UserSchema = z.object({
  id: z.number(),
  // ⚠️ NOTA: users NÃO têm business_id diretamente - use membership.business_id
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().optional().nullable(),
  password_confirmation: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  full_name: z.string().optional().nullable(),
  cpf: z.string().optional().nullable(),
  birth_date: z.string().optional().nullable(),
  avatar_url: z.string().optional().nullable(),
  is_active: z.boolean().optional(),
  status: z.string().optional().nullable(),
  role: z.string().optional().nullable(),
  initials: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable(),
  // Membership data para o business atual (via relacionamento memberships)
  membership: MembershipSchema,
})

const UserOptionalFields = z.object({
  phone: z.string().nullable().optional(),
  full_name: z.string({ required_error: 'Nome é obrigatório', invalid_type_error: 'Nome é obrigatório' }).min(1, 'Nome é obrigatório'),
  cpf: z.string().nullable().optional(),
  birth_date: z.string().nullable().optional(),
  avatar_url: z.string().nullable().optional(),
  is_active: z.boolean().optional(),
  status: z.string().optional().nullable(),
  role: z.union([z.string(), z.number()], {
    required_error: 'Perfil é obrigatório',
    invalid_type_error: 'Perfil é obrigatório'
  }).or(z.null().refine(() => false, { message: 'Perfil é obrigatório' }))
})

// Schema para validação frontend (antes de remover password_confirmation)
export const CreateUserInputFrontend = z.object({
  business_id: z.number({ required_error: 'Empresa é obrigatória', invalid_type_error: 'Empresa é obrigatória' }),
  // name é derivado do full_name, então validamos full_name acima e deixamos name opcional ou validado implicitamente
  name: z.string().optional(),
  email: z.string({ required_error: 'E-mail é obrigatório', invalid_type_error: 'E-mail é obrigatório' }).email('E-mail inválido'),
  ...passwordRules
}).merge(UserOptionalFields).superRefine(passwordMatchRefinement)

// Schema para validação backend (após remover password_confirmation)
export const CreateUserInput = z.object({
  business_id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8)
}).merge(UserOptionalFields)

// Schema para validação frontend (antes de remover password_confirmation)
export const UpdateUserInputFrontend = z.object({
  name: z.string({ required_error: 'Nome é obrigatório' }).min(1, 'Nome é obrigatório').optional(),
  email: z.string({ required_error: 'E-mail é obrigatório' }).email('E-mail inválido').optional(),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres').optional().nullable().or(z.literal('')),
  password_confirmation: z.string().min(8, 'Confirmação de senha deve ter no mínimo 8 caracteres').optional().nullable().or(z.literal(''))
}).merge(UserOptionalFields).superRefine((data, ctx) => {
  if (data.password || data.password_confirmation) {
    passwordMatchRefinement(data, ctx)
  }
})

// Schema para validação backend (após remover password_confirmation)
export const UpdateUserInput = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(8).optional()
}).merge(UserOptionalFields)
