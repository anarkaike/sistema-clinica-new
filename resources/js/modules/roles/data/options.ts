import { computed, type Ref } from 'vue'
import { useRolesCatalog } from '../catalog/roles.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import type { Role } from '../domain/model'

/**
 * Retorna as opções de roles formatadas para uso em filtros/selects
 * Roles são globais (não multi-tenant), então não precisa de business_id
 */
export function useRoleOptions() {
  const store = useRolesCatalog(pinia)
  const { records } = storeToRefs(store)
  
  const options = computed(() => {
    const roles = Array.from(records.value.values())
    return roles
      .filter((role: Role) => role.slug && role.role_name)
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
 */
export async function getRoleOptions(): Promise<Array<{ value: string; label: string; id: number; description?: string | null }>> {
  const store = useRolesCatalog(pinia)
  const roles = Array.from(store.records.values())
  
  return roles
    .filter((role: Role) => role.slug && role.role_name)
    .map((role: Role) => ({
      value: role.slug,
      label: role.role_name,
      id: role.id,
      description: role.description
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
}

