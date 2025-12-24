import { normalizeText } from '@utils/text'

export function normalize(val: any) {
  return normalizeText(val)
}

export function servicePackageMatches(sp: any, term: string): boolean {
  const t = normalize(term)
  if (!t) {
    return true
  }
  const name = normalize(sp?.name)
  const desc = normalize(sp?.description)
  return name.includes(t) || desc.includes(t)
}

export function scopeByBusiness(items: any[], businessId: number): any[] {
  if (!businessId) {
    return items
  }
  return items.filter((sp) => sp?.business_id == null || sp?.business_id === businessId)
}

/**
 * Transforma os filtros do frontend para o formato esperado pelo backend
 * Mapeia o valor do lookup de status ('active'/'inactive') para is_active (boolean)
 */
export function transformServicePackageFilters(filters: Record<string, any>): Record<string, any> {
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
 * Aplica filtros localmente em uma lista de pacotes de serviços
 */
export function applyServicePackageFilters(servicePackages: any[], filters: Record<string, any>): any[] {
  let filtered = [...servicePackages]

  // Aplica filtro de status (mapeia lookup value para is_active)
  if (filters.status !== undefined && filters.status !== null && filters.status !== '') {
    const statusValue = String(filters.status).toLowerCase()
    const isActive = statusValue === 'active'
    filtered = filtered.filter((sp) => sp?.is_active === isActive)
  }

  // Aplica outros filtros conforme necessário
  // Exemplo: filtro de unidade de negócio, data de criação, etc.

  return filtered
}

