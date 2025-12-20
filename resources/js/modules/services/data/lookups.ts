import { useLookupsByType } from '../../lookups/data/queries'
import { getLookupsByType } from '../../lookups/data/api'
import { toOptions } from '../../lookups/mappers'
import { computed, watch, type ComputedRef } from 'vue'
import { autoModules } from '../../auto/entities'

/**
 * Busca opções de status de serviço de forma assíncrona
 */
export async function getServiceStatusOptions(idMode: 'id' | 'value' = 'id') {
  const rows = await getLookupsByType('service_status', { onlyActive: true, sort: 'display_order' })
  return toOptions(rows, idMode)
}

/**
 * Hook reativo para buscar opções de status de serviço
 * Retorna um objeto com data, isLoading, etc. do vue-query
 */
export function useServiceStatusOptions(idMode: 'id' | 'value' = 'id') {
  return useLookupsByType('service_status', { onlyActive: true, sort: 'display_order', idMode })
}

/**
 * Hook reativo para buscar categorias de serviço
 * Retorna opções formatadas para uso em selects
 */
export function useServiceCategoryOptions(businessId: ComputedRef<number> | number) {
  const businessIdValue = computed(() => typeof businessId === 'number' ? businessId : businessId.value)
  const params = computed(() => ({ page: 1, per_page: 100, filters: { is_active: true } }))

  // useList precisa de um número, mas precisamos reagir a mudanças do businessId
  // O vue-query já trata isso através do queryKey que inclui businessId
  // Mas precisamos garantir que quando businessId muda, a query seja refeita
  const query = autoModules.service_categories.queries.useList(businessIdValue.value, params.value)

  // Watch para refetch quando businessId mudar
  watch(businessIdValue, () => {
    if (query.refetch) {
      query.refetch()
    }
  }, { immediate: false })

  const options = computed(() => {
    const categories = query.data?.value?.rows || []
    return categories.map((cat: any) => ({
      id: cat.service_categorie_id || cat.id,
      value: cat.service_categorie_id || cat.id,
      label: cat.name || ''
    }))
  })

  return {
    ...query,
    options
  }
}
