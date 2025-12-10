import { useQuery } from '@tanstack/vue-query'
import { lookupsKeys } from './keys'
import { getEntityFieldOptions } from '../entity'

export function useEntityFieldOptions(entity: string, field: string, opts: { idMode?: 'id' | 'value' } = {}) {
  return useQuery({
    queryKey: lookupsKeys.byEntityField(entity, field, opts),
    queryFn: async () => await getEntityFieldOptions(entity, field, opts?.idMode || 'id')
  })
}
