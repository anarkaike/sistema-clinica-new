function norm(v: any) {
  return String(v ?? '').trim().toLowerCase()
}

export function appointmentMatches(e: any, term: string) {
  const t = norm(term)
  const notesPrivate = norm(e?.notes_private)
  const notesPublic = norm(e?.notes_public)
  const source = norm(e?.source)
  return notesPrivate.includes(t) || notesPublic.includes(t) || source.includes(t)
}

export function scopeByBusiness(arr: any[], businessId: number) {
  if (!businessId) {
    return arr
  }
  return arr.filter((e) => e?.business_id == null || e?.business_id === businessId)
}

