export function normalize(val: any) {
  return String(val || '').toLowerCase()
}

export function userMatches(u: { name: any; email: any; phone: any; full_name: any }, term: any) {
  const t = normalize(term)
  if (!t) return true
  const name = normalize(u?.name)
  const email = normalize(u?.email)
  const phone = normalize(u?.phone)
  const full = normalize(u?.full_name)
  return name.includes(t) || email.includes(t) || phone.includes(t) || full.includes(t)
}

export function scopeByBusiness(users: any[], businessId: any) {
  if (!businessId) return users
  return users.filter((u: { business_id: null }) => u?.business_id == null || u?.business_id === businessId)
}

export function filterUsers(users: any[], term: any) {
  if (!term) return users
  return users.filter((u: any) => userMatches(u, term))
}
