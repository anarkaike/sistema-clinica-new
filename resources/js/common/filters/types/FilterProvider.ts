import type { ComputedRef } from 'vue'
import type { FilterOption } from './FilterCategory'

/**
 * Interface base para providers de filtros
 * Adapta diferentes fontes de dados para o formato padrão de filtros
 */
export interface FilterProvider {
  /**
   * Busca opções de forma assíncrona
   */
  getOptions(): Promise<FilterOption[]>

  /**
   * Busca opções de forma reativa (computed)
   */
  getOptionsReactive(): ComputedRef<FilterOption[]>

  /**
   * Obtém o label para um valor específico
   */
  getLabel(value: any): string

  /**
   * Obtém o ícone (se aplicável)
   */
  getIcon?(): string

  /**
   * Verifica se está carregando
   */
  isLoading?(): boolean

  /**
   * Verifica se houve erro
   */
  hasError?(): boolean
}

