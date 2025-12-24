import { normalizeText } from '@utils/text'

function norm(v: any) {
  return normalizeText(v)
}

const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']

export function businessUnitHourMatches(e: any, term: string) {
  const t = norm(term)
  const dayName = dayNames[e?.day_of_week] || ''
  const openingTime = norm(e?.opening_time)
  const closingTime = norm(e?.closing_time)
  return norm(dayName).includes(t) || openingTime.includes(t) || closingTime.includes(t)
}

export function scopeByBusinessUnit(arr: any[], businessUnitId: number) {
  if (!businessUnitId) {
    return arr
  }
  return arr.filter((e) => e?.business_unit_id == null || e?.business_unit_id === businessUnitId)
}


