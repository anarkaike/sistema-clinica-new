import type { ComputedRef } from 'vue'

/**
 * Opção de filtro padrão
 */
export interface FilterOption {
  value: any
  label: string
  icon?: string
  count?: number
  description?: string | null
  id?: number
}

/**
 * Período pré-definido de data
 */
export interface PredefinedPeriod {
  key: string
  label: string
  hint?: string
  startDate: string // YYYY-MM-DD
  endDate: string // YYYY-MM-DD
}

/**
 * Categoria de filtro completa
 */
export interface FilterCategory {
  key: string
  label: string
  title?: string
  icon?: string
  type: 'options' | 'date' | 'time' | 'period' | 'hours' | 'time_range' | 'summary'
  selection?: 'single' | 'multiple'
  searchable?: boolean
  searchPlaceholder?: string
  options?: FilterOption[]
  predefinedPeriods?: PredefinedPeriod[]
  field?: string
  valueMapper?: (item: any) => any
}

/**
 * Configuração para criar uma categoria de filtro
 */
export interface FilterCategoryConfig {
  key: string
  label?: string
  title?: string
  icon?: string
  field?: string
  selection?: 'single' | 'multiple'
  searchable?: boolean
  searchPlaceholder?: string
  valueMapper?: (item: any) => any
  // Configurações específicas por tipo
  lookupType?: string
  providerKey?: string
  staticOptions?: FilterOption[]
}

