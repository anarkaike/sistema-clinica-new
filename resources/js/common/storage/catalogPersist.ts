import { createStore, get, set } from 'idb-keyval'
import { logger } from '@/utils/logger'

const idbNew = createStore('sistema-clinica', 'catalog')
const idbLegacy = createStore('catalog-users', 'data')

// Sistema de eventos para monitoramento de falhas de storage
const storageEvents = {
  idbFailed: (error: Error, entityKey: string) => {
    if (import.meta.env.DEV) {
      logger.warn('[Storage] IndexedDB failed, falling back to localStorage', { entityKey, error: error.message })
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('storage:idb-failed', {
        detail: { entityKey, error: error.message }
      }))
    }
  },
  localStorageFailed: (error: Error, entityKey: string) => {
    logger.error('[Storage] All storage mechanisms failed', { entityKey, error: error.message })
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('storage:all-failed', {
        detail: { entityKey, error: error.message }
      }))
      // Em produção, enviar para serviço de monitoramento (Sentry, etc)
      if (import.meta.env.PROD) {
        // sendToMonitoring({ type: 'storage-failure', entityKey, error: error.message })
      }
    }
  }
}

export async function readEntity(entityKey: string) {
  try {
    const v = await get(entityKey, idbNew)
    if (v) return v
    const legacy = await get(entityKey, idbLegacy)
    if (legacy) {
      try {
        await set(entityKey, legacy, idbNew)
      } catch (migrateError) {
        storageEvents.idbFailed(migrateError as Error, entityKey)
      }
      return legacy
    }
  } catch (idbError) {
    storageEvents.idbFailed(idbError as Error, entityKey)
  }
  
  try {
    const s = localStorage.getItem(entityKey)
    return s ? JSON.parse(s) : null
  } catch (lsError) {
    storageEvents.localStorageFailed(lsError as Error, entityKey)
    return null
  }
}

export async function writeEntity(entityKey: string, payload: any) {
  try {
    await set(entityKey, payload, idbNew)
    return
  } catch (idbError) {
    storageEvents.idbFailed(idbError as Error, entityKey)
  }
  
  try {
    localStorage.setItem(entityKey, JSON.stringify(payload))
  } catch (lsError) {
    storageEvents.localStorageFailed(lsError as Error, entityKey)
    throw new Error(`All storage mechanisms failed for ${entityKey}: ${(lsError as Error).message}`)
  }
}
