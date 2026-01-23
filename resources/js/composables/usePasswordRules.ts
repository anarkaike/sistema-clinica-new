import { z } from 'zod'

export const passwordRules = {
  password: z.string({ required_error: 'Senha é obrigatória' }).min(8, 'Senha deve ter no mínimo 8 caracteres'),
  password_confirmation: z.string({ required_error: 'Confirmação de senha é obrigatória' }).min(8, 'Confirmação de senha deve ter no mínimo 8 caracteres')
}

export const passwordMatchRefinement = (data: { password?: string | null; password_confirmation?: string | null }, ctx: z.RefinementCtx) => {
  if ((!!data.password || !!data.password_confirmation) && data.password !== data.password_confirmation) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'As senhas não coincidem',
      path: ['password_confirmation'],
    })
  }
}
