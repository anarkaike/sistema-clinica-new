import { defineStore } from 'pinia'

const STORAGE_KEY = 'auth:session'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
    expiresAt: null
  }),
  getters: {
    isAuthenticated: (state) => !!state.token
  },
  actions: {
    setSession({ token, user, expiresAt }) {
      this.token = token || null
      this.user = user || null
      this.expiresAt = expiresAt || null
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ token: this.token, user: this.user, expiresAt: this.expiresAt })
      )
    },
    loadFromStorage() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return
        const data = JSON.parse(raw)
        this.token = data?.token || null
        this.user = data?.user || null
        this.expiresAt = data?.expiresAt || null
      } catch (e) {
      }
    },
    clearSession() {
      this.token = null
      this.user = null
      this.expiresAt = null
      localStorage.removeItem(STORAGE_KEY)
    }
  }
})