export function normalize(val: any) {
  return String(val || '').toLowerCase()
}

export function userProfessionalMatches(up: any, term: any) {
  const t = normalize(term)
  if (!t) return true
  const name = normalize(up?.name)
  const email = normalize(up?.email)
  const phone = normalize(up?.phone)
  const bio = normalize(up?.bio)
  const specialization = normalize(up?.specialization)
  const license_number = normalize(up?.license_number)
  return name.includes(t) || email.includes(t) || phone.includes(t) || bio.includes(t) || specialization.includes(t) || license_number.includes(t)
}

export function scopeByBusiness(userProfessionals: any[], businessId: any) {
  if (!businessId) return userProfessionals
  return userProfessionals.filter((up: { business_id: null }) => up?.business_id == null || up?.business_id === businessId)
}

export function filterUserProfessionals(userProfessionals: any[], term: any) {
  if (!term) return userProfessionals
  return userProfessionals.filter((up: any) => userProfessionalMatches(up, term))
}