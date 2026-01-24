import { computed, type Ref } from 'vue'
import { useRolesCatalog } from '../catalog/roles.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useAuthStore } from '@stores/auth'
import type { Role } from '../domain/model'

/**
 * Retorna as opções de roles formatadas para uso em filtros/selects
 * Roles são globais (não multi-tenant), então não precisa de business_id
 * Filtra roles admin-saas se o usuário não for admin-saas
 */
export function useFilteredRoles() {
  const store = useRolesCatalog(pinia)
  const { records } = storeToRefs(store)
  const auth = useAuthStore(pinia)

  return computed(() => {
    // Verifica se o usuário logado é admin-saas
    const userRole = auth.user?.role || auth.membership?.role || null
    const isAdminSaas = userRole === 'admin-saas'

    const roles = Array.from(records.value.values())
    return roles
      .filter((role: Role) => {
        // Filtra roles admin-saas se o usuário não for admin-saas
        // Verifica explicitamente por 1, true ou '1' ou pelo slug
        const isRoleAdminSaas = role.is_admin_saas === true || String(role.is_admin_saas) === '1' || role.slug === 'admin-saas'
        if (!isAdminSaas && isRoleAdminSaas) {
          return false
        }
        return role.slug && role.role_name
      })
      .sort((a, b) => a.role_name.localeCompare(b.role_name))
  })
}

/**
 * Retorna as opções de roles formatadas para uso em filtros/selects
 * Roles são globais (não multi-tenant), então não precisa de business_id
 * Filtra roles admin-saas se o usuário não for admin-saas
 */
export function useRoleOptions() {
  const filteredRoles = useFilteredRoles()
  
  const options = computed(() => {
    return filteredRoles.value
      .map((role: Role) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id,
        description: role.description
      }))
  })
  
  return { options }
}

/**
 * Retorna as opções de roles de forma assíncrona
 * Útil quando você precisa garantir que os dados estão carregados
 * Filtra roles admin-saas se o usuário não for admin-saas
 */
export async function getRoleOptions(): Promise<Array<{ value: string; label: string; id: number; description?: string | null }>> {
  const store = useRolesCatalog(pinia)
  const auth = useAuthStore(pinia)
  
  // Verifica se o usuário logado é admin-saas
  const userRole = auth.user?.role || auth.membership?.role || null
  const isAdminSaas = userRole === 'admin-saas'
  
  const roles = Array.from(store.records.values())
  
  return roles
    .filter((role: Role) => {
      // Filtra roles admin-saas se o usuário não for admin-saas
      if (!isAdminSaas && role.is_admin_saas) {
        return false
      }
      return role.slug && role.role_name
    })
    .map((role: Role) => ({
      value: role.slug,
      label: role.role_name,
      id: role.id,
      description: role.description
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
}
