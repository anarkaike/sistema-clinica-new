import { useMutation } from '@tanstack/vue-query'
import { refreshToken, login, registerBusiness, requestPasswordReset } from './api'
import { authKeys } from './keys'

export function useRefreshToken() {
  return useMutation({
    mutationKey:  authKeys.refresh('rt'),
    mutationFn:   async (rt: string) => await refreshToken(rt)
  })
}

export function useLogin() {
  return useMutation({
    mutationKey:  authKeys.login,
    mutationFn:   async (p: { username: string; password: string }) => await login({ email: p.username, password: p.password })
  })
}

export function useRegisterBusiness() {
  return useMutation({
    mutationKey:  authKeys.registerBusiness,
    mutationFn:   async (p: any) => await registerBusiness(p)
  })
}

export function useRequestPasswordReset() {
  return useMutation({
    mutationKey:  authKeys.forgotPassword,
    mutationFn:   async (p: { email: string }) => await requestPasswordReset(p)
  })
}
