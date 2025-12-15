import { useQuery } from '@tanstack/vue-query'
import { unref } from 'vue'
import { lookupsKeys } from './keys'
import { getLookupsByType } from './api'
import { toOptions } from '../mappers'
import { useAuthStore } from '../../../stores/auth'
import { pinia } from '../../../stores'

export function useLookupsByType(type: string, opts: { onlyActive?: boolean; sort?: 'display_order' | 'label'; idMode?: 'id' | 'value'; enabled?: any } = {}) {
  return useQuery({
    queryKey: lookupsKeys.byType(type, opts),
    queryFn: async () => {
      try {
        const rows = await getLookupsByType(type, { onlyActive: opts?.onlyActive, sort: opts?.sort })
        return toOptions(rows, opts?.idMode || 'id')
      } catch (e: any) {
        const status = e?.response?.status || e?.status || 0
        if (status === 401) return []
        throw e
      }
    },
    enabled: opts?.enabled != null ? !!unref(opts.enabled) : useAuthStore(pinia).isAuthenticated,
    retry: false
  })
}
