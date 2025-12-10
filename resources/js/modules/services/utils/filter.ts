export function normalize(val) {
  const s = String(val || '').toLowerCase()
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}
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
