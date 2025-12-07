import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import SidebarItem from '../SidebarItem.vue'

describe('SidebarItem persistência de submenu aberto', () => {
  it('salva open=true no localStorage e restaura em novo mount', async () => {
    const item = {
      key: 'parent', label: 'Dashboard', icon: 'LayoutDashboard', children: [
        { key: 'child1', label: 'Geral', href: '/dashboard/geral', icon: 'Home' },
        { key: 'child2', label: 'Outra', href: '/dashboard/other', icon: 'Circle' }
      ]
    }
    const STORE_KEY = `ui:submenu:${item.key}`
    localStorage.removeItem(STORE_KEY)

    const w1 = mount(SidebarItem, { props: { item, collapsed: false, animating: false } })
    const btn = w1.find('button')
    await btn.trigger('click')
    expect(localStorage.getItem(STORE_KEY)).toBe('true')

    const w2 = mount(SidebarItem, { props: { item, collapsed: false, animating: false } })
    const area = w2.find('div.ml-2.mt-1.space-y-1')
    expect(area.exists()).toBe(true)
  })
})

