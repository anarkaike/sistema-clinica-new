import type { Lookup, LookupOption } from './domain/model'
import { i18n } from '../../i18n'

export function toOptions(rows: Lookup[], idMode: 'id' | 'value' = 'id'): LookupOption[] {
  return (rows || []).map(r => {
    const key = `lookups.${r.type}.${r.value}` as any
    const t = (i18n.global as any).t(key)
    const label = typeof t === 'string' && t !== key ? t : r.label
    return {
      id: r.lookup_id,
      value: idMode === 'id' ? r.lookup_id : r.value,
      label,
      color: r.color_hex || null
    }
  })
}
