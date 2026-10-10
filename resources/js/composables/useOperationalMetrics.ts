import { useMetricsResource } from '@composables/useMetricsResource'
import type { MetricsResource } from '@composables/useMetricsResource'

export interface OperationalMetrics {
  period: { from: string; to: string }
  total_appointments: number
  confirmation_rate: number
  no_show_rate: number
  reschedules: number
  cancellations: number
  new_patients: number
  avg_time_per_consult: number
}

/**
 * KPIs operacionais da agenda — `GET /api/v1/metrics/operational`.
 */
export function useOperationalMetrics(): MetricsResource<OperationalMetrics> {
  return useMetricsResource<OperationalMetrics>('/v1/metrics/operational')
}
