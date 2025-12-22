import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { pinia } from '../stores'
import { useAuthStore } from '../stores/auth'
// lazy import to avoid pulling axios/http in test environments unnecessarily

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
    const mod = await import('../modules/auth/data/api')
    const data = await mod.refreshToken(refreshToken)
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
    
    // Tentar carregar do storage se não tiver token
    // IMPORTANTE: Sempre tentar carregar, pois a store pode não estar inicializada ainda
    if (!auth.token) {
      try {
        auth.loadFromStorage()
        // Se ainda não tem token após carregar, verificar localStorage diretamente
        if (!auth.token && typeof localStorage !== 'undefined') {
          const stored = localStorage.getItem('auth:session')
          if (stored) {
            try {
              const data = JSON.parse(stored)
              if (data?.token) {
                // Forçar atualização da store com o token do localStorage
                auth.setSession({ token: data.token })
              }
            } catch (err) {
              console.warn('Erro ao parsear auth do localStorage:', err)
            }
          }
        }
      } catch (err) {
        console.warn('Erro ao carregar auth do storage:', err)
      }
    }
    
    // Validação de tenant membership antes de fazer requests
    if (auth.isAuthenticated && auth.user) {
      const businessId = auth.business?.business_id || auth.user.business_id
      
      // Se usuário autenticado mas sem membership válida, redirecionar
      if (businessId && !auth.membership) {
        const url = (config.url || '').toString()
        const isAuthEndpoint = /\/auth\//.test(url) || /\/login/.test(url) || /\/register/.test(url)
        const isSelectTenant = url.includes('/select-tenant')
        
        if (!isAuthEndpoint && !isSelectTenant && navigate) {
          console.warn('[Tenant] No valid membership, redirecting to tenant selection')
          navigate('/select-tenant')
          return Promise.reject(new Error('No valid tenant membership'))
        }
      }
      
      // Valida se o business_id da request corresponde ao membership
      const requestedBusinessId = config.headers?.['X-Business-Id'] as string | undefined
      if (requestedBusinessId && auth.membership) {
        const membershipBusinessId = String(auth.membership.business_id)
        if (requestedBusinessId !== membershipBusinessId) {
          console.warn('[Tenant] Mismatch between request tenant and membership', {
            requested: requestedBusinessId,
            membership: membershipBusinessId
          })
        }
      }
    }
    
    const token = auth.token
    // Remover console.log em produção - apenas debug
    if (process.env.NODE_ENV === 'development') {
      console.log('axiosAuth:token', token ? 'present' : 'null', 'isAuthenticated:', auth.isAuthenticated)
    }
    
    if (token) {
      config.headers = (config.headers || ({} as any)) as any
      ;(config.headers as any).Authorization = `Bearer ${token}`
    } else if ((config?.headers as any)?.Authorization) {
      delete (config.headers as any).Authorization
      // Se não tem token mas está tentando acessar endpoint protegido, pode ser problema de auth
      const url = (config.url || '').toString()
      if (!url.includes('/login') && !url.includes('/register') && !url.includes('/auth/')) {
        console.warn('axiosAuth: Tentando acessar endpoint protegido sem token:', url)
      }
    }
    const bid = (auth.user?.business_id != null ? Number(auth.user.business_id) : (auth.business?.business_id != null ? Number(auth.business.business_id) : 0))
    if (bid > 0) {
      config.headers = (config.headers || ({} as any)) as any
      ;(config.headers as any)['X-Business-Id'] = String(bid)
    }
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const status = (error?.response?.status as number) || 0
      const original = error.config
      if (status === 401) {
        const skip = ((original as any)?.headers && ((original as any).headers['X-Skip-Auth-Redirect'])) || (original as any)?.skipAuthRedirect
        const url = (original as any)?.url || ''
        const isAuthTokenReq = typeof url === 'string' && (/\/auth\/token/.test(url) || /\/v1\/auth\/token/.test(url))
        const isOnLoginPage = typeof window !== 'undefined' && (window.location?.pathname === '/login')
        if (skip || isAuthTokenReq || isOnLoginPage) return Promise.reject(error)
        if (original) {
          const newToken = await tryRefreshToken()
          if (newToken) {
            original.headers = (original.headers || ({} as any)) as any
            ;(original.headers as any).Authorization = `Bearer ${newToken}`
            return client.request(original)
          }
        }
        try { useAuthStore(pinia).clearSession() } catch {}
        if (navigate) navigate('/login')
        else if (typeof window !== 'undefined') window.location.href = '/login'
      }
      return Promise.reject(error)
    }
  )
}
