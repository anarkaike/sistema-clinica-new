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

export const WorkScheduleSchema = z.object({
  user_work_schedule_id: z.number().optional(),
  user_id: z.number().optional(),
  day_of_week: z.number(),
  period_type: z.string(),
  start_time: z.string(),
  end_time: z.string(),
})

// Helper para converter "HH:mm" em minutos
const timeToMinutes = (time: string) => {
  if (!time) return 0
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export const WorkScheduleInputSchema = WorkScheduleSchema.refine((data) => {
  return timeToMinutes(data.start_time) < timeToMinutes(data.end_time)
}, {
  message: 'O horário final deve ser maior que o inicial',
  path: ['end_time']
})

const WorkSchedulesListSchema = z.array(WorkScheduleInputSchema)
  .optional()
  .nullable()
  .superRefine((schedules, ctx) => {
    if (!schedules || schedules.length === 0) return

    // Agrupar por dia da semana preservando o índice original
    const byDay: Record<number, { schedule: z.infer<typeof WorkScheduleSchema>, index: number }[]> = {}
    
    schedules.forEach((s, index) => {
      const day = s.day_of_week
      if (!byDay[day]) byDay[day] = []
      byDay[day].push({ schedule: s, index })
    })

    Object.values(byDay).forEach((daySchedules) => {
      // Ordenar por horário de início
      daySchedules.sort((a, b) => timeToMinutes(a.schedule.start_time) - timeToMinutes(b.schedule.start_time))

      for (let i = 0; i < daySchedules.length - 1; i++) {
        const current = daySchedules[i]
        const next = daySchedules[i + 1]

        // Verificar sobreposição: se o fim do atual é maior que o início do próximo
        if (timeToMinutes(current.schedule.end_time) > timeToMinutes(next.schedule.start_time)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Conflito de horário',
            path: [next.index, 'start_time']
          })
        }
      }
    })
  })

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
  created_at: z.string().optional().nullable(),
  updated_at: z.string().optional().nullable(),
  // Membership data para o business atual (via relacionamento memberships)
  membership: MembershipSchema,
  work_schedules: z.array(WorkScheduleSchema).optional().nullable(),
})

const UserOptionalFields = z.object({
  phone: z.string().nullable().optional(),
  full_name: z.string({ required_error: 'Nome completo obrigatório', invalid_type_error: 'Nome completo obrigatório' }).min(1, 'Nome completo obrigatório'),
  cpf: z.string().nullable().optional(),
  birth_date: z.string().nullable().optional(),
  avatar_url: z.string().nullable().optional(),
  is_active: z.boolean().optional(),
  status: z.string().optional().nullable(),
  role_id: z.union([z.string(), z.number()])
    .nullable()
    .optional()
    .refine((val) => val !== undefined && val !== null && val !== '', {
      message: 'Perfil obrigatório'
    }),
  work_schedules: WorkSchedulesListSchema
})

// Schema para validação frontend (antes de remover password_confirmation)
export const CreateUserInputFrontend = z.object({
  business_id: z.number(),
  // name é derivado do full_name, então validamos full_name acima e deixamos name opcional ou validado implicitamente
  name: z.string().optional(),
  email: z.string().email(),
  ...passwordRules
}).merge(UserOptionalFields).superRefine(passwordMatchRefinement)

// Schema para validação backend (após remover password_confirmation)
export const CreateUserInput = z.object({
  business_id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  password_confirmation: z.string().min(8).optional()
}).merge(UserOptionalFields)

// Schema para validação frontend (antes de remover password_confirmation)
export const UpdateUserInputFrontend = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(8).optional().nullable().or(z.literal('')),
  password_confirmation: z.string().min(8).optional().nullable().or(z.literal(''))
}).merge(UserOptionalFields.partial()).superRefine((data, ctx) => {
  if (data.password || data.password_confirmation) {
    passwordMatchRefinement(data, ctx)
  }
})

// Schema para validação backend (após remover password_confirmation)
export const UpdateUserInput = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(8).optional()
}).merge(UserOptionalFields.partial())
