import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach } from 'vitest'

const getJSON = vi.fn()
vi.mock('@services/http', () => ({ getJSON: (...args: any[]) => getJSON(...args) }))

import DashboardPage from '@pages/NewPages/Dashboard/DashboardPage.vue'

const sampleMetrics = {
  period: { from: '2026-06-01T00:00:00+00:00', to: '2026-06-30T23:59:59+00:00' },
  revenue: 530.5,
  sales_count: 12,
  average_ticket: 44.21,
  appointments: 125,
  appointments_confirmed: 53,
  appointments_no_show: 10,
  active_patients: 49,
}

const appShellStub = {
  template: `<div class="app-shell"><slot name="header-actions" /><slot name="body-content" /><slot /></div>`,
  props: ['title', 'subtitle'],
}

const statCardStub = {
  name: 'StatCard',
  props: ['title', 'value', 'loading'],
  template: `<div class="StatCard" :data-title="title" :data-value="value" :data-loading="loading"></div>`,
}

const chartStub = (name: string) => ({ name, props: ['title'], template: `<div class="${name}"></div>` })

function mountPage() {
  return mount(DashboardPage, {
    global: {
      stubs: {
        AppShell: appShellStub,
        StatCard: statCardStub,
        ChartCardLine: chartStub('ChartCardLine'),
        ChartCardDonut: chartStub('ChartCardDonut'),
        ChartCardBar: chartStub('ChartCardBar'),
        PeriodPickerButton: chartStub('PeriodPickerButton'),
        GlobalButton: { name: 'GlobalButton', props: ['label', 'loading'], template: '<button class="GlobalButton">{{ label }}</button>' },
        DensityPopoverButton: chartStub('DensityPopoverButton'),
      },
    },
  })
}

const cardValue = (wrapper: any, title: string): string | undefined =>
  wrapper.findAll('.StatCard').find((c: any) => c.attributes('data-title') === title)?.attributes('data-value')

describe('DashboardPage métricas', () => {
  beforeEach(() => {
    getJSON.mockReset()
  })

  it('busca o endpoint de métricas ao montar', async () => {
    getJSON.mockResolvedValue({ data: sampleMetrics })
    mountPage()
    await flushPromises()
    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/dashboard')
  })

  it('vincula os KPIs retornados aos StatCards', async () => {
    getJSON.mockResolvedValue({ data: sampleMetrics })
    const wrapper = mountPage()
    await flushPromises()

    expect(cardValue(wrapper, 'Faturamento mensal')).toBe('530.5')
    expect(cardValue(wrapper, 'Atendimentos')).toBe('125')
    expect(cardValue(wrapper, 'Ticket Médio')).toBe('44.21')
    expect(cardValue(wrapper, 'Confirmados')).toBe('53')
    expect(cardValue(wrapper, 'No-show')).toBe('10')
    expect(cardValue(wrapper, 'Pacientes Ativos')).toBe('49')
  })

  it('mantém os cards em zero quando o endpoint falha', async () => {
    getJSON.mockRejectedValue({ response: { data: { message: 'Contexto de tenant ausente.' } } })
    const wrapper = mountPage()
    await flushPromises()

    expect(cardValue(wrapper, 'Faturamento mensal')).toBe('0')
    expect(cardValue(wrapper, 'Atendimentos')).toBe('0')
  })
})
