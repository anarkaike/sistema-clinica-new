import { postJSON, getJSON } from '@services/http'

export async function login(p: { email: string; password: string }) {
  const res = await postJSON('/v1/auth/token', { email: p.email, password: p.password })
  return (res as any)?.data ?? res
}

export async function registerBusiness(payload: any) {
  const res = await postJSON('/v1/auth/register-business', payload)
  return (res as any)?.data ?? res
}

export async function registerUser(payload: any) {
  const res = await postJSON('/v1/auth/register-user', payload)
  return (res as any)?.data ?? res
}

export async function requestPasswordReset(p: { email: string }): Promise<boolean> {
  const res = await postJSON('/v1/auth/forgot-password', { email: p.email })
  return !!((res as any)?.success)
}

export async function verifyPasswordReset(p: { email: string; token: string }) {
  return await getJSON('/v1/auth/forgot-password/verify', { params: { email: p.email, token: p.token } })
}

export async function resetPassword(p: { email: string; token: string; password: string; password_confirmation: string }) {
  const res = await postJSON('/v1/auth/forgot-password/reset', p)
  return res
}

export async function cancelPasswordReset(p: { email: string; token: string }): Promise<boolean> {
  const res = await postJSON('/v1/auth/forgot-password/cancel', p)
  return !!((res as any)?.success)
}

export async function refreshToken(rt: string) {
  const res = await postJSON('/v1/auth/refresh-token', { refreshToken: rt })
  return res
}

export async function acceptInvitation(token: string, p: { name: string; password: string; password_confirmation: string }) {
  const res = await postJSON(`/v1/invitations/${encodeURIComponent(token)}/accept`, p)
  return (res as any)?.data ?? res
}

export async function getSessionContext(businessId?: number) {
  const headers = businessId && businessId > 0 ? { 'X-Business-Id': String(businessId) } : undefined
  const res = await getJSON('/v1/auth/session', { headers })
  return (res as any)?.data ?? res
}
