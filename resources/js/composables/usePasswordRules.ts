import { z } from 'zod'

export const passwordRules = {
  password: z.string().min(8),
  password_confirmation: z.string().min(8)
}

export const passwordMatchRefinement = (data: { password?: string | null; password_confirmation?: string | null }, ctx: z.RefinementCtx) => {
  if ((!!data.password || !!data.password_confirmation) && data.password !== data.password_confirmation) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'validation.passwordsMismatch',
      path: ['password_confirmation'],
    })
  }
}
