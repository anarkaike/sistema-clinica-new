import { createStore, get, set } from 'idb-keyval'

const idbNew = createStore('sistema-clinica', 'catalog')
const idbLegacy = createStore('catalog-users', 'data')

export async function readEntity(entityKey: string) {
  try {
    const v = await get(entityKey, idbNew)
    if (v) return v
    const legacy = await get(entityKey, idbLegacy)
    if (legacy) {
      try { await set(entityKey, legacy, idbNew) } catch {}
      return legacy
    }
  } catch {}
  try {
    const s = localStorage.getItem(entityKey)
    return s ? JSON.parse(s) : null
  } catch {
    return null
  }
}

export async function writeEntity(entityKey: string, payload: any) {
  try {
    await set(entityKey, payload, idbNew)
  } catch {
    try { localStorage.setItem(entityKey, JSON.stringify(payload)) } catch {}
  }
}
