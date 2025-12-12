import { postJSON } from '../../../services/http'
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
  try {
    const res = await postJSON('/v1/auth/token', { email: payload.username, password: payload.password }, { headers: { 'X-Skip-Auth-Redirect': '1' } })
    const data = (res?.data ?? res) as any
    if (!data || !data.token) return null
    const expiresAt = (data.expiresAt as number) ?? null
    return { token: data.token || null, user: data.user || null, expiresAt }
  } catch {
    return null
  }
}

export async function registerBusiness(payload: Infer<typeof RegisterBusinessInput>): Promise<Partial<AuthSession> | { errors?: Record<string, string[]>; message?: string } | null> {
  try {
    const res = await postJSON('/v1/auth/register-business', payload as any)
    const data = (res?.data ?? res) as any
    if (!data || !data.token) return null
    const expiresAt = (data.expiresAt as number) ?? null
    return { token: data.token || null, user: data.user || null, expiresAt }
  } catch (e: any) {
    const status = e?.response?.status
    const body = e?.response?.data
    if (status === 422 && body) {
      return { errors: body.errors || {}, message: body.message || '' }
    }
    return null
  }
}

export async function requestPasswordReset(payload: { email: string }): Promise<boolean> {
  try {
    const res = await postJSON('/v1/auth/forgot-password', payload)
    const ok = !!((res?.success ?? (res?.data != null)) as any)
    return ok
  } catch {
    return false
  }
}
