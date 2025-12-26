import { useEntityFieldOptions } from '@modules/lookups/data/entityQueries'
import { getEntityFieldOptions } from '@modules/lookups/entity'
import { computed } from 'vue'

/**
 * Busca opções de status de venda de forma assíncrona
 * Filtrado por entidade 'sales' e campo 'status'
 */
export async function getSaleStatusOptions(idMode: 'id' | 'value' = 'id') {
  return await getEntityFieldOptions('sales', 'status', idMode)
}

/**
 * Hook reativo para buscar opções de status de venda
 * Filtrado por entidade 'sales' e campo 'status'
 * Retorna um objeto com data, isLoading, etc. do vue-query
 * Remove duplicatas baseado no value quando idMode é 'value'
 */
export function useSaleStatusOptions(idMode: 'id' | 'value' = 'id') {
  const query = useEntityFieldOptions('sales', 'status', { idMode })
  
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
