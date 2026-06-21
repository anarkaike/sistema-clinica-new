import { apiKeysKeys } from './keys'
import {
  listApiKeys,
  listApiKeysNoCache,
  getApiKeyById,
  createApiKey,
  updateApiKey,
  removeApiKey,
  syncDelta
} from './api'
import { useApiKeysCatalog } from '../catalog/apiKeys.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { normalizeText } from '@utils/text'
import type { ApiKey } from '../domain/model'

const q = createEntityQueries<ApiKey>({
  keys: apiKeysKeys,
  api: {
    list: async (p: any) => {
      const { api_keys, meta } = await listApiKeys(p)
      return { items: api_keys, meta }
    },
    listNoCache: async (p: any) => {
      const { api_keys, meta } = await listApiKeysNoCache(p)
      return { items: api_keys, meta }
    },
    getById: getApiKeyById,
    create: createApiKey,
    update: updateApiKey,
    remove: removeApiKey,
    syncDelta
  },
  useCatalog: useApiKeysCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalizeText(term)
    const name = normalizeText(e?.name)
    return name.includes(t)
  }
})

export const useListApiKeys = q.useList
export const useApiKeyById = q.useById
export const useCreateApiKey = q.useCreate
export const useUpdateApiKey = q.useUpdate
export const useRemoveApiKey = q.useRemove
export const useApiKeysSyncDelta = q.useSyncDelta
export const resyncStaleApiKeys = q.resyncStale

