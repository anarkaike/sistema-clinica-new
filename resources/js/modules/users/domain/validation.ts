import { z } from 'zod'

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
  role: z.string().optional().nullable(),
  initials: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable(),
  // Membership data para o business atual (via relacionamento memberships)
  membership: MembershipSchema,
})

// Schema para validação frontend (antes de remover password_confirmation)
export const CreateUserInputFrontend = z.object({
  business_id: z.number({ required_error: 'Empresa é obrigatória' }),
  name: z.string({ required_error: 'Nome é obrigatório' }).min(1, 'Nome é obrigatório'),
  email: z.string({ required_error: 'E-mail é obrigatório' }).email('E-mail inválido'),
  password: z.string({ required_error: 'Senha é obrigatória' }).min(8, 'Senha deve ter no mínimo 8 caracteres'),
  password_confirmation: z.string({ required_error: 'Confirmação de senha é obrigatória' }).min(8, 'Confirmação de senha deve ter no mínimo 8 caracteres'),
  phone: z.string().optional(),
  full_name: z.string().optional(),
  cpf: z.string().optional(),
  birth_date: z.string().optional(),
  avatar_url: z.string().optional().nullable(),
  is_active: z.boolean().optional(),
  role: z.union([z.string(), z.number()]).optional()
}).refine((data) => data.password === data.password_confirmation, {
  message: 'As senhas não coincidem',
  path: ['password_confirmation']
})

// Schema para validação backend (após remover password_confirmation)
export const CreateUserInput = z.object({
  business_id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
  full_name: z.string().optional(),
  cpf: z.string().optional(),
  birth_date: z.string().optional(),
  avatar_url: z.string().optional(),
  is_active: z.boolean().optional(),
  role: z.union([z.string(), z.number()]).optional()
})

// Schema para validação frontend (antes de remover password_confirmation)
export const UpdateUserInputFrontend = z.object({
  name: z.string({ required_error: 'Nome é obrigatório' }).min(1, 'Nome é obrigatório').optional(),
  email: z.string({ required_error: 'E-mail é obrigatório' }).email('E-mail inválido').optional(),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres').optional(),
  password_confirmation: z.string().min(8, 'Confirmação de senha deve ter no mínimo 8 caracteres').optional(),
  phone: z.string().optional(),
  full_name: z.string().optional(),
  cpf: z.string().optional(),
  birth_date: z.string().optional(),
  avatar_url: z.string().optional().nullable(),
  is_active: z.boolean().optional(),
  role: z.union([z.string(), z.number()]).optional()
}).refine((data) => {
  if (data.password || data.password_confirmation) {
    return data.password === data.password_confirmation
  }
  return true
}, {
  message: 'As senhas não coincidem',
  path: ['password_confirmation']
})

// Schema para validação backend (após remover password_confirmation)
export const UpdateUserInput = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(8).optional(),
  phone: z.string().optional(),
  full_name: z.string().optional(),
  cpf: z.string().optional(),
  birth_date: z.string().optional(),
  avatar_url: z.string().optional(),
  is_active: z.boolean().optional(),
  role: z.union([z.string(), z.number()]).optional()
})
