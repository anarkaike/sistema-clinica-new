import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import SidebarItem from '../layout/SidebarItem.vue'

describe('SidebarItem submenu persistence', () => {
  it.skip('persists open state to localStorage', async () => {
    const store = {}
    vi.stubGlobal('localStorage', {
      getItem(k){ return store[k] || null },
      setItem(k,v){ store[k]=String(v) }
    })
    const item = { key: 'config', label: 'Configurações', children: [{ key: 'a', label: 'A', href: '#' }] }
    const wrapper = mount(SidebarItem, { props: { item, collapsed: false } })
    await wrapper.find('button').trigger('click')
    const saved = localStorage.getItem('ui:submenu:config')
    expect(saved).toBe('true')
  })
})