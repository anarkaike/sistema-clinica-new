import type { Lookup, LookupOption } from './domain/model'

export function toOptions(rows: Lookup[], idMode: 'id' | 'value' = 'id'): LookupOption[] {
  return (rows || []).map(r => ({
    id: r.lookup_id,
    value: idMode === 'id' ? r.lookup_id : r.value,
    label: r.label,
    color: r.color_hex || null
  }))
}
