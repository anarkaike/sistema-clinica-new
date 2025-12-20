import { useEntityFieldOptions } from '../../lookups/data/entityQueries'
import { getEntityFieldOptions } from '../../lookups/entity'
import { computed, watch, type ComputedRef } from 'vue'
import { autoModules } from '../../auto/entities'

/**
 * Busca opções de status de serviço de forma assíncrona
 * Filtrado por entidade 'services' e campo 'status'
 */
export async function getServiceStatusOptions(idMode: 'id' | 'value' = 'id') {
  return await getEntityFieldOptions('services', 'status', idMode)
}

/**
 * Hook reativo para buscar opções de status de serviço
 * Filtrado por entidade 'services' e campo 'status'
 * Retorna um objeto com data, isLoading, etc. do vue-query
 * Remove duplicatas baseado no value quando idMode é 'value'
 */
export function useServiceStatusOptions(idMode: 'id' | 'value' = 'id') {
  const query = useEntityFieldOptions('services', 'status', { idMode })
  
  // Remove duplicatas quando idMode é 'value' para evitar opções repetidas
  const deduplicatedData = computed(() => {
    const queryData = query.data as any
    const options = queryData?.value || queryData || []
    if (!Array.isArray(options)) {
      return []
    }
    
    if (idMode === 'value') {
      // Remove duplicatas baseado no value
      return options.filter(
        (opt: any, index: number, self: any[]) =>
          index === self.findIndex((o: any) => o.value === opt.value)
      )
    }
    return options
  })
  
  return {
    ...query,
    data: deduplicatedData
  }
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
