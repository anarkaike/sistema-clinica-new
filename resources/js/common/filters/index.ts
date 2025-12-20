/**
 * Sistema de Filtros - Ponto de entrada principal
 * 
 * Exporta todas as funcionalidades do sistema de filtros
 */

// Types
export type { FilterCategory, FilterCategoryConfig, FilterOption } from './types/FilterCategory'
export type { FilterProvider } from './types/FilterProvider'

// Providers
export { RoleFilterProvider } from './providers/RoleFilterProvider'
export { LookupFilterProvider } from './providers/LookupFilterProvider'

// Registry
export { FilterProviderRegistry } from './registry/FilterProviderRegistry'

// Factory
export { FilterCategoryFactory } from './factory/FilterCategoryFactory'

