import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Sidebar from '../Sidebar.vue'

describe('Sidebar footer', () => {
  it('renderiza botão de sair com ícone vermelho e emite logout', async () => {
    const wrapper = mount(Sidebar, { props: { items: [], collapsed: false } })
    const button = wrapper.find('div.h-12 button[aria-label="Sair"]')
    expect(button.exists()).toBe(true)
    const icon = button.find('svg')
    expect(icon.classes()).toContain('text-rose-600')
    await button.trigger('click')
    expect(wrapper.emitted().logout).toBeTruthy()
  })
})

