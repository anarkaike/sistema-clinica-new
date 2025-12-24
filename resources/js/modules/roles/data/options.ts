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
export function useRoleOptions() {
  const store = useRolesCatalog(pinia)
  const { records } = storeToRefs(store)
  const auth = useAuthStore(pinia)
  
  const options = computed(() => {
    // Verifica se o usuário logado é admin-saas
    const userRole = auth.user?.role || auth.membership?.role || null
    const isAdminSaas = userRole === 'admin-saas'

    const roles = Array.from(records.value.values())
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

