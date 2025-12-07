import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach } from 'vitest'
import { nextTick } from 'vue'
import SidebarItem from '../SidebarItem.vue'

describe('SidebarItem', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: { pathname: '/dashboard/geral', origin: 'http://localhost' },
      writable: true
    })
  })

  it('aplica azul no item simples ativo', () => {
    const wrapper = mount(SidebarItem, {
      props: {
        item: { key: 'simple', label: 'Geral', icon: 'Home', href: '/dashboard/geral' },
        collapsed: false,
        animating: false
      }
    })
    const a = wrapper.find('a')
    expect(a.classes().join(' ')).toContain('from-blue-600')
    expect(a.classes().join(' ')).toContain('to-blue-500')
    expect(a.classes().join(' ')).toContain('text-white')
  })

  it('aplica estilo de ativo em subitem e sombra/gradiente no container aberto', async () => {
    const wrapper = mount(SidebarItem, {
      props: {
        item: {
          key: 'parent',
          label: 'Dashboard',
          icon: 'LayoutDashboard',
          children: [
            { key: 'child1', label: 'Geral', href: '/dashboard/geral', icon: 'Home' },
            { key: 'child2', label: 'Outra', href: '/dashboard/other', icon: 'Circle' }
          ]
        },
        collapsed: false,
        animating: false
      }
    })

    await wrapper.find('button').trigger('click')
    await nextTick()
    const group = wrapper.find('[data-group="menu-group"]')
    expect(group.exists()).toBe(true)
    const classes = group.classes().join(' ')
    expect(classes).toContain('relative')
    const hasBorderLeft = classes.includes('border-l') || classes.includes('border-l-2')
    expect(hasBorderLeft).toBe(true)
    expect(classes).toContain('border-slate-200')
    const gradSpans = group.findAll('span[aria-hidden]')
    expect(gradSpans.length).toBeGreaterThanOrEqual(1)
    expect(classes).toContain('rounded-lg')
    expect(classes).toContain('overflow-hidden')

    const subitems = wrapper.findAll('a')
    // second anchor is the first child link when open
    const activeChild = subitems.find(a => a.text() === 'Geral')!
    expect(activeChild.classes().join(' ')).toContain('from-blue-600')
    expect(activeChild.classes().join(' ')).toContain('to-blue-500')
    expect(activeChild.classes().join(' ')).toContain('text-white')
    // ícone e gradiente no subitem ativo
    expect(activeChild.find('svg').exists()).toBe(true)
    // gradient span inside active child
    expect(activeChild.find('span[aria-hidden]').exists()).toBe(true)
  })

  it('mostra ícones dos submenus quando colapsado e aberto', async () => {
    const wrapper = mount(SidebarItem, {
      props: {
        item: {
          key: 'parent',
          label: 'Dashboard',
          icon: 'LayoutDashboard',
          children: [
            { key: 'child1', label: 'Geral', href: '/dashboard/geral', icon: 'Home' },
            { key: 'child2', label: 'Outra', href: '/dashboard/other', icon: 'Circle' }
          ]
        },
        collapsed: true,
        animating: false
      }
    })

    await wrapper.find('button').trigger('click')
    const collapsedIcons = wrapper.findAll('a[title]')
    const group = wrapper.find('[data-group="menu-group"]')
    const spans = group.findAll('span[aria-hidden]')
    expect(spans.length).toBeGreaterThanOrEqual(1)
    expect(collapsedIcons.length).toBeGreaterThanOrEqual(2)
    // Ícone do ativo deve existir
    const activeLink = collapsedIcons.find(a => a.attributes('title') === 'Geral')!
    expect(activeLink.exists()).toBe(true)
    expect(activeLink.find('svg').exists()).toBe(true)
  })

  it('não duplica ícones dos submenus quando colapsado', async () => {
    const wrapper = mount(SidebarItem, {
      props: {
        item: {
          key: 'parent',
          label: 'Dashboard',
          icon: 'LayoutDashboard',
          children: [
            { key: 'child1', label: 'Geral', href: '/dashboard/geral', icon: 'Home' },
            { key: 'child2', label: 'Outra', href: '/dashboard/other', icon: 'Circle' }
          ]
        },
        collapsed: true,
        animating: false
      }
    })

    await wrapper.find('button').trigger('click')
    const collapsedIcons = wrapper.findAll('a[title]')
    expect(collapsedIcons.length).toBe(2)
  })
})
