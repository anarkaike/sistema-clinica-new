import { useQuery } from '@tanstack/vue-query'
import { lookupsKeys } from './keys'
import { getLookupsByType } from './api'
import { toOptions } from '../mappers'

export function useLookupsByType(type: string, opts: { onlyActive?: boolean; sort?: 'display_order' | 'label'; idMode?: 'id' | 'value' } = {}) {
  return useQuery({
    queryKey: lookupsKeys.byType(type, opts),
    queryFn: async () => {
      const rows = await getLookupsByType(type, { onlyActive: opts?.onlyActive, sort: opts?.sort })
      return toOptions(rows, opts?.idMode || 'id')
    }
  })
}
