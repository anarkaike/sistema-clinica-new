import { describe, it, expect, vi, beforeEach } from 'vitest'

const getJSON = vi.fn()
vi.mock('@services/http', () => ({ getJSON: (...args: any[]) => getJSON(...args) }))

import { useMetricsResource } from '@composables/useMetricsResource'
import { useOperationalMetrics } from '@composables/useOperationalMetrics'
import { useReportsMetrics } from '@composables/useReportsMetrics'

describe('useMetricsResource', () => {
  beforeEach(() => getJSON.mockReset())

  it('loads and unwraps data from the given path', async () => {
    getJSON.mockResolvedValueOnce({ data: { foo: 1 } })
    const { metrics, loading, load } = useMetricsResource<{ foo: number }>('/v1/metrics/whatever')

    await load()

    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/whatever')
    expect(loading.value).toBe(false)
    expect(metrics.value).toEqual({ foo: 1 })
  })

  it('preserves the previous value on 304 (null body)', async () => {
    getJSON.mockResolvedValueOnce({ data: { foo: 1 } })
    const r = useMetricsResource<{ foo: number }>('/v1/x')
    await r.load()
    getJSON.mockResolvedValueOnce(null)
    await r.load()
    expect(r.metrics.value).toEqual({ foo: 1 })
  })

  it('captures the error message on failure', async () => {
    getJSON.mockRejectedValueOnce({ response: { data: { message: 'Contexto de tenant ausente.' } } })
    const { error, load } = useMetricsResource('/v1/x')
    await load()
    expect(error.value).toBe('Contexto de tenant ausente.')
  })
})

describe('typed metrics composables', () => {
  beforeEach(() => getJSON.mockReset())

  it('useOperationalMetrics hits the operational endpoint', async () => {
    getJSON.mockResolvedValueOnce({ data: { total_appointments: 5, new_patients: 2 } })
    const { metrics, load } = useOperationalMetrics()
    await load()
    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/operational')
    expect(metrics.value?.total_appointments).toBe(5)
  })

  it('useReportsMetrics hits the reports endpoint', async () => {
    getJSON.mockResolvedValueOnce({ data: { total_revenue: 300, average_ticket: 150 } })
    const { metrics, load } = useReportsMetrics()
    await load()
    expect(getJSON).toHaveBeenCalledWith('/v1/metrics/reports')
    expect(metrics.value?.total_revenue).toBe(300)
  })
})
