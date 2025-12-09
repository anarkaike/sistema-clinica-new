import axios from 'axios'
import { createStore, get, set } from 'idb-keyval'
import { configureAxiosAuth } from '../utils/axiosAuth'

const etagStore = createStore('http-etag', 'etag')

export const http = axios.create({
  baseURL: '/api',
  timeout: 10000,
  validateStatus: (status) => (status >= 200 && status < 300) || status === 304
})

configureAxiosAuth(http)

http.interceptors.response.use(async (res) => {
  try {
    const etag = res.headers?.etag
    const key = res.config?.url ? buildKey(res.config.url as string, res.config.params) : null
    if (etag && key) await set(key, etag, etagStore)
  } catch {}
  return res
})

function buildKey(url: string, params?: any) {
  const qs = params ? JSON.stringify(params) : ''
  return `${url}?${qs}`
}

export async function getJSON(url: string, config: any = {}) {
  const key = buildKey(url, config?.params)
  const etagPolicy = config?.etagPolicy || 'allow'
  const etag = etagPolicy === 'allow' && key ? await get(key, etagStore) : null
  const headers = { ...(config?.headers || {}), ...(etag ? { 'If-None-Match': etag } : {}) }
  const res = await http.get(url, { ...config, headers })
  return res.status === 304 ? null : res.data
}

export async function getJSONNoCache(url: string, config: any = {}) {
  return await getJSON(url, { ...config, etagPolicy: 'avoid' })
}

export async function postJSON(url: string, data: any, config: any = {}) {
  const res = await http.post(url, data, { ...config })
  return res.data
}

export async function putJSON(url: string, data: any, config: any = {}) {
  const res = await http.put(url, data, { ...config })
  return res.data
}

export async function deleteJSON(url: string, config: any = {}) {
  const res = await http.delete(url, { ...config })
  return res.data
}
