import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Financeiro from '../Financeiro.vue'

const stubs = {
  AppShell: { template: '<div><slot name="header-actions" /><slot /><slot name="body-content" />{{$props.title}} {{$props.subtitle}}</div>' },
  apexchart: true,
  PeriodPickerButton: { template: '<div />' },
  GlobalButton: { template: '<button>{{$props.label}}</button>' },
  Badge: { template: '<span><slot /></span>' },
  Icon: { template: '<i />' },
  'a-switch': true
}

describe.skip('Financeiro', () => {
  it('renderiza seções principais e métricas', () => {
    const wrapper = mount(Financeiro, { global: { stubs } })
    const text = wrapper.text()
    expect(text).toContain('Receita Recorrente vs Nova')
    expect(text).toContain('Métodos de Pagamento')
    expect(text).toContain('Receita por Procedimento')
    expect(text).toContain('Transações Recentes')
    expect(text).toContain('Faturamento Total')
    expect(text).toContain('Receita Recorrente')
    expect(text).toContain('Ticket Médio')
    expect(text).toContain('Crescimento')
    expect(text).toContain('Receita Nova')
    expect(text).toContain('Conversão')
    expect(text).toContain('Valor Pendente')
    expect(text).toContain('Margem de Lucro')
    expect(text).toMatch(/(Cartão de Crédito|credit_card)/i)
    expect(text).toMatch(/(Pix|pix)/)
  })
})
