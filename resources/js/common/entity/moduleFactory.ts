import { createEntityKeys, keyToString } from '../../utils/keys'
import { createEntityApi } from '../api/entityApiFactory'
import { createEntityQueries } from '../queries/entityQueriesFactory'
import { createCatalogStore } from '../catalog/catalogFactory'
import { createSelectors } from '../catalog/selectorsFactory'

function normalizeTerm(s: any) { return String(s || '').trim().toLowerCase() }

export function createEntityModule(entity: string) {
  const keys = createEntityKeys(entity)
  const useCatalog = createCatalogStore<any>(entity, `catalog.${entity}`, keyToString)
  const api = createEntityApi({
    basePath: `/v1/${entity.replace(/_/g, '-')}`,
    syncPath: `/v1/${entity.replace(/_/g, '-')}/sync`,
    normalizeListItem: (e: any, business_id: number) => ({ id: e?.id, business_id, ...e }),
    normalizeById: (e: any, business_id: number) => ({ id: e?.id, business_id, ...e })
  })
  const queries = createEntityQueries<any>({
    keys,
    api: {
      list: async (p: any) => {
        const { items, meta } = await api.list(p)
        return { items, meta }
      },
      listNoCache: async (p: any) => {
        const { items, meta } = await api.listNoCache(p)
        return { items, meta }
      },
      getById: api.getById,
      create: api.create,
      update: api.update,
      remove: api.remove,
      syncDelta: api.syncDelta
    },
    useCatalog,
    placeholderFilter: (e: any, term: string) => {
      const t = normalizeTerm(term)
      for (const k of Object.keys(e || {})) {
        const v = normalizeTerm((e as any)[k])
        if (v && v.includes && v.includes(t)) return true
      }
      return false
    }
  })
  const selectors = createSelectors<any>(() => useCatalog(), keys, keyToString)
  return { keys, useCatalog, api, queries, selectors }
}
