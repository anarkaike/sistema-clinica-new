import { defineStore } from 'pinia'
import type { Business, BusinessUnit } from '../modules/auth/domain/model'

const STORAGE_KEY = 'auth:session'

export interface SessionUser {
  id: number
  name?: string
  email?: string
  business_id?: number | string
  [key: string]: any
}

export interface AuthSession {
  token: string | null
  refreshToken?: string | null
  user: SessionUser | null
  business?: Business | null
  businessUnit?: BusinessUnit | null
  expiresAt: number | null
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
    _expiryTimer: null as any
  }),
  getters: {
    isAuthenticated: (state): boolean => !!state.token
  },
  actions: {
    setSession(payload: Partial<AuthSession>) {
      this.token = payload.token ?? null
      this.refreshToken = payload.refreshToken ?? null
      this.user = (payload.user as SessionUser) ?? null
      this.business = (payload.business as Business) ?? (this.user?.business_id != null ? ({ business_id: Number(this.user.business_id) } as Business) : null)
      this.businessUnit = (payload.businessUnit as BusinessUnit) ?? (this.user?.business_unit_id != null ? ({ business_unit_id: Number(this.user.business_unit_id), business_id: this.user.business_id != null ? Number(this.user.business_id) : undefined } as BusinessUnit) : null)
      this.expiresAt = (payload.expiresAt as number) ?? null
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ token: this.token, refreshToken: this.refreshToken, user: this.user, business: this.business, businessUnit: this.businessUnit, expiresAt: this.expiresAt })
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
      try { localStorage.removeItem(STORAGE_KEY) } catch {}
      if (this._expiryTimer) { clearTimeout(this._expiryTimer); this._expiryTimer = null }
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
