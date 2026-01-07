import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import Financeiro from '@pages/NewPages/Dashboard/FinancialPage.vue'

const appShellStub = {
  template: `
    <div class="app-shell">
      <h1>{{ title }}</h1>
      <h2>{{ subtitle }}</h2>
      <slot name="header-actions" />
      <slot name="body-content" />
      <slot />
    </div>
  `,
  props: ['title', 'subtitle']
}

const baseStubs = {
  PageHeader: { template: '<div class="PageHeader">{{ title }} {{ subtitle }}<slot name="actions"/></div>', props: ['title', 'subtitle'] },
  PeriodPickerButton: { template: '<div class="period-picker" />' },
  GlobalButton: { template: '<button>{{ label }}</button>', props: ['label'] },
  Badge: { template: '<span><slot /></span>' },
  Icon: { template: '<i />' },
  StatCard: { template: '<div class="stat-card">{{ title }}<slot /></div>', props: ['title', 'value'] },
  Card: { template: '<div class="card">{{ title }} {{ subtitle }}<slot /></div>', props: ['title', 'subtitle'] },
  ChartCardArea: { template: '<div class="chart-area">{{ title }} {{ subtitle }}<slot /></div>', props: ['title', 'subtitle'] },
  ChartCardDonut: { template: '<div class="chart-donut">{{ title }} {{ subtitle }}<slot /></div>', props: ['title', 'subtitle'] },
  ChartCardBar: { template: '<div class="chart-bar">{{ title }} {{ subtitle }}<slot /></div>', props: ['title', 'subtitle'] },
  apexchart: true,
  'a-switch': true
}

const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      finance: {
        title: 'Financeiro',
        subtitle: 'Visão geral das receitas',
        areaTitle: 'Faturamento Mensal',
        areaSubtitle: 'Evolução recente',
        donutTitle: 'Receita Recorrente vs Nova',
        donutSubtitle: 'Comparação de fontes',
        barTitle: 'Receita por Procedimento',
        barSubtitle: 'Últimos atendimentos',
        recentTransactions: 'Transações Recentes',
        recentSubtitle: 'Histórico de movimentações',
        seeAll: 'Ver tudo',
        patient: 'Paciente',
        cards: {
          totalRevenue: 'Faturamento Total',
          recurringRevenue: 'Receita Recorrente',
          averageTicket: 'Ticket Médio',
          growth: 'Crescimento',
          newRevenue: 'Receita Nova',
          conversion: 'Conversão',
          pendingValue: 'Valor Pendente',
          profitMargin: 'Margem de Lucro'
        },
        sections: {
          recurringVsNew: 'Receita Recorrente vs Nova',
          paymentMethods: 'Métodos de Pagamento',
          revenueByProcedure: 'Receita por Procedimento',
          recentTransactions: 'Transações Recentes'
        },
        paymentMethods: {
          credit_card: 'Cartão de Crédito',
          pix: 'Pix'
        },
        series: {
          recurring: 'Recorrente',
          new: 'Nova',
          revenue: 'Receita',
          sessions: 'Sessões'
        }
      },
      common: {
        update: 'Atualizar',
        generateReport: 'Gerar Relatório',
        footerStats: {
          appointmentTotal: 'Agendamentos: {count}',
          confirmedTotal: 'Confirmados: {count}',
          noShowTotal: 'No-show: {count}',
          canceledTotal: 'Cancelados: {count}'
        }
      },
      dashboard: { mobile: { normal: 'Modo normal', compact: 'Modo compacto' } },
      paymentMethods: { credit_card: 'Cartão de Crédito', pix: 'Pix' }
    }
  }
})

describe('Financeiro', () => {
  it('renderiza seções principais e métricas', () => {
    const wrapper = mount(Financeiro, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: appShellStub,
          ...baseStubs
        }
      }
    })
    const text = wrapper.text()
    expect(text).toContain('Financeiro')
    expect(wrapper.findAllComponents({ name: 'StatCard' }).length).toBeGreaterThan(0)
    expect(wrapper.findAllComponents({ name: 'ChartCardArea' }).length).toBeGreaterThan(0)
    expect(wrapper.findAllComponents({ name: 'ChartCardDonut' }).length).toBeGreaterThan(0)
    expect(wrapper.findAllComponents({ name: 'ChartCardBar' }).length).toBeGreaterThan(0)
    expect(wrapper.find('.chart-donut').text()).toContain('Receita Recorrente vs Nova')
    expect(wrapper.find('.chart-bar').text()).toContain('Receita por Procedimento')
    expect(wrapper.find('.card').text()).toContain('Transações Recentes')
    expect(text).toMatch(/Cartão de Crédito/i)
    expect(text).toMatch(/Pix/i)
  })
})
