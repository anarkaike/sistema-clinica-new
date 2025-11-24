import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '../auth'

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('localStorage', {
      _data: {},
      getItem(k) { return this._data[k] || null },
      setItem(k, v) { this._data[k] = String(v) },
      removeItem(k) { delete this._data[k] }
    })
  })

  it('sets and clears session', () => {
    const store = useAuthStore()
    store.setSession({ token: 't', user: { id: 1 }, expiresAt: '2026-01-01' })
    expect(store.isAuthenticated).toBe(true)
    store.clearSession()
    expect(store.isAuthenticated).toBe(false)
  })

  it('loads from storage', () => {
    const store = useAuthStore()
    store.setSession({ token: 't', user: { id: 1 }, expiresAt: '2026-01-01' })
    const store2 = useAuthStore()
    store2.loadFromStorage()
    expect(store2.token).toBe('t')
    expect(store2.user.id).toBe(1)
  })
})