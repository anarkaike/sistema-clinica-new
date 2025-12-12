import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { pinia } from '../stores'
import { useAuthStore } from '../stores/auth'
import { postJSON } from '../services/http'

type NavigateFn = (url: string) => void

let refreshing = false
let pendingQueue: Array<(token: string | null) => void> = []

async function tryRefreshToken(): Promise<string | null> {
  if (refreshing) return new Promise((resolve) => pendingQueue.push(resolve))
  refreshing = true
  try {
    const auth = useAuthStore(pinia)
    const refreshToken = auth.refreshToken
    if (!refreshToken) return null
    const data = await postJSON('/auth/refresh', { refreshToken })
    const token = data?.token || null
    const expiresAt = data?.expiresAt || null
    const newRefresh = data?.refreshToken || refreshToken
    auth.setSession({ token, refreshToken: newRefresh, expiresAt })
    pendingQueue.forEach((cb) => cb(token))
    pendingQueue = []
    return token
  } catch {
    return null
  } finally {
    refreshing = false
  }
}

export function configureAxiosAuth(client: AxiosInstance, navigate?: NavigateFn) {
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const auth = useAuthStore(pinia)
    const token = auth.token
    if (token) {
      config.headers = (config.headers || ({} as any)) as any
      ;(config.headers as any).Authorization = `Bearer ${token}`
    } else if ((config?.headers as any)?.Authorization) {
      delete (config.headers as any).Authorization
    }
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const status = (error?.response?.status as number) || 0
      const original = error.config
      if (status === 401 && original) {
        const skip = ((original as any)?.headers && ((original as any).headers['X-Skip-Auth-Redirect'])) || (original as any)?.skipAuthRedirect
        const url = (original as any)?.url || ''
        const isAuthTokenReq = typeof url === 'string' && (/\/auth\/token/.test(url) || /\/v1\/auth\/token/.test(url))
        const isOnLoginPage = typeof window !== 'undefined' && (window.location?.pathname === '/login')
        if (skip || isAuthTokenReq || isOnLoginPage) return Promise.reject(error)
        const newToken = await tryRefreshToken()
        if (newToken) {
          original.headers = (original.headers || ({} as any)) as any
          ;(original.headers as any).Authorization = `Bearer ${newToken}`
          return client.request(original)
        }
        try { useAuthStore(pinia).clearSession() } catch {}
        if (navigate) navigate('/login')
        else if (typeof window !== 'undefined') (window.location as any) = '/login'
      }
      return Promise.reject(error)
    }
  )
}
