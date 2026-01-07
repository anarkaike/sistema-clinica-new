import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import Experiencia from '@pages/NewPages/Dashboard/ExperiencePage.vue'
import ChartCardLine from '@components/charts/ChartCardLine.vue'
import ChartCardDonut from '@components/charts/ChartCardDonut.vue'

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
      experience: {
        title: 'Experiência do Paciente',
        subtitle: '',
        lineTitle: 'Evolução do NPS',
        lineSubtitle: '',
        donutTitle: 'Origem dos Pacientes',
        donutSubtitle: '',
        actions: { feedback: '', npsSurvey: '' },
        cards: {
          npsScore: '',
          returnRate: '',
          averageRating: '',
          recommendations: '',
          newPatients: '',
          responseTime: '',
          complaints: '',
          loyalty: '',
        },
        recentFeedbacks: { title: 'Feedbacks Recentes', subtitle: '' },
        seeAll: '',
        deltaSuffix: '',
        metricsUnavailable: '',
        categorySatisfaction: { title: '', subtitle: '', emptyText: '', linkNote: '' },
        badge: { procedure: '' },
        item: { patient: '' },
        feedback: { sampleExcellentResults: '' },
      },
      pagination: { page: 'Página', of: 'de', itemsPerPage: 'Itens por página' },
      dashboard: { mobile: { normal: '', compact: '' } },
      lookups: { patient_origin: { instagram: '', events: '', whatsapp: '', facebook: '', google_ads: '', indication: '', partnerships: '' } },
      common: { monthsShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'] },
    },
  },
})

describe('Página Experiência', () => {
  test('renderiza títulos principais e seções', () => {
    const wrapper = mount(Experiencia, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: appShellStub,
          GlobalButton: true,
          StatCard: true,
          Pagination: true,
          Badge: true,
          Icon: true,
          apexchart: true,
        },
      }
    })
    expect(wrapper.text()).toContain('Experiência do Paciente')
    expect(wrapper.text()).toContain('Evolução do NPS')
    expect(wrapper.text()).toContain('Origem dos Pacientes')
    expect(wrapper.text()).toContain('Feedbacks Recentes')
  })

  test('passa séries e opções para gráficos', () => {
    const wrapper = mount(Experiencia, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: appShellStub,
          apexchart: true,
          ChartCardDonut,
          ChartCardLine,
        },
      }
    })
    const line = wrapper.findComponent(ChartCardLine)
    const donut = wrapper.findComponent(ChartCardDonut)
    expect(line.exists()).toBe(true)
    expect(donut.exists()).toBe(true)
    const lineProps = line.props()
    const donutProps = donut.props()
    expect(Array.isArray(lineProps.series)).toBe(true)
    expect((lineProps.series as any[]).length).toBeGreaterThan(0)
    expect(Array.isArray(donutProps.series)).toBe(true)
    expect((donutProps.options as any).labels.length).toBeGreaterThan(0)
  })
})
