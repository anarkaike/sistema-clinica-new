import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DashboardV2 from '../DashboardV2.vue'

const stubs = {
  AppShell: { template: '<div><slot /></div>' },
  apexchart: true,
  PeriodPickerButton: { template: '<div />' },
  'a-switch': true
}

describe('DashboardV2', () => {
  it('renderiza seções principais conforme o layout', () => {
    const wrapper = mount(DashboardV2, { global: { stubs } })
    const text = wrapper.text()
    expect(text).toContain('Dashboard')
    expect(text).toContain('Evolução de Receita e Agendamentos')
    expect(text).toContain('Próximos aniversariantes')
    expect(text).toContain('Balanço Financeiro')
    expect(text).toContain('Fluxo de caixa')
    expect(text).toContain('Procedimentos Mais Realizados')
    expect(text).toContain('Agendamentos da Semana')
    expect(text).toContain('Últimos atendimentos')
    expect(text).toContain('Acompanhe status e valores de cada atendimento')
    expect(text).toContain('Confirmados')
    expect(text).toContain('Pendentes')
    expect(text).toContain('Cancelados')
    expect(text).toContain('Reagendados')
    expect(text).toContain('R$ 390,00')
    expect(text).toContain('R$ 200,00')
    expect(text).toContain('R$ 0,00')
    expect(text).toContain('Gerar Relatório')
    expect(text).toContain('Atualizar')
  })
})
