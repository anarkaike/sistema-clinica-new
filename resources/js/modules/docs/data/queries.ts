import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed } from 'vue'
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
import { pinia } from '@/stores'

export function useListDocs(
  businessId: number,
  params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }
) {
  const store = useDocsCatalog(pinia)
  const queryKey = docsKeys.list(businessId, params)

  return useQuery({
    queryKey,
    queryFn: async () => {
      const result = await listDocs({ business_id: businessId, ...params })
      // Atualizar catálogo
      result.docs.forEach((doc: any) => {
        store.upsert(doc)
      })
      // Atualizar índice
      store.setIndex(queryKey, {
        ids: result.docs.map((d: any) => d.id),
        meta: result.meta,
        lastSyncAt: Date.now(),
      })
      return result
    },
    placeholderData: (previousData) => {
      if (!previousData) {
        const index = store.getIndex(queryKey)
        if (index) {
          const docs = index.ids.map((id) => store.byId.get(id)).filter(Boolean)
          return { docs, meta: index.meta }
        }
      }
      return previousData
    },
  })
}

export function useListDocsNoCache(
  businessId: number,
  params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }
) {
  const store = useDocsCatalog(pinia)
  const queryKey = docsKeys.list(businessId, params)

  return useQuery({
    queryKey,
    queryFn: async () => {
      const result = await listDocsNoCache({ business_id: businessId, ...params })
      result.docs.forEach((doc: any) => {
        store.upsert(doc)
      })
      store.setIndex(queryKey, {
        ids: result.docs.map((d: any) => d.id),
        meta: result.meta,
        lastSyncAt: Date.now(),
      })
      return result
    },
  })
}

export function useDocById(businessId: number, id: number) {
  const store = useDocsCatalog(pinia)
  const queryKey = docsKeys.byId(businessId, id)

  return useQuery({
    queryKey,
    queryFn: async () => {
      const doc = await getDocById(businessId, id)
      store.upsert(doc)
      return doc
    },
    placeholderData: () => {
      const doc = store.byId.get(id)
      return doc || undefined
    },
  })
}

export function useCreateDoc() {
  const queryClient = useQueryClient()
  const store = useDocsCatalog(pinia)

  return useMutation({
    mutationFn: createDoc,
    onSuccess: (data) => {
      store.upsert(data)
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ['business', data.business_id, 'docs'] })
    },
  })
}

export function useUpdateDoc() {
  const queryClient = useQueryClient()
  const store = useDocsCatalog(pinia)

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: any }) => updateDoc(id, payload),
    onSuccess: (data) => {
      store.upsert(data)
      queryClient.invalidateQueries({ queryKey: ['business', data.business_id, 'docs'] })
    },
  })
}

export function useRemoveDoc() {
  const queryClient = useQueryClient()
  const store = useDocsCatalog(pinia)

  return useMutation({
    mutationFn: removeDoc,
    onSuccess: (data, id) => {
      store.remove(id)
      queryClient.invalidateQueries({ queryKey: ['business'] })
    },
  })
}

export function useSyncDocsDelta(businessId: number, params: { updated_since?: string; exclude_ids?: number[] }) {
  const store = useDocsCatalog(pinia)
  const queryKey = docsKeys.sync(businessId, params)

  return useQuery({
    queryKey,
    queryFn: async () => {
      const result = await syncDelta({ business_id: businessId, ...params })
      // Atualizar catálogo
      result.changed?.forEach((doc: any) => {
        store.upsert(doc)
      })
      result.deleted?.forEach((item: any) => {
        store.remove(item.id)
      })
      return result
    },
  })
}

