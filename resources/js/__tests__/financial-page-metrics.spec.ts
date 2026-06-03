import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'

const getJSON = vi.fn()
vi.mock('@services/http', () => ({ getJSON: (...args: any[]) => getJSON(...args) }))

import { useFinancialMetrics } from '@composables/useFinancialMetrics'
import FinancialPage from '@pages/NewPages/Dashboard/FinancialPage.vue'

const sample = {
  period: { from: '', to: '' },
  total_revenue: 400,
  recurring_revenue: 120,
  average_ticket: 200,
  growth: 100,
  pending_value: 300,
}

const stub = (name: string) => ({ name, props: ['title'], template: `<div class="${name}"><slot/></div>` })
const baseStubs = {
  AppShell: { template: `<div><slot name="header-actions" /><slot name="body-content" /><slot /></div>`, props: ['title', 'subtitle'] },
  StatCard: { name: 'StatCard', props: ['title', 'value', 'loading'], template: `<div class="StatCard" :data-value="value"></div>` },
  Card: stub('Card'),
  Badge: stub('Badge'),
  ChartCardArea: stub('ChartCardArea'),
  ChartCardBar: stub('ChartCardBar'),
  ChartCardDonut: stub('ChartCardDonut'),
  PeriodPickerButton: stub('PeriodPickerButton'),
  GlobalButton: { name: 'GlobalButton', props: ['label', 'loading'], template: '<button>{{ label }}</button>' },
  Icon: stub('Icon'),
}

describe('useFinancialMetrics', () => {
  beforeEach(() => getJSON.mockReset())

  it('hits the financial endpoint and unwraps data', async () => {
    getJSON.mockResolvedValueOnce({ data: sample })
    const { metrics, load } = useFinancialMetrics()
    await load()
    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/financial')
    expect(metrics.value?.recurring_revenue).toBe(120)
  })
})

describe('FinancialPage', () => {
  beforeEach(() => getJSON.mockReset())

  it('carrega e vincula os KPIs financeiros', async () => {
    getJSON.mockResolvedValue({ data: sample })
    const wrapper = mount(FinancialPage, { global: { stubs: baseStubs } })
    await flushPromises()

    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/financial')
    const values = wrapper.findAll('.StatCard').map((c: any) => c.attributes('data-value'))
    expect(values).toContain('400') // receita total
    expect(values).toContain('120') // receita recorrente
    expect(values).toContain('200') // ticket médio
    expect(values).toContain('100') // crescimento
    expect(values).toContain('300') // valor pendente
  })
})
