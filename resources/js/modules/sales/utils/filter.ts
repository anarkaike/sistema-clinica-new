function norm(v: any) { return String(v ?? '').trim().toLowerCase() }

export function saleMatches(e: any, term: string) {
  const t = norm(term)
  const status = norm(e?.status)
  const notes = norm(e?.notes)
  return status.includes(t) || notes.includes(t)
}

export function scopeByBusiness(arr: any[], businessId: number){
  if (!businessId) return arr
  return arr.filter(e => (e?.business_id == null) || e?.business_id === businessId)
}

