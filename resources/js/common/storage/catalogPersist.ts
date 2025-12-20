import { createStore, get, set } from 'idb-keyval'

const CATALOG_VERSION = 2

/**
 * Obtém o nome do store IndexedDB baseado no business_id
 * Isola dados por tenant para evitar vazamento entre tenants
 */
function getStoreName(businessId: number | null | undefined): string {
  if (businessId && businessId > 0) {
    return `catalog-business-${businessId}`
  }
  return 'catalog-global'
}

/**
 * Cria ou obtém um store IndexedDB para uma entidade específica
 * Isolado por tenant (business_id)
 */
function getEntityStore(entityKey: string, businessId?: number | null): ReturnType<typeof createStore> {
  const storeName = getStoreName(businessId)
  return createStore('sistema-clinica', storeName)
}

/**
 * Lê uma entidade do IndexedDB, isolada por tenant
 * Suporta migração de stores legados e fallback para localStorage
 */
export async function readEntity(entityKey: string, businessId?: number | null) {
  const idbNew = getEntityStore(entityKey, businessId)
  const idbLegacy = createStore('catalog-users', 'data')

  try {
    const v = await get(entityKey, idbNew)
    if (v) {
      // Verifica versionamento do schema
      if (v.version !== CATALOG_VERSION) {
        console.warn(`Catalog version mismatch for ${entityKey}. Expected ${CATALOG_VERSION}, got ${v.version || 'unknown'}`)
        // Retorna null para forçar recriação com schema atual
        return null
      }
      return v
    }

    // Tenta migrar de store legado (apenas para businessId null/undefined)
    if (!businessId) {
      const legacy = await get(entityKey, idbLegacy)
      if (legacy) {
        try {
          const migrated = {
            ...legacy,
            version: CATALOG_VERSION
          }
          await set(entityKey, migrated, idbNew)
          return migrated
        } catch {}
      }
    }
  } catch {}

  // Fallback para localStorage (apenas se não houver businessId)
  if (!businessId) {
    try {
      const s = localStorage.getItem(entityKey)
      if (s) {
        const parsed = JSON.parse(s)
        return {
          ...parsed,
          version: CATALOG_VERSION
        }
      }
    } catch {}
  }

  return null
}

/**
 * Escreve uma entidade no IndexedDB, isolada por tenant
 * Inclui versionamento do schema
 */
export async function writeEntity(entityKey: string, payload: any, businessId?: number | null) {
  const idbNew = getEntityStore(entityKey, businessId)

  try {
    const versionedPayload = {
      ...payload,
      version: CATALOG_VERSION,
      lastUpdated: Date.now()
    }
    await set(entityKey, versionedPayload, idbNew)
  } catch {
    // Fallback para localStorage apenas se não houver businessId
    if (!businessId) {
      try {
        localStorage.setItem(entityKey, JSON.stringify({
          ...payload,
          version: CATALOG_VERSION,
          lastUpdated: Date.now()
        }))
      } catch {}
    }
  }
}
