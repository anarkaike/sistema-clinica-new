import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import Sidebar from '../layout/Sidebar.vue'

const items = [
  { key: 'agenda', label: 'Agenda', icon: 'Calendar', href: '/agenda' },
  { key: 'config', label: 'Configurações', icon: 'Settings', children: [
    { key: 'config-geral', label: 'Geral', href: '/configuracoes' }
  ] }
]

describe('Sidebar animação', () => {
  it('aplica transição de largura', () => {
    const wrapper = mount(Sidebar, { props: { items, collapsed: false } })
    const aside = wrapper.find('aside')
    const hasTransition = aside.classes().some(c => c.startsWith('transition'))
    expect(hasTransition).toBe(true)
    expect(aside.classes()).toContain('duration-300')
  })

  it('oculta labels durante desretrair e mostra após animação', async () => {
    vi.useFakeTimers()
    const wrapper = mount(Sidebar, { props: { items, collapsed: true } })
    // Desretrair
    await wrapper.setProps({ collapsed: false })
    const firstItem = wrapper.findAll('a')[0]
    expect(firstItem.find('span').exists()).toBe(false)
    // fim da animação
    vi.runAllTimers()
    await wrapper.vm.$nextTick()
    expect(firstItem.find('span').exists()).toBe(true)
    vi.useRealTimers()
  })

  it('ícones possuem shrink-0 para posição fixa', () => {
    const wrapper = mount(Sidebar, { props: { items, collapsed: false } })
    const icon = wrapper.findAll('a')[0].find('svg')
    expect(icon.classes()).toContain('shrink-0')
  })
})
