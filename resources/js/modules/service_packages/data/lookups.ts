import { useEntityFieldOptions } from '@modules/lookups/data/entityQueries'
import { computed } from 'vue'

/**
 * Hook reativo para buscar opções de status de pacote de serviço
 * Filtrado por entidade 'service_packages' e campo 'status'
 * Retorna um objeto com data, isLoading, etc. do vue-query
 * Remove duplicatas baseado no value quando idMode é 'value'
 */
export function useServicePackageStatusOptions(idMode: 'id' | 'value' = 'id') {
  const query = useEntityFieldOptions('service_packages', 'status', { idMode })
  
  // Remove duplicatas quando idMode é 'value' para evitar opções repetidas
  const deduplicatedData = computed(() => {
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

