import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { persistQueryClient } from '@tanstack/query-persist-client-core'
import { createQueryPersister } from '../../common/storage/queryPersist'

// Cache de QueryClients por tenant/user para isolamento
const queryClients = new Map<string, QueryClient>()

/**
 * Cria ou obtém um QueryClient isolado por tenant/user
 */
export function getQueryClient(fingerprint: string): QueryClient {
  if (!queryClients.has(fingerprint)) {
    const client = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 30_000,
          gcTime: 5 * 60_000,
          refetchOnWindowFocus: false,
          refetchOnMount: true,
          refetchOnReconnect: true,
          retry: 2
        }
      }
    })

    // Configura persistência isolada por tenant/user
    const persister = createQueryPersister(fingerprint)

    persistQueryClient({
      queryClient: client,
      persister: {
        persistClient: persister.persistClient,
        restoreClient: persister.restoreClient,
        removeClient: persister.removeClient
      },
      maxAge: 24 * 60 * 60 * 1000, // 24 horas
      buster: fingerprint
    })

    queryClients.set(fingerprint, client)
  }

  return queryClients.get(fingerprint)!
}

/**
 * QueryClient padrão (para compatibilidade com código existente)
 * Usa fingerprint 'anon:guest' se não especificado
 */
export const queryClient = getQueryClient('anon:guest')

/**
 * Configura Vue Query com QueryClient isolado por tenant/user
 */
export function setupVueQuery(app: import('vue').App, fingerprint: string) {
  const client = getQueryClient(fingerprint)
  app.use(VueQueryPlugin, { queryClient: client })
  return { queryClient: client }
}
