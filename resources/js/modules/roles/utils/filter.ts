import { normalizeText } from '../../../utils/text'
export function normalize(val: any) { return normalizeText(val) }
export function roleMatches(r: any, term: string) {
  const t = normalize(term); if (!t) return true
  const name = normalize(r?.role_name)
  const slug = normalize(r?.slug)
  const desc = normalize(r?.description)
  return name.includes(t) || slug.includes(t) || desc.includes(t)
}
export function scopeGlobal(items: any[], _businessId: number) {
  return items
}
