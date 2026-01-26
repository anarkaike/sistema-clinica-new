import type { User } from '../domain/model'
import dayjs from 'dayjs'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { logger } from '@/utils/logger'

export function normalize(val: any) {
  return String(val || '').toLowerCase()
}

export function userMatches(u: User, term: string) {
  const t = normalize(term)
  if (!t) return true
  const name = normalize(u?.name)
  const email = normalize(u?.email)
  const phone = normalize(u?.phone)
  const full = normalize(u?.full_name)
  return name.includes(t) || email.includes(t) || phone.includes(t) || full.includes(t)
}

/**
 * Filtra usuários por business_id usando dados de membership
 * 
 * ⚠️ IMPORTANTE: Users NÃO têm business_id diretamente.
 * O relacionamento é via memberships. Esta função filtra usando
 * membership.business_id quando disponível.
 * 
 * Também filtra usuários admin-saas: usuários não admin-saas não veem
 * outros usuários admin-saas.
 * 
 * @param users Array de usuários (com membership data se disponível)
 * @param businessId ID do business para filtrar
 * @returns Array de usuários filtrados
 */
export function scopeByBusiness(users: User[], businessId: number | null | undefined): User[] {
  if (!businessId) return users

  try {
    const auth = useAuthStore(pinia)

    // Verifica se o usuário logado é admin-saas
    const userRole = auth.user?.role || auth.membership?.role || null
    const isAdminSaas = userRole === 'admin-saas'

    return users.filter((u: User) => {
      // Filtra por business_id via membership
      let belongsToBusiness = false
      if (u.membership?.business_id) {
        belongsToBusiness = u.membership.business_id === businessId
      } else {
        // Se não tem membership data, assume que a API já filtrou corretamente
        // (a API usa forBusiness scope que filtra via memberships)
        belongsToBusiness = true
      }

      if (!belongsToBusiness) return false

      // Filtra usuários admin-saas: usuários não admin-saas não veem outros usuários admin-saas
      if (!isAdminSaas) {
        // Verifica se o usuário tem role admin-saas através da membership
        const userMembershipRoleSlug = u.membership?.role?.slug
        if (userMembershipRoleSlug === 'admin-saas') {
          return false
        }

        // Também verifica se o role tem is_admin_saas = true
        const roleIsAdminSaas = u.membership?.role?.is_admin_saas
        if (roleIsAdminSaas === true) {
          return false
        }
      }

      return true
    })
  } catch (e) {
    logger.error('[scopeByBusiness] Error filtering users:', e)
    return users
  }
}

export function filterUsers(users: any[], term: any) {
  if (!term) return users
  return users.filter((u: any) => userMatches(u, term))
}

/**
 * Verifica se um usuário corresponde aos filtros aplicados
 * @param user Usuário a verificar
 * @param filters Objeto com filtros { status: ['active'], perfil: ['admin'], ... }
 * @returns true se o usuário corresponde a todos os filtros
 */
export function userMatchesFilters(user: User, filters: Record<string, any>): boolean {
  if (!filters || Object.keys(filters).length === 0) return true

  // Filtro de status (via membership ou is_active como fallback)
  if (filters.status && Array.isArray(filters.status) && filters.status.length > 0) {
    // Primeiro tenta membership.status
    let userStatus = user?.membership?.status
    // Fallback: usa is_active para determinar
    if (!userStatus) {
      userStatus = user?.is_active === true ? 'active' : (user?.is_active === false ? 'inactive' : 'active')
    }
    if (!filters.status.includes(userStatus)) {
      return false
    }
  }

  // Filtro de perfil/role (via membership.role.slug)
  const roleFilter = Array.isArray(filters.perfil) && filters.perfil.length > 0
    ? filters.perfil
    : (Array.isArray(filters.role) && filters.role.length > 0 ? filters.role : [])
  if (roleFilter.length > 0) {
    const userRole = user?.membership?.role?.slug || user?.role
    if (!userRole || !roleFilter.includes(userRole)) {
      return false
    }
  }

  const periodFilter = Array.isArray(filters.created_at) && filters.created_at.length === 2
    ? filters.created_at
    : (Array.isArray(filters.criado_em) && filters.criado_em.length === 2 ? filters.criado_em : null)
  if (periodFilter) {
    const [start, end] = periodFilter
    const raw = user?.created_at
    if (!raw || !start || !end) return false
    const d = dayjs(String(raw).slice(0, 10))
    if (!d.isValid()) return false
    const s = dayjs(start, 'YYYY-MM-DD', true)
    const e = dayjs(end, 'YYYY-MM-DD', true)
    if (!s.isValid() || !e.isValid()) return false
    const inStart = d.isSame(s, 'day') || d.isAfter(s, 'day')
    const inEnd = d.isSame(e, 'day') || d.isBefore(e, 'day')
    if (!inStart || !inEnd) return false
  }

  return true
}
