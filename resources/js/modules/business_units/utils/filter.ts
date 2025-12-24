import { normalizeText } from '@utils/text'

function norm(v: any) {
  return normalizeText(v)
}

export function businessUnitMatches(e: any, term: string) {
  const t = norm(term)
  const name = norm(e?.name)
  const description = norm(e?.description)
  const address = norm(e?.address)
  const phone = norm(e?.phone)
  const email = norm(e?.email)
  return name.includes(t) || description.includes(t) || address.includes(t) || phone.includes(t) || email.includes(t)
}

export function scopeByBusiness(arr: any[], businessId: number) {
  if (!businessId) {
    return arr
  }
  return arr.filter((e) => e?.business_id == null || e?.business_id === businessId)
}


