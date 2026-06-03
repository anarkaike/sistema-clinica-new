import { useMetricsResource } from '@composables/useMetricsResource'
import type { MetricsResource } from '@composables/useMetricsResource'

export interface FinancialMetrics {
  period: { from: string; to: string }
  total_revenue: number
  recurring_revenue: number
  average_ticket: number
  growth: number
  pending_value: number
}

/**
 * KPIs financeiros — `GET /api/v1/metrics/financial`.
 */
export function useFinancialMetrics(): MetricsResource<FinancialMetrics> {
  return useMetricsResource<FinancialMetrics>('/v1/metrics/financial')
}
