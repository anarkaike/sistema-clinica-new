import { computed, type ComputedRef } from 'vue'
import { useLookupsByType } from '../../../modules/lookups/data/queries'
import type { FilterProvider } from '../types/FilterProvider'
import type { FilterOption } from '../types/FilterCategory'

/**
 * Provider para filtros baseados em lookups
 * 
 * Adapta lookups do sistema para o formato padrão de filtros
 */
export class LookupFilterProvider implements FilterProvider {
  private lookupType: string
  private lookupQuery: ReturnType<typeof useLookupsByType>
  private idMode: 'id' | 'value'

  constructor(lookupType: string, options: { idMode?: 'id' | 'value' } = {}) {
    this.lookupType = lookupType
    this.idMode = options.idMode || 'value'

    this.lookupQuery = useLookupsByType(lookupType, {
      onlyActive: true,
      sort: 'display_order',
      idMode: this.idMode
    })
  }

  /**
   * Busca opções de forma assíncrona
   */
  async getOptions(): Promise<FilterOption[]> {
    const data = this.lookupQuery.data?.value || []
    return Array.isArray(data) ? data : []
  }

  /**
   * Busca opções de forma reativa (computed)
   */
  getOptionsReactive(): ComputedRef<FilterOption[]> {
    return computed(() => {
      // useQuery retorna { data: Ref<...> }, então acessamos .value para obter o valor reativo
      // O padrão usado no código original é: (data as any)?.value || data || []
      const queryData = this.lookupQuery.data
      const rawOptions = (queryData as any)?.value || queryData || []
      const options = Array.isArray(rawOptions) ? rawOptions : []

      // Remove duplicatas baseado no value
      return options.filter(
        (opt: any, index: number, self: any[]) =>
          index === self.findIndex((o: any) => o.value === opt.value)
      )
    })
  }

  /**
   * Obtém o label para um valor específico
   */
  getLabel(value: any): string {
    const options = this.getOptionsReactive().value
    const option = options.find(opt => opt.value === value)
    return option?.label || String(value)
  }

  /**
   * Verifica se está carregando
   */
  isLoading(): boolean {
    return this.lookupQuery.isLoading?.value || false
  }

  /**
   * Verifica se houve erro
   */
  hasError(): boolean {
    return this.lookupQuery.isError?.value || false
  }
}

