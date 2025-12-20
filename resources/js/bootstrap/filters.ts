import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { pinia } from '../stores'
import { FilterProviderRegistry } from '../common/filters/registry/FilterProviderRegistry'
import { RoleFilterProvider } from '../common/filters/providers/RoleFilterProvider'

/**
 * Inicializa e registra os providers de filtros padrão
 * 
 * Este arquivo deve ser importado no bootstrap da aplicação
 * para garantir que os providers estejam disponíveis globalmente
 */
export function initializeFilters(): void {
  // Registra o provider de perfis de usuários (roles)
  // Este provider será usado em múltiplas páginas (Services, Users, etc.)
  FilterProviderRegistry.registerWithBusinessId('user_profile', (businessId) => {
    return new RoleFilterProvider(businessId)
  })
}

// Inicializa automaticamente quando o módulo é carregado
initializeFilters()

