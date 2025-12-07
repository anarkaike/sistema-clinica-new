import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import SidebarItem from '../SidebarItem.vue'

describe('SidebarItem bloqueio de fechar quando há subitem ativo', () => {
  it('não fecha grupo quando hasActiveChild é true', async () => {
    Object.defineProperty(window, 'location', { value: { pathname: '/dashboard/geral', origin: 'http://localhost' }, writable: true })
    const wrapper = mount(SidebarItem, {
      props: {
        item: {
          key: 'parent', label: 'Dashboard', icon: 'LayoutDashboard', children: [
            { key: 'child1', label: 'Geral', href: '/dashboard/geral', icon: 'Home' },
            { key: 'child2', label: 'Outra', href: '/dashboard/other', icon: 'Circle' }
          ]
        },
        collapsed: false,
        animating: false
      }
    })

    const btn = wrapper.find('button')
    expect(btn.attributes('disabled')).toBeDefined()
    // tenta fechar
    await btn.trigger('click')
    // deve continuar aberto
    const collapsedArea = wrapper.find('[data-group="menu-group"]')
    expect(collapsedArea.exists()).toBe(true)
  })
})

