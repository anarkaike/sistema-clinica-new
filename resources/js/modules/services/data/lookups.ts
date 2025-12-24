import { useEntityFieldOptions } from '@modules/lookups/data/entityQueries'
import { getEntityFieldOptions } from '@modules/lookups/entity'
import { computed, type ComputedRef } from 'vue'
import { useListServiceCategories } from '@modules/service_categories/data/queries'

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
    // query.data já é um Ref, então query.data.value é o valor retornado pela queryFn
    const rawData = query.data?.value
    const options = rawData || []
    if (!Array.isArray(options)) {
      return []
    }
    
    if (idMode === 'value') {
      // Remove duplicatas baseado no value
      const filtered = options.filter(
        (opt: any, index: number, self: any[]) =>
          index === self.findIndex((o: any) => o.value === opt.value)
      )
      return filtered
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
  const paramsValue = computed(() => ({ page: 1, per_page: 100, filters: { is_active: true } }))

  // useList precisa receber valores diretos (números/objetos), não refs
  // Como estamos usando computed, precisamos acessar .value para obter o valor atual
  // O vue-query reage porque o queryKey computed dentro do useList inclui o businessId
  // Mas como passamos um número direto, precisamos garantir que a query seja recriada
  // quando o businessId mudar. Isso é feito através do queryKey que muda quando businessId muda.
  const query = useListServiceCategories(
    businessIdValue.value,
    paramsValue.value
  )

  const options = computed(() => {
    const data = query.data?.value
    const categories = data?.rows || []
    
    const mapped = categories.map((cat: any) => {
      const id = cat.service_categorie_id || cat.id
      return {
        id,
        value: id,
        label: cat.name || ''
      }
    })
    return mapped
  })

  return {
    ...query,
    options
  }
}
