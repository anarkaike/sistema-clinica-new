import { normalizeText } from '../../../utils/text'

export function normalize(val: any) {
  return normalizeText(val)
}

export function serviceCategoryMatches(c: { name?: any; description?: any }, term: any) {
  const t = normalize(term)
  if (!t) return true
  const name = normalize(c?.name)
  const description = normalize(c?.description)
  return name.includes(t) || description.includes(t)
}

export function scopeByBusiness(items: any[], businessId: any) {
  if (!businessId) return items
  return items.filter((c: { business_id: null }) => c?.business_id == null || c?.business_id === businessId)
}

export function scopeByBusinessUnit(items: any[], businessId: any, businessUnitId?: any) {
  if (!businessId) return items
  let filtered = items.filter((c: { business_id: null }) => c?.business_id == null || c?.business_id === businessId)
  
  if (businessUnitId) {
    filtered = filtered.filter((c: { business_unit_id: null }) => 
      c?.business_unit_id == null || c?.business_unit_id === businessUnitId
    )
  }
  
  return filtered
}

