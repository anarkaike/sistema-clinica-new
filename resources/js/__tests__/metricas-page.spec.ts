import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import Metricas from '@pages/NewPages/Dashboard/MetricsPage.vue'

const stub = (name: string) => ({ name, props: ['title', 'subtitle'], template: `<div class="${name}">{{ title }}<slot/></div>` })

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

const i18n = createI18n({
  legacy: false,
  locale: 'pt-BR',
  messages: {
    'pt-BR': {
      metrics: {
        title: 'Métricas Operacionais',
        subtitle: 'Tracking diário de performance',
        deltaSuffix: 'vs. período anterior',
        cards: {
          totalAppointments: 'Agendamentos Totais',
          confirmationRate: 'Taxa de Confirmação',
          noShowRate: 'Taxa de No-show',
          reschedules: 'Reagendamentos',
          cancellations: 'Cancelamentos',
          newPatients: 'Novos Pacientes',
          occupancyRate: 'Taxa de Ocupação',
          avgTimePerConsult: 'Tempo Médio de Consulta'
        },
        areaTitle: 'Agenda por dia',
        areaSubtitle: 'Últimos 7 dias',
        barTitle: 'Volume por horário',
        barSubtitle: 'Distribuição diária',
        series: { appointments: 'Agendamentos' }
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
      commonLabels: { confirmed: 'Confirmados' },
      commonMonthShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
    }
  }
})

describe('Página Métricas', () => {
  it('exibe cabeçalho e blocos principais', () => {
    const wrapper = mount(Metricas, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: appShellStub,
          PageHeader: { name: 'PageHeader', props: ['title', 'subtitle'], template: '<div class="PageHeader">{{ title }}<slot name="actions"/></div>' },
          Card: stub('Card'),
          StatCard: stub('StatCard'),
          ChartCardArea: stub('ChartCardArea'),
          ChartCardBar: stub('ChartCardBar'),
          PeriodPickerButton: stub('PeriodPickerButton'),
          Pagination: stub('Pagination'),
          GlobalButton: { name: 'GlobalButton', props: ['label'], template: '<div class="GlobalButton">{{ label }}</div>' },
          Icon: stub('Icon'),
          'a-button': stub('a-button'),
          'a-select': stub('a-select'),
          'a-select-option': stub('a-select-option')
        }
      }
    })
    expect(wrapper.text()).toContain('Métricas Operacionais')
    expect(wrapper.text()).toContain('Atualizar')
    expect(wrapper.text()).toContain('Gerar Relatório')
    expect(wrapper.findAllComponents({ name: 'StatCard' }).length).toBeGreaterThan(0)
    expect(wrapper.findAllComponents({ name: 'ChartCardArea' }).length).toBeGreaterThan(0)
    expect(wrapper.findAllComponents({ name: 'ChartCardBar' }).length).toBeGreaterThan(0)
  })
})
