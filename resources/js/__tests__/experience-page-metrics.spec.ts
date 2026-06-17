import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'

const getJSON = vi.fn()
vi.mock('@services/http', () => ({ getJSON: (...args: any[]) => getJSON(...args) }))
vi.mock('@modules/lookups/data/queries', () => ({ useLookupsByType: () => ({ data: ref([]) }) }))

import { useExperienceMetrics } from '@composables/useExperienceMetrics'
import ExperiencePage from '@pages/NewPages/Dashboard/ExperiencePage.vue'

const sample = {
  period: { from: '', to: '' },
  nps_score: 40,
  return_rate: 50,
  average_rating: 4.5,
  recommendations: 60,
  new_patients: 7,
  complaints: 2,
}

const stub = (name: string) => ({ name, props: ['title'], template: `<div class="${name}"><slot/></div>` })
const baseStubs = {
  AppShell: { template: `<div><slot name="header-actions" /><slot name="body-content" /><slot /></div>`, props: ['title', 'subtitle'] },
  StatCard: { name: 'StatCard', props: ['title', 'value', 'loading'], template: `<div class="StatCard" :data-value="value"></div>` },
  Card: stub('Card'),
  Badge: stub('Badge'),
  ChartCardLine: stub('ChartCardLine'),
  ChartCardDonut: stub('ChartCardDonut'),
  ChartCardBar: stub('ChartCardBar'),
  Pagination: stub('Pagination'),
  PeriodPickerButton: stub('PeriodPickerButton'),
  GlobalButton: { name: 'GlobalButton', props: ['label'], template: '<button>{{ label }}</button>' },
  Icon: stub('Icon'),
  FeedbackModal: stub('FeedbackModal'),
}

describe('useExperienceMetrics', () => {
  beforeEach(() => getJSON.mockReset())

  it('hits the experience endpoint and unwraps data', async () => {
    getJSON.mockResolvedValueOnce({ data: sample })
    const { metrics, load } = useExperienceMetrics()
    await load()
    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/experience')
    expect(metrics.value?.nps_score).toBe(40)
  })
})

describe('ExperiencePage', () => {
  beforeEach(() => getJSON.mockReset())

  it('carrega e vincula os KPIs de experiência', async () => {
    getJSON.mockResolvedValue({ data: sample })
    const wrapper = mount(ExperiencePage, { global: { stubs: baseStubs } })
    await flushPromises()

    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/experience')
    const values = wrapper.findAll('.StatCard').map((c: any) => c.attributes('data-value'))
    expect(values).toContain('40')  // NPS
    expect(values).toContain('50')  // taxa de retorno
    expect(values).toContain('4.5') // avaliação média
    expect(values).toContain('60')  // recomendações
    expect(values).toContain('7')   // novos pacientes
    expect(values).toContain('2')   // reclamações
  })
})
