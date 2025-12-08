import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useThemeStore } from '../theme'

function setupDom(){
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({ matches: false, addEventListener: vi.fn(), addListener: vi.fn() }))
  })
  window.Apex = undefined
}

describe('theme store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    setupDom()
    document.documentElement.className = ''
    document.documentElement.removeAttribute('data-theme')
  })

  it('init with stored dark applies dark class', () => {
    localStorage.setItem('ui:appearance', 'dark')
    const store = useThemeStore()
    store.init()
    expect(store.current).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('setAppearance light updates dom and storage', () => {
    const store = useThemeStore()
    store.setAppearance('light')
    expect(store.current).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('ui:appearance')).toBe('light')
  })

  it('system follows matchMedia', () => {
    const listeners = { change: null }
    window.matchMedia = vi.fn().mockImplementation(() => ({ matches: true, addEventListener: (ev, fn) => { listeners[ev] = fn } }))
    const store = useThemeStore()
    store.setAppearance('system')
    expect(store.current).toBe('dark')
    window.matchMedia('(prefers-color-scheme: dark)')
    listeners.change && listeners.change()
    expect(store.current).toBe('dark')
  })

  it('toggle switches between dark and light', () => {
    const store = useThemeStore()
    store.setAppearance('light')
    store.toggle()
    expect(store.current).toBe('dark')
    store.toggle()
    expect(store.current).toBe('light')
  })
})

