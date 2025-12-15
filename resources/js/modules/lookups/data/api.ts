import { getJSON, getJSONNoCache } from '../../../services/http'
import type { Lookup } from '../domain/model'
import { LookupSchema } from '../domain/validation'

export async function listLookups(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { search, page, per_page, filters } = params || {}
  const flat = { ...(filters || {}) }
  if (search) flat.search = search
  if (page) flat.page = page
  if (per_page) flat.limit = per_page
  const data = await getJSON('/v1/lookups', { params: flat, headers: { 'X-Skip-Auth-Redirect': true } })
  const rows = (data?.data || []).map((e: any) => LookupSchema.parse(e)) as Lookup[]
  return { rows, meta: data?.meta || {} }
}

export async function listLookupsNoCache(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { search, page, per_page, filters } = params || {}
  const flat = { ...(filters || {}) }
  if (search) flat.search = search
  if (page) flat.page = page
  if (per_page) flat.limit = per_page
  const data = await getJSONNoCache('/v1/lookups', { params: flat, headers: { 'X-Skip-Auth-Redirect': true } })
  const rows = (data?.data || []).map((e: any) => LookupSchema.parse(e)) as Lookup[]
  return { rows, meta: data?.meta || {} }
}

export async function getLookupsByType(type: string, opts: { onlyActive?: boolean; sort?: 'display_order' | 'label' } = {}) {
  const filters: Record<string, any> = { 'filter[type]': type }
  if (opts?.onlyActive !== false) filters['filter[is_active]'] = true
  const sort = opts?.sort || 'display_order'
  const data = await getJSONNoCache('/v1/lookups', { params: { ...filters, sort }, headers: { 'X-Skip-Auth-Redirect': true } })
  const rows = (data?.data || []).map((e: any) => LookupSchema.parse(e)) as Lookup[]
  return rows
}
