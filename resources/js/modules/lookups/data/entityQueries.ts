import { useQuery } from '@tanstack/vue-query'
import { unref } from 'vue'
import { lookupsKeys } from './keys'
import { getEntityFieldOptions } from '../entity'
import { useAuthStore } from '../../../stores/auth'
import { pinia } from '../../../stores'

export function useEntityFieldOptions(entity: string, field: string, opts: { idMode?: 'id' | 'value'; enabled?: any } = {}) {
  return useQuery({
    queryKey: lookupsKeys.byEntityField(entity, field, opts),
    queryFn: async () => {
      try {
        return await getEntityFieldOptions(entity, field, opts?.idMode || 'id')
      } catch (e: any) {
        const status = e?.response?.status || e?.status || 0
        if (status === 401) return []
        throw e
      }
    },
    enabled: opts?.enabled != null ? !!unref(opts.enabled as any) : useAuthStore(pinia).isAuthenticated,
    retry: false
  })
}
