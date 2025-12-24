import type { User, Membership } from '../domain/model'

/**
 * Obtém o business_id de um usuário através de sua membership
 * 
 * ⚠️ IMPORTANTE: Users NÃO têm business_id diretamente.
 * Use esta função para obter business_id via membership.
 * 
 * @param user Usuário com membership data
 * @returns business_id ou null se não houver membership
 */
export function getUserBusinessId(user: User | null | undefined): number | null {
  if (!user) return null
  return user.membership?.business_id ?? null
}

/**
 * Verifica se um usuário pertence a um business específico
 * 
 * @param user Usuário com membership data
 * @param businessId ID do business para verificar
 * @returns true se o usuário pertence ao business
 */
export function userBelongsToBusiness(user: User | null | undefined, businessId: number | null | undefined): boolean {
  if (!user || !businessId) return false
  return user.membership?.business_id === businessId
}

/**
 * Obtém a role do usuário em um business específico
 * 
 * @param user Usuário com membership data
 * @returns Role do usuário ou null
 */
export function getUserRole(user: User | null | undefined): { id: number; role_name: string; slug: string } | null {
  if (!user?.membership?.role) return null
  return user.membership.role
}

/**
 * Obtém o business_unit_id do usuário em um business específico
 * 
 * @param user Usuário com membership data
 * @returns business_unit_id ou null
 */
export function getUserBusinessUnitId(user: User | null | undefined): number | null {
  if (!user) return null
  return user.membership?.business_unit_id ?? null
}

/**
 * Obtém dados completos da membership do usuário
 * 
 * @param user Usuário com membership data
 * @returns Membership completa ou null
 */
export function getUserMembership(user: User | null | undefined): Membership | null {
  if (!user) return null
  return user.membership ?? null
}

