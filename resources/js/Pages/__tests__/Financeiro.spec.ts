import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import Financeiro from '@pages/NewPages/Dashboard/FinancialPage.vue'

const namedStub = (name: string, template = '<div><slot /></div>') => ({
  name,
  props: ['title', 'subtitle', 'label'],
  template
})

const appShellStub = namedStub(
  'AppShell',
  `<div class="app-shell">
      <h1>{{ title }}</h1>
      <h2>{{ subtitle }}</h2>
      <slot name="header-actions" />
      <slot name="body-content" />
      <slot />
    </div>`
)

const baseStubs = {
  PageHeader: namedStub('PageHeader', '<div class="PageHeader">{{ title }} {{ subtitle }}<slot name="actions"/></div>'),
  PeriodPickerButton: namedStub('PeriodPickerButton', '<div class="period-picker" />'),
  GlobalButton: namedStub('GlobalButton', '<button class="global-button">{{ label }}</button>'),
  Badge: namedStub('Badge', '<span class="badge"><slot /></span>'),
  Icon: namedStub('Icon', '<i class="icon" />'),
  StatCard: namedStub('StatCard', '<div class="stat-card">{{ title }}<slot /></div>'),
  Card: namedStub('Card', '<div class="card">{{ title }} {{ subtitle }}<slot /></div>'),
  ChartCardArea: namedStub('ChartCardArea', '<div class="chart-area">{{ title }} {{ subtitle }}<slot /></div>'),
  ChartCardDonut: namedStub('ChartCardDonut', '<div class="chart-donut">{{ title }} {{ subtitle }}<slot /></div>'),
  ChartCardBar: namedStub('ChartCardBar', '<div class="chart-bar">{{ title }} {{ subtitle }}<slot /></div>'),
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
    expect(wrapper.findAll('.stat-card').length).toBeGreaterThan(0)
    expect(wrapper.findAll('.chart-area').length).toBeGreaterThan(0)
    expect(wrapper.findAll('.chart-donut').length).toBeGreaterThan(0)
    expect(wrapper.findAll('.chart-bar').length).toBeGreaterThan(0)
    expect(wrapper.findAll('.chart-donut').some(w => w.text().includes('Receita Recorrente vs Nova'))).toBeTruthy()
    expect(wrapper.findAll('.chart-bar').some(w => w.text().includes('Receita por Procedimento'))).toBeTruthy()
    expect(wrapper.findAll('.card').some(w => w.text().includes('Transações Recentes'))).toBeTruthy()
    expect(text).toMatch(/Cartão de Crédito/i)
    expect(text).toMatch(/Pix/i)
  })
})
