import { createStore, get, set } from 'idb-keyval'

const etagStore = createStore('http-etag', 'etag')

export function buildKey(url: string, params?: any) {
  const qs = params ? JSON.stringify(params) : ''
  return `${url}?${qs}`
}

export async function getEtag(key: string) {
  try { return await get(key, etagStore) } catch { return null }
}

export async function setEtag(key: string, value: string) {
  try { await set(key, value, etagStore) } catch {}
}
