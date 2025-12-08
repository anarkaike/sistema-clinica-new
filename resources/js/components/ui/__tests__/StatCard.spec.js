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

  it('renderiza ícone de cabeçalho via Card.headerIcon e aplica variante gradient', () => {
    const wrapper = mount(StatCard, { props: { title: 'Receita Mensal', value: 530, format: 'currency', headerIcon: 'CircleDollarSign', variant: 'sky', variantStyle: 'gradient' } })
    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    const wrapEl = svg.element.parentElement
    expect(wrapEl && wrapEl.className.includes('inset-y-0')).toBe(true)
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

  it('permite ícone sem fundo (headerIconBg=false)', () => {
    const wrapper = mount(StatCard, { props: { title: 'Confirmados', value: 53, format: 'number', headerIcon: 'CheckCircle', iconBg: false } })
    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    const iconWrap = svg.element.parentElement
    expect(iconWrap).toBeTruthy()
    expect(iconWrap.className.includes('bg-')).toBe(false)
  })

  it('renderiza badge de rodapé com texto e cor', () => {
    const wrapper = mount(StatCard, { props: { title: 'Confirmados', value: 53, format: 'number', footerBadgeText: 'R$ 390,00', footerBadgeColor: 'green' } })
    expect(wrapper.text()).toContain('R$ 390,00')
    const badge = wrapper.find('span.inline-flex')
    expect(badge.classes()).toContain('bg-green-100')
    expect(badge.classes()).toContain('text-green-700')
  })
})
