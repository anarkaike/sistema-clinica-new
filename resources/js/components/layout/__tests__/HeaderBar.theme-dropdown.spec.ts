import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import HeaderBar from '../../layout/HeaderBar.vue'
import { createPinia, setActivePinia } from 'pinia'
import { useThemeStore } from '../../../stores/theme'

describe('HeaderBar tema dropdown', () => {
  it('renderiza botão de tema', () => {
    setActivePinia(createPinia())
    const store = useThemeStore()
    store.setAppearance('light')
    const wrapper = mount(HeaderBar, { props: { user: { name: 'Teste' }, collapsed: false } })
    const btn = wrapper.find('button[aria-label="Tema"]')
    expect(btn.exists()).toBe(true)
  })

  it('integra com store de tema (light/dark)', async () => {
    setActivePinia(createPinia())
    const store = useThemeStore()
    store.setAppearance('dark')
    const wrapper = mount(HeaderBar, { props: { user: { name: 'Teste' }, collapsed: false } })
    expect(store.current).toBe('dark')
    store.setAppearance('light')
    await Promise.resolve()
    expect(store.current).toBe('light')
  })

  it('mantém coerência visual do botão independente da seleção', async () => {
    setActivePinia(createPinia())
    const store = useThemeStore()
    const wrapper = mount(HeaderBar, { props: { user: { name: 'Teste' }, collapsed: false } })
    const btn = wrapper.find('button[aria-label="Tema"]')
    expect(btn.exists()).toBe(true)
    store.setAppearance('dark')
    await Promise.resolve()
    expect(btn.exists()).toBe(true)
  })
})
