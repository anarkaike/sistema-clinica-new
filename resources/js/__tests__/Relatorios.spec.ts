import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import Relatorios from '@pages/NewPages/Dashboard/ReportsPage.vue'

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
      reports: {
        title: 'Relatórios',
        subtitle: 'Análises e exportações',
        exportPdf: 'Exportar PDF',
        cards: {
          totalRevenue: 'Receita Total',
          appointments: 'Agendamentos',
          newPatients: 'Novos Pacientes',
          averageTicket: 'Ticket Médio'
        },
        areaTitle: 'Receita Mensal',
        areaSubtitle: 'Evolução por mês',
        donutTitle: 'Procedimentos',
        donutSubtitle: 'Distribuição',
        topProcedures: 'Top Procedimentos',
        topProceduresSubtitle: 'Mais realizados',
        topBadge: 'Top',
        barTitle: 'Quantidade por Mês',
        barSubtitle: 'Total mensal',
        performedCount: 'Realizados: {count}',
        series: {
          revenue: 'Receita',
          sessions: 'Sessões'
        },
        procedures: {
          modeladora360: 'Modeladora 360',
          limpezaPele: 'Limpeza de Pele',
          massagemRelaxante: 'Massagem Relaxante',
          drenagemLinfatica: 'Drenagem Linfática',
          consultaPreventiva: 'Consulta Preventiva'
        }
      },
      dashboard: { mobile: { normal: 'Modo normal', compact: 'Modo compacto' } },
      pagination: { page: 'Página', of: 'de', itemsPerPage: 'Itens por página' },
      common: { monthsShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'] }
    }
  }
})

describe('Página /relatorios', () => {
  it('renderiza cabeçalho e ações', () => {
    const wrapper = mount(Relatorios, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: appShellStub,
          PageHeader: { template: '<div><h1>{{ title }}</h1><slot name="actions" /><slot /></div>', props: ['title', 'subtitle'] },
          PeriodPickerButton: { template: '<div class="period-picker">picker</div>' },
          GlobalButton: { template: '<button>Exportar PDF</button>' },
          StatCard: { template: '<div><slot />StatCard</div>', props: ['title', 'value'] },
          Card: { template: '<div><slot name="title" /><slot /></div>' },
          ChartCardArea: { template: '<div>chart-area</div>' },
          ChartCardDonut: { template: '<div>chart-donut</div>' },
          ChartCardBar: { template: '<div>chart-bar</div>' },
          Badge: { template: '<span>Top</span>' }
        }
      }
    })

    expect(wrapper.text()).toContain('Relatórios')
    expect(wrapper.text()).toContain('Exportar PDF')
  })

  it('renderiza KPIs principais', () => {
    const wrapper = mount(Relatorios, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: appShellStub,
          PageHeader: { template: '<div><h1>{{ title }}</h1><slot name="actions" /><slot /></div>', props: ['title', 'subtitle'] },
          PeriodPickerButton: { template: '<div />' },
          GlobalButton: { template: '<button>Exportar PDF</button>' },
          StatCard: { template: '<div class="stat"><slot />{{ title }}</div>', props: ['title', 'value'] },
          Card: { template: '<div><slot name="title" /><slot /></div>' },
          ChartCardArea: { template: '<div />' },
          ChartCardDonut: { template: '<div />' },
          ChartCardBar: { template: '<div />' },
          Badge: { template: '<span>Top</span>' }
        }
      }
    })
    const text = wrapper.text()
    expect(text).toContain('Receita Total')
    expect(text).toContain('Agendamentos')
    expect(text).toContain('Novos Pacientes')
    expect(text).toContain('Ticket Médio')
  })
})
