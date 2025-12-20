import { normalizeText } from '../../../utils/text'
export function normalize(val) { return normalizeText(val) }
export function serviceMatches(s, term) {
  const t = normalize(term); if (!t) return true
  const name = normalize(s?.name)
  const code = normalize(s?.code)
  const desc = normalize(s?.description)
  return name.includes(t) || code.includes(t) || desc.includes(t)
}
export function scopeByBusiness(items, businessId) {
  if (!businessId) return items
  return items.filter(s => s?.business_id == null || s?.business_id === businessId)
}

/**
 * Transforma os filtros do frontend para o formato esperado pelo backend
 * Mapeia o valor do lookup de status ('active'/'inactive') para is_active (boolean)
 */
export function transformServiceFilters(filters: Record<string, any>): Record<string, any> {
  const transformed = { ...filters }
  
  // Mapeia o filtro de status (lookup value) para is_active (boolean)
  if ('status' in transformed && transformed.status !== undefined && transformed.status !== null && transformed.status !== '') {
    const statusValue = String(transformed.status).toLowerCase()
    transformed.is_active = statusValue === 'active'
    delete transformed.status
  }
  
  return transformed
}

/**
 * Aplica filtros localmente em uma lista de serviços
 */
export function applyServiceFilters(services: any[], filters: Record<string, any>): any[] {
  let filtered = [...services]
  
  // Aplica filtro de status (mapeia lookup value para is_active)
  if (filters.status !== undefined && filters.status !== null && filters.status !== '') {
    const statusValue = String(filters.status).toLowerCase()
    const isActive = statusValue === 'active'
    filtered = filtered.filter(s => s?.is_active === isActive)
  }
  
  // Aplica outros filtros conforme necessário
  // Exemplo: filtro de perfil, data de criação, etc.
  
  return filtered
}
