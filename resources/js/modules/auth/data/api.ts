import { postJSON } from '../../../services/http'
import { router, usePage } from '@inertiajs/vue3'
import type { AuthSession } from '../../../stores/auth'
import type { infer as Infer } from 'zod'
import { RegisterBusinessInput } from '../domain/validation'

export async function refreshToken(refreshToken: string) {
  const data = await postJSON('/auth/refresh', { refreshToken })
  return {
    token:          data?.token || null,
    refreshToken:   data?.refreshToken || null,
    expiresAt:      data?.expiresAt || null
  }
}

export async function login(payload: { username: string; password: string }): Promise<Partial<AuthSession> | null> {
  return await new Promise((resolve) => {
    router.post('/login', payload, {
      onSuccess: () => {
        const page = usePage()
        resolve((page.props as any)?.auth || null)
      },
      onError: () => resolve(null)
    })
  })
}

export async function registerBusiness(payload: Infer<typeof RegisterBusinessInput>): Promise<Partial<AuthSession> | null> {
  return await new Promise((resolve) => {
    router.post('/register/business', payload as any, {
      onSuccess: () => {
        const page = usePage()
        resolve((page.props as any)?.auth || null)
      },
      onError: () => resolve(null)
    })
  })
}

export async function requestPasswordReset(payload: { email: string }): Promise<boolean> {
  return await new Promise((resolve) => {
    router.post('/forgot-password', payload, {
      onSuccess: () => resolve(true),
      onError: () => resolve(false)
    })
  })
}
