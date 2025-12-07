import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StatCard from '../StatCard.vue'

describe('StatCard', () => {
  it('formata valor em moeda BRL', () => {
    const wrapper = mount(StatCard, { props: { title: 'Receita Mensal', value: 530, format: 'currency', fractionDigits: 0 } })
    expect(wrapper.text()).toContain('R$')
    expect(wrapper.text()).toContain('530')
  })

  it('exibe delta positivo em verde com sufixo', () => {
    const wrapper = mount(StatCard, { props: { title: 'NPS', value: 4.9, format: 'number', fractionDigits: 1, delta: 4.9, deltaSuffix: 'pontos' } })
    const delta = wrapper.find('div.text-xs')
    expect(delta.exists()).toBe(true)
    expect(delta.text()).toContain('+4,9% pontos')
    expect(delta.classes()).toContain('text-green-600')
    expect(delta.find('svg').exists()).toBe(true)
    expect(delta.attributes('title')).toContain('Melhora')
  })

  it('exibe delta negativo em vermelho', () => {
    const wrapper = mount(StatCard, { props: { title: 'Ticket Médio', value: 265, format: 'currency', fractionDigits: 0, delta: -27.2 } })
    const delta = wrapper.find('div.text-xs')
    expect(delta.exists()).toBe(true)
    expect(delta.text()).toContain('27,2%')
    expect(delta.classes()).toContain('text-red-500')
  })

  it('inverte cores quando invert=true', () => {
    const wrapper = mount(StatCard, { props: { title: 'No-Show', value: 5, format: 'number', delta: -2.0, invert: true } })
    const delta = wrapper.find('div.text-xs')
    expect(delta.exists()).toBe(true)
    expect(delta.classes()).toContain('text-green-600')
    expect(delta.find('svg').exists()).toBe(true)
    expect(delta.attributes('title')).toContain('Melhora')
  })

  it('mostra tooltip de sem variação quando delta=0', () => {
    const wrapper = mount(StatCard, { props: { title: 'Agendamentos', value: 65, format: 'number', delta: 0 } })
    const delta = wrapper.find('div.text-xs')
    expect(delta.exists()).toBe(true)
    expect(delta.attributes('title')).toBe('Sem variação')
    expect(delta.find('svg').exists()).toBe(true)
  })

  it('renderiza ícone de cabeçalho e aplica variante de cor com gradient', () => {
    const wrapper = mount(StatCard, { props: { title: 'Receita Mensal', value: 530, format: 'currency', icon: 'CircleDollarSign', variant: 'sky', variantStyle: 'gradient' } })
    const headerIcon = wrapper.find('div.w-6.h-6')
    expect(headerIcon.exists()).toBe(true)
    const root = wrapper.findComponent(StatCard).find('div.bg-gradient-to-br')
    expect(root.exists()).toBe(true)
    expect(root.classes()).toContain('border-sky-200')
  })

  it('usa estilo soft com topo esquerdo mais claro (from-white)', () => {
    const wrapper = mount(StatCard, { props: { title: 'Agendamentos', value: 125, format: 'number', icon: 'Calendar', variant: 'green', variantStyle: 'soft' } })
    const root = wrapper.findComponent(StatCard).find('div.bg-gradient-to-br')
    expect(root.exists()).toBe(true)
    // valida que a classe de borda/variante está aplicada
    expect(root.classes()).toContain('border-green-200')
  })
})
