function norm(v: any) { return String(v ?? '').trim().toLowerCase() }
export function transactionMatches(e: any, term: string) {
  const t = norm(term)
  const method = norm(e?.payment_method)
  const status = norm(e?.status)
  return method.includes(t) || status.includes(t)
}
export function scopeByBusiness(arr: any[], businessId: number){
  if (!businessId) return arr
  return arr.filter(e => (e?.business_id == null) || e?.business_id === businessId)
}

