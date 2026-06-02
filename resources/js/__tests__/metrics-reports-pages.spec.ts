import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'

const getJSON = vi.fn()
vi.mock('@services/http', () => ({ getJSON: (...args: any[]) => getJSON(...args) }))

import MetricsPage from '@pages/NewPages/Dashboard/MetricsPage.vue'
import ReportsPage from '@pages/NewPages/Dashboard/ReportsPage.vue'

const stub = (name: string, props: string[] = ['title']) => ({ name, props, template: `<div class="${name}"><slot/></div>` })
const appShellStub = { template: `<div><slot name="header-actions" /><slot name="body-content" /><slot /></div>`, props: ['title', 'subtitle'] }
const statCardStub = { name: 'StatCard', props: ['title', 'value', 'loading'], template: `<div class="StatCard" :data-value="value"></div>` }

const baseStubs = {
  AppShell: appShellStub,
  PageHeader: stub('PageHeader', ['title', 'subtitle']),
  StatCard: statCardStub,
  Card: stub('Card'),
  ChartCardArea: stub('ChartCardArea'),
  ChartCardBar: stub('ChartCardBar'),
  ChartCardDonut: stub('ChartCardDonut'),
  ChartCardLine: stub('ChartCardLine'),
  Pagination: stub('Pagination'),
  PeriodPickerButton: stub('PeriodPickerButton'),
  GlobalButton: { name: 'GlobalButton', props: ['label', 'loading'], template: '<button>{{ label }}</button>' },
  Icon: stub('Icon'),
}

const values = (wrapper: any): string[] => wrapper.findAll('.StatCard').map((c: any) => c.attributes('data-value'))

describe('MetricsPage', () => {
  beforeEach(() => getJSON.mockReset())

  it('carrega e vincula os KPIs operacionais', async () => {
    getJSON.mockResolvedValue({ data: {
      period: { from: '', to: '' },
      total_appointments: 5, confirmation_rate: 40, no_show_rate: 20,
      reschedules: 3, cancellations: 7, new_patients: 2, avg_time_per_consult: 60,
    } })

    const wrapper = mount(MetricsPage, { global: { stubs: baseStubs } })
    await flushPromises()

    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/operational')
    const v = values(wrapper)
    expect(v).toContain('5')
    expect(v).toContain('40')
    expect(v).toContain('20')
    expect(v).toContain('60')
    expect(v).toContain('2')
  })
})

describe('ReportsPage', () => {
  beforeEach(() => getJSON.mockReset())

  it('carrega e vincula os KPIs de relatório', async () => {
    getJSON.mockResolvedValue({ data: {
      period: { from: '', to: '' },
      total_revenue: 300, appointments: 81, new_patients: 49, average_ticket: 150,
    } })

    const wrapper = mount(ReportsPage, { global: { stubs: baseStubs } })
    await flushPromises()

    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/reports')
    const v = values(wrapper)
    expect(v).toContain('300')
    expect(v).toContain('81')
    expect(v).toContain('49')
    expect(v).toContain('150')
  })
})
