import { defineStore } from 'pinia'
import type { Business, BusinessUnit } from '@modules/auth/domain/model'

const STORAGE_KEY = 'auth:session'

export interface SessionUser {
  id: number
  name?: string
  email?: string
  business_id?: number | string
  [key: string]: any
}

export interface Membership {
  membership_id: number
  business_id: number
  business_unit_id: number
  role?: string | null
  [key: string]: any
}

export interface AuthSession {
  token: string | null
  refreshToken?: string | null
  user: SessionUser | null
  business?: Business | null
  businessUnit?: BusinessUnit | null
  expiresAt: number | null
  membership?: Membership | null
}

function safeParse<T>(s: string | null): T | null {
  if (!s) return null
  try { return JSON.parse(s) as T } catch { return null }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    refreshToken: null as string | null,
    user: null as SessionUser | null,
    business: null as Business | null,
    businessUnit: null as BusinessUnit | null,
    expiresAt: null as number | null,
    membership: null as Membership | null,
    _expiryTimer: null as any
  }),
  getters: {
    isAuthenticated: (state): boolean => !!state.token,

    // ID do business
    businessId: (state): number => {
      if (state.business?.business_id) {
        return Number(state.business.business_id)
      }
      if (state.membership?.business_id) {
        return Number(state.membership.business_id)
      }
      if (state.user?.business_id) {
        return Number(state.user.business_id)
      }
      return 0
    },

    // ID da unidade de negócio
    businessUnitId: (state): number => {
      if (state.businessUnit?.business_unit_id) {
        return Number(state.businessUnit.business_unit_id)
      }
      if (state.membership?.business_unit_id) {
        return Number(state.membership.business_unit_id)
      }
      return 0
    },

    // ID do usuário logado
    userId: (state): number => {
      return state.user?.id ?? 0
    },

    // Nome do usuário logado
    userName: (state): string => {
      return state.user?.name ?? ''
    },

    // Email do usuário logado
    userEmail: (state): string => {
      return state.user?.email ?? ''
    },

    // Role (perfil) do usuário no business atual
    userRole: (state): string | null => {
      return state.membership?.role ?? null
    }
  },
  actions: {
    setSession(payload: Partial<AuthSession>) {
      const prevUser = this.user
      const prevBusiness = this.business
      const prevBusinessUnit = this.businessUnit
      const prevExpires = this.expiresAt
      const prevToken = this.token
      const prevRefresh = this.refreshToken
      const prevMembership = this.membership

      this.token = payload.token ?? prevToken ?? null
      this.refreshToken = payload.refreshToken ?? prevRefresh ?? null
      this.user = (payload.user as SessionUser) ?? prevUser ?? null
      this.business = (payload.business as Business) ?? prevBusiness ?? (this.user?.business_id != null ? ({ business_id: Number(this.user.business_id) } as Business) : prevBusiness ?? null)
      this.businessUnit = (payload.businessUnit as BusinessUnit) ?? prevBusinessUnit ?? (this.user?.business_unit_id != null ? ({ business_unit_id: Number(this.user.business_unit_id), business_id: this.user?.business_id != null ? Number(this.user.business_id) : undefined } as BusinessUnit) : prevBusinessUnit ?? null)
      this.expiresAt = (payload.expiresAt as number) ?? prevExpires ?? null
      this.membership = (payload.membership as Membership) ?? prevMembership ?? null
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ token: this.token, refreshToken: this.refreshToken, user: this.user, business: this.business, businessUnit: this.businessUnit, expiresAt: this.expiresAt, membership: this.membership })
        )
      } catch {}
      this._scheduleExpiry()
    },
    loadFromStorage() {
      const data = safeParse<AuthSession>(typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null)
      if (data) {
        this.token = data.token ?? null
        this.refreshToken = data.refreshToken ?? null
        this.user = (data.user as SessionUser) ?? null
        this.business = (data.business as Business) ?? null
        this.businessUnit = (data.businessUnit as BusinessUnit) ?? null
        this.expiresAt = (data.expiresAt as number) ?? null
        this.membership = (data.membership as Membership) ?? null
        this._scheduleExpiry()
      }
    },
    clearSession() {
      this.token = null
      this.refreshToken = null
      this.user = null
      this.business = null
      this.businessUnit = null
      this.expiresAt = null
      this.membership = null
      try { localStorage.removeItem(STORAGE_KEY) } catch {}
      if (this._expiryTimer) { clearTimeout(this._expiryTimer); this._expiryTimer = null }
    },
    async logout() {
      // Capturar o slug do business antes de limpar a sessão
      const businessSlug = this.business?.slug || null
      try {
        const token = typeof document !== 'undefined' ? (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement | null)?.content : ''
        await fetch('/logout', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': token || '', 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({}) })
      } catch {}
      this.clearSession()
      // Redirecionar para login com slug se disponível, caso contrário login neutro
      try {
        if (typeof window !== 'undefined') {
          if (businessSlug) {
            window.location.href = `/${businessSlug}/login`
          } else {
            window.location.href = '/login'
          }
        }
      } catch {}
    },
    _scheduleExpiry() {
      if (this._expiryTimer) { clearTimeout(this._expiryTimer); this._expiryTimer = null }
      const exp = this.expiresAt ?? 0
      if (!exp) return
      const now = Date.now()
      const msUntilRefresh = Math.max(0, exp - now - 60_000) // 1 min antes de expirar
      this._expiryTimer = setTimeout(() => { this._emitTokenExpiring() }, msUntilRefresh)
    },
    _emitTokenExpiring() {
      // Eventual hook para interceptores acionarem refresh
      // Não dispara refresh aqui para evitar múltiplas corridas; o axiosAuth cuida.
      // Mantemos API para extensões futuras.
    }
  }
})
