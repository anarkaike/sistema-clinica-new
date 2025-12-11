function norm(v: any) { return String(v ?? '').trim().toLowerCase() }
export function saleItemMatches(e: any, term: string) {
  const t = norm(term)
  const qty = String(e?.quantity ?? '').toLowerCase()
  const price = String(e?.unit_price ?? '').toLowerCase()
  return qty.includes(t) || price.includes(t)
}
export function scopeByBusiness(arr: any[], businessId: number){
  if (!businessId) return arr
  return arr.filter(e => (e?.business_id == null) || e?.business_id === businessId)
}

