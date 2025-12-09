import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { experimental_createQueryPersister } from '@tanstack/query-persist-client-core'
import { createStore, get, set, del } from 'idb-keyval'

const idbStore = createStore('tanstack-query', 'cache')

const storage = {
  getItem: async (key: string) => await get(key, idbStore),
  setItem: async (key: string, value: unknown) => await set(key, value, idbStore),
  removeItem: async (key: string) => await del(key, idbStore)
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      retry: 2
    }
  }
})

export function setupVueQuery(app: import('vue').App, fingerprint: string) {
  const persister = experimental_createQueryPersister({
    storage,
    maxAge: 24 * 60 * 60 * 1000,
    key: `tanstack:${fingerprint}:v1`
  })

  queryClient.setDefaultOptions({
    queries: {
      ...queryClient.getDefaultOptions().queries,
      persister: persister.persisterFn
    }
  })

  app.use(VueQueryPlugin, { queryClient })

  return { persister }
}
