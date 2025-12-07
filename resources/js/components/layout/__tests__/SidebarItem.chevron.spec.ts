import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import SidebarItem from '../SidebarItem.vue'

describe('SidebarItem chevron visibility', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: { pathname: '/dashboard/geral', origin: 'http://localhost' },
      writable: true
    })
  })

  it('oculta chevron quando há subitem ativo', async () => {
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
    expect(btn.findAll('svg').length).toBe(1)
  })

  it('mostra chevron quando não há subitem ativo', async () => {
    Object.defineProperty(window, 'location', {
      value: { pathname: '/no-match', origin: 'http://localhost' },
      writable: true
    })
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
    expect(btn.findAll('svg').length).toBe(2)
  })
})
