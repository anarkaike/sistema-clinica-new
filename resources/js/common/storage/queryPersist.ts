import { createStore, get, set, del } from 'idb-keyval'

/**
 * Cria um persister para TanStack Query usando IndexedDB
 * Isolado por tenant (business_id) e usuário
 *
 * A API do persistQueryClient espera um objeto com métodos:
 * - persistClient(client): Promise<void>
 * - restoreClient(): Promise<PersistedClient | undefined>
 * - removeClient(): Promise<void>
 */
export function createQueryPersister(fingerprint: string) {
  // Extrai business_id e user_id do fingerprint (formato: "businessId:userId")
  const [businessId, userId] = fingerprint.split(':')
  const storeName = businessId && businessId !== 'anon'
    ? `query-cache-business-${businessId}`
    : 'query-cache-global'

  const store = createStore('sistema-clinica', storeName)
  const QUERY_CACHE_KEY = `query-cache-${fingerprint}`

  return {
    persistClient: async (client: any): Promise<void> => {
      try {
        await set(QUERY_CACHE_KEY, {
          timestamp: Date.now(),
          buster: fingerprint,
          clientState: client.clientState,
          mutations: client.mutations || [],
          queries: client.queries || []
        }, store)
      } catch (error) {
        console.warn('Failed to persist query client:', error)
      }
    },
    restoreClient: async (): Promise<any> => {
      try {
        const cached = await get(QUERY_CACHE_KEY, store)
        if (!cached) return undefined

        // Verifica se o cache não está muito antigo (24 horas)
        const maxAge = 24 * 60 * 60 * 1000
        if (Date.now() - cached.timestamp > maxAge) {
          await del(QUERY_CACHE_KEY, store)
          return undefined
        }

        // Verifica se o fingerprint ainda corresponde
        if (cached.buster !== fingerprint) {
          await del(QUERY_CACHE_KEY, store)
          return undefined
        }

        // Retorna no formato esperado pelo TanStack Query
        return {
          clientState: cached.clientState,
          mutations: cached.mutations || [],
          queries: cached.queries || []
        }
      } catch (error) {
        console.warn('Failed to restore query client:', error)
        return undefined
      }
    },
    removeClient: async (): Promise<void> => {
      try {
        await del(QUERY_CACHE_KEY, store)
      } catch (error) {
        console.warn('Failed to remove query client:', error)
      }
    }
  }
}

