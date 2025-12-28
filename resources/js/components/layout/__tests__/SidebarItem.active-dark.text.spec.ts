import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import SidebarItem from '../SidebarItem.vue'

describe('SidebarItem active text/icon color in dark', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: { pathname: '/dashboard/geral', origin: 'http://localhost' },
      writable: true
    })
    document.documentElement.classList.add('dark')
  })

  it('item simples ativo usa dark:text-white', () => {
    const w = mount(SidebarItem, {
      props: { item: { key: 'simple', label: 'Geral', icon: 'Home', href: '/dashboard/geral' }, collapsed: false, animating: false },
      global: { stubs: { Link: { template: '<a :href="href" :class="class"><slot /></a>', props: ['href', 'class'] } } }
    })
    const a = w.find('a')
    expect((a.attributes('class')||'')).toContain('dark:text-white')
  })
})
