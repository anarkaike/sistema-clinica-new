import { docsKeys } from './keys'
import {
  listDocs,
  listDocsNoCache,
  getDocById,
  createDoc,
  updateDoc,
  removeDoc,
  syncDelta,
} from './api'
import { useDocsCatalog } from '../catalog/docs.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import type { Doc } from '../domain/model'

const normalizeTerm = (s: any) => String(s || '').trim().toLowerCase()

const q = createEntityQueries<Doc>({
  keys: docsKeys,
  api: {
    list: async (p: any) => {
      const { docs, meta } = await listDocs(p)
      return { items: docs, meta }
    },
    listNoCache: async (p: any) => {
      const { docs, meta } = await listDocsNoCache(p)
      return { items: docs, meta }
    },
    getById: getDocById,
    create: createDoc,
    update: updateDoc,
    remove: removeDoc,
    syncDelta
  },
  useCatalog: useDocsCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalizeTerm(term)
    const title = normalizeTerm(e?.title)
    const content = normalizeTerm(e?.content)
    const excerpt = normalizeTerm(e?.excerpt)
    return title.includes(t) || content.includes(t) || excerpt.includes(t)
  }
})

export const useListDocs = q.useList
export const useDocById = q.useById
export const useCreateDoc = q.useCreate
export const useUpdateDoc = q.useUpdate
export const useRemoveDoc = q.useRemove
export const useDocsSyncDelta = q.useSyncDelta
export const resyncStaleDocs = q.resyncStale

