import { ref } from 'vue'
import type { Ref } from 'vue'
import { getJSON } from '@services/http'

export interface DashboardMetricsPeriod {
  from: string
  to: string
}

export interface DashboardMetrics {
  period: DashboardMetricsPeriod
  revenue: number
  sales_count: number
  average_ticket: number
  appointments: number
  appointments_confirmed: number
  appointments_no_show: number
  active_patients: number
}

export interface UseDashboardMetrics {
  metrics: Ref<DashboardMetrics | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  load: () => Promise<void>
}

/**
 * Carrega os KPIs do dashboard do tenant corrente a partir de
 * `GET /api/v1/metrics/dashboard` (o cliente http já prefixa `/api` via baseURL,
 * por isso o path passado é `/v1/...`). O endpoint responde `{ data: {...} }` e
 * `getJSON` devolve `null` quando o ETag bate (304), preservando o último valor.
 */
export function useDashboardMetrics(): UseDashboardMetrics {
  const metrics = ref<DashboardMetrics | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const body = await getJSON('/v1/metrics/dashboard')
      if (body && body.data) {
        metrics.value = body.data as DashboardMetrics
      }
    } catch (e: any) {
      error.value = e?.response?.data?.message || e?.message || 'Erro ao carregar métricas'
    } finally {
      loading.value = false
    }
  }

  return { metrics, loading, error, load }
}
