import type { Lookup, LookupOption } from './domain/model'
import { logger } from '@/utils/logger'

export function toOptions(rows: Lookup[], idMode: 'id' | 'value' = 'id'): LookupOption[] {
  return (rows || []).map(r => {
    // Lazy import i18n para evitar problemas de inicialização circular
    let label = r.label
    try {
      const { i18n } = require('@/i18n')
      if (i18n?.global?.t) {
        const key = `lookups.${r.type}.${r.value}` as any
        const t = (i18n.global as any).t(key)
        label = typeof t === 'string' && t !== key ? t : r.label
      }
    } catch (e) {
      // Se i18n não estiver disponível, usa o label original
      logger.debug('[toOptions] i18n not available, using original label')
    }
    return {
      id: r.lookup_id,
      value: idMode === 'id' ? r.lookup_id : r.value,
      label,
      color: r.color_hex || null
    }
  })
}
