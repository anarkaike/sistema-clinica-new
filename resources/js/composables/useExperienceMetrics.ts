import { useMetricsResource } from '@composables/useMetricsResource'
import type { MetricsResource } from '@composables/useMetricsResource'

export interface ExperienceMetrics {
  period: { from: string; to: string }
  nps_score: number
  return_rate: number
  average_rating: number
  recommendations: number
  new_patients: number
  complaints: number
}

/**
 * KPIs de experiência do paciente — `GET /api/v1/metrics/experience`.
 */
export function useExperienceMetrics(): MetricsResource<ExperienceMetrics> {
  return useMetricsResource<ExperienceMetrics>('/v1/metrics/experience')
}
