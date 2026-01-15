import axios, { AxiosRequestConfig } from 'axios'
import { configureAxiosAuth } from '@utils/axiosAuth'
import { buildKey, getEtag, setEtag } from '@common/http/cache'
import { router } from '@inertiajs/vue3'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  validateStatus: (status) => (status >= 200 && status < 300) || status === 304,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
})

configureAxiosAuth(http, (url) => router.visit(url))

http.interceptors.response.use(async (res) => {
  try {
    const etag = res.headers?.etag
    const key = res.config?.url ? buildKey(res.config.url as string, (res.config as any).params) : null
    if (etag && key) await setEtag(key, etag)
  } catch { }
  return res
})

export async function getJSON(url: string, config: (AxiosRequestConfig & { etagPolicy?: 'allow' | 'avoid' }) = {}) {
  const key = buildKey(url, (config as any)?.params)
  const etagPolicy = config?.etagPolicy || 'allow'
  const etag = etagPolicy === 'allow' && key ? await getEtag(key) : null
  const headers = { ...(config?.headers || {}), ...(etag ? { 'If-None-Match': etag } : {}) }
  const res = await requestWithRetry(() => http.get(url, { ...config, headers }))
  return res.status === 304 ? null : res.data
}

export async function getJSONNoCache(url: string, config: (AxiosRequestConfig & { etagPolicy?: 'allow' | 'avoid' }) = {}) {
  return await getJSON(url, { ...config, etagPolicy: 'avoid' })
}

export async function postJSON(url: string, data: any, config: AxiosRequestConfig = {}) {
  const res = await requestWithRetry(() => http.post(url, data, { ...config }))
  return res.data
}

export async function putJSON(url: string, data: any, config: AxiosRequestConfig = {}) {
  const res = await requestWithRetry(() => http.put(url, data, { ...config }))
  return res.data
}

export async function deleteJSON(url: string, config: AxiosRequestConfig = {}) {
  const res = await requestWithRetry(() => http.delete(url, { ...config }))
  return res.data
}

type Exec<T> = () => Promise<T>

async function requestWithRetry<T>(exec: Exec<T>, attempts = 2): Promise<T> {
  let lastErr: any
  for (let i = 0; i <= attempts; i++) {
    try { return await exec() } catch (e: any) {
      lastErr = e
      const status = e?.response?.status
      const retriable = e?.code === 'ECONNABORTED' || status === 429 || status === 503
      if (!retriable || i === attempts) throw e
      await new Promise(r => setTimeout(r, 300 * (i + 1)))
    }
  }
  throw lastErr
}
