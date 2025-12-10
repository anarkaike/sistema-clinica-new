import { defineStore } from 'pinia'
import { theme as antdThemeLib } from 'ant-design-vue'

const STORAGE_KEY = 'ui:appearance'

type AppearanceMode = 'system' | 'light' | 'dark'

function getSystemPreference(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyDomTheme(mode: 'light' | 'dark'){
  if (typeof document === 'undefined') return
  const isDark = mode === 'dark'
  const el = document.documentElement
  if (isDark) el.classList.add('dark'); else el.classList.remove('dark')
  el.setAttribute('data-theme', isDark ? 'dark' : 'light')
  const body = document.body
  if (body) { if (isDark) body.classList.add('dark'); else body.classList.remove('dark') }
}

function applyApexTheme(mode: 'light' | 'dark'){
  if (typeof window === 'undefined' || !(window as any).Apex) return
  const isDark = mode === 'dark'
  const fore = isDark ? '#e5e7eb' : '#0f172a'
  ;(window as any).Apex = {
    theme: { monochrome: { enabled: false }, mode: isDark ? 'dark' : 'light' },
    chart: { foreColor: fore, background: 'transparent' },
    grid: { borderColor: isDark ? '#334155' : '#e5e7eb' },
    tooltip: { theme: isDark ? 'dark' : 'light' },
    fill: { type: 'solid', opacity: isDark ? 0.22 : 0.18 },
    stroke: { width: 2 }
  }
}

export const useThemeStore = defineStore('theme', {
  state: () => ({ appearance: 'system' as AppearanceMode, current: 'light' as 'light' | 'dark' }),
  getters: {
    isDark: (s): boolean => s.current === 'dark',
    antdTheme: (s) => {
      try {
        const algo = s.current === 'dark' ? antdThemeLib.darkAlgorithm : antdThemeLib.defaultAlgorithm
        return { algorithm: algo }
      } catch (_e) {
        return {}
      }
    }
  },
  actions: {
    init(){
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        this.appearance = (raw as AppearanceMode) || 'system'
      } catch(_e) {}
      this.current = this.appearance === 'system' ? getSystemPreference() : this.appearance
      applyDomTheme(this.current)
      applyApexTheme(this.current)
      if (typeof window !== 'undefined' && window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)')
        const handler = () => {
          if (this.appearance === 'system') {
            this.current = mq.matches ? 'dark' : 'light'
            applyDomTheme(this.current)
            applyApexTheme(this.current)
          }
        }
        ;(mq.addEventListener ? mq.addEventListener('change', handler) : mq.addListener(handler))
      }
    },
    setAppearance(mode: AppearanceMode){
      this.appearance = mode
      try { localStorage.setItem(STORAGE_KEY, mode) } catch(_e) {}
      this.current = this.appearance === 'system' ? getSystemPreference() : this.appearance
      applyDomTheme(this.current)
      applyApexTheme(this.current)
    },
    toggle(){
      const next = this.current === 'dark' ? 'light' : 'dark'
      this.setAppearance(next)
    }
  }
})
