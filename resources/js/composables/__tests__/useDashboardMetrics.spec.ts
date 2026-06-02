import { describe, it, expect, vi, beforeEach } from 'vitest'

const getJSON = vi.fn()
vi.mock('@services/http', () => ({ getJSON: (...args: any[]) => getJSON(...args) }))

import { useDashboardMetrics } from '@composables/useDashboardMetrics'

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

describe('useDashboardMetrics', () => {
  beforeEach(() => {
    getJSON.mockReset()
  })

  it('starts empty and not loading', () => {
    const { metrics, loading, error } = useDashboardMetrics()
    expect(metrics.value).toBeNull()
    expect(loading.value).toBe(false)
    expect(error.value).toBeNull()
  })

  it('loads metrics from the dashboard endpoint and unwraps data', async () => {
    getJSON.mockResolvedValueOnce({ data: sampleMetrics })
    const { metrics, loading, load } = useDashboardMetrics()

    await load()

    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/dashboard')
    expect(loading.value).toBe(false)
    expect(metrics.value).toEqual(sampleMetrics)
    expect(metrics.value?.revenue).toBe(530.5)
    expect(metrics.value?.active_patients).toBe(49)
  })

  it('keeps the previous value when the endpoint returns null (304 not modified)', async () => {
    getJSON.mockResolvedValueOnce({ data: sampleMetrics })
    const { metrics, load } = useDashboardMetrics()
    await load()

    getJSON.mockResolvedValueOnce(null)
    await load()

    expect(metrics.value).toEqual(sampleMetrics)
  })

  it('captures the error message and stops loading on failure', async () => {
    getJSON.mockRejectedValueOnce({ response: { data: { message: 'Contexto de tenant ausente.' } } })
    const { metrics, loading, error, load } = useDashboardMetrics()

    await load()

    expect(error.value).toBe('Contexto de tenant ausente.')
    expect(loading.value).toBe(false)
    expect(metrics.value).toBeNull()
  })
})
