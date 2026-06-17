import { useMetricsResource } from '@composables/useMetricsResource'
import type { MetricsResource } from '@composables/useMetricsResource'

export interface ReportsMetrics {
  period: { from: string; to: string }
  total_revenue: number
  appointments: number
  new_patients: number
  average_ticket: number
}

/**
 * KPIs de relatório (faturamento + agenda) — `GET /api/v1/metrics/reports`.
 */
export function useReportsMetrics(): MetricsResource<ReportsMetrics> {
  return useMetricsResource<ReportsMetrics>('/v1/metrics/reports')
}
