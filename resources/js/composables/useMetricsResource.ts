import { ref } from 'vue'
import type { Ref } from 'vue'
import { getJSON } from '@services/http'

export interface MetricsResource<T> {
  metrics: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  load: () => Promise<void>
}

/**
 * Carregador genérico de recursos de métricas do tenant corrente. Os endpoints
 * respondem `{ data: {...} }` e `getJSON` devolve `null` em 304 (ETag), caso em
 * que o último valor é preservado. O path deve começar com `/v1/...` — o cliente
 * http já prefixa `/api` via baseURL.
 */
export function useMetricsResource<T>(path: string): MetricsResource<T> {
  const metrics = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const body = await getJSON(path)
      if (body && body.data) {
        metrics.value = body.data as T
      }
    } catch (e: any) {
      error.value = e?.response?.data?.message || e?.message || 'Erro ao carregar métricas'
    } finally {
      loading.value = false
    }
  }

  return { metrics, loading, error, load }
}
