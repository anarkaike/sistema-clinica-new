import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DashboardV2 from '../NewPages/Dashboard/DashboardV2Page.vue'

const stubs = {
  AppShell: { template: '<div><slot name="header-actions" /><slot /><slot name="body-content" /></div>' },
  apexchart: true,
  PeriodPickerButton: { template: '<div />' },
  'a-switch': true
}

describe('DashboardV2', () => {
  it('renderiza seções principais conforme o layout', () => {
    const wrapper = mount(DashboardV2, { global: { stubs } })
    const text = wrapper.text()
    expect(text).toContain('Evolução de Receita e Agendamentos')
    expect(text).toContain('Próximos Aniversários')
    expect(text).toContain('Balanço Financeiro')
    expect(text).toContain('Fluxo de Caixa')
    expect(text).toMatch(/Procedimentos mais realizados/i)
    expect(text).toMatch(/Agendamentos (da Semana|por Dia)/)
    expect(text).toMatch(/(Últimos atendimentos|Atendimentos Recentes)/)
    expect(text).toMatch(/Acompanhe (status e valores de cada atendimento|os últimos atendimentos)/)
    expect(text).toContain('Confirmados')
    expect(text).toContain('Pendentes')
    expect(text).toContain('Cancelados')
    expect(text).toContain('Reagendados')
    expect(text).toContain('R$ 390,00')
    expect(text).toContain('R$ 200,00')
    expect(text).toContain('R$ 0,00')
    expect(text).toMatch(/Gerar relatório/i)
    expect(text).toContain('Atualizar')
  })
})
