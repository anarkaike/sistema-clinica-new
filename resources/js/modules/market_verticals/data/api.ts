import { createEntityApi } from '@common/api/entityApiFactory'
import type { MarketVertical } from '../domain/model'
import { MarketVerticalSchema, CreateMarketVerticalInput, UpdateMarketVerticalInput } from '../domain/validation'

function normalizeMarketVertical(entity: any): MarketVertical {
  const id = entity?.id ?? entity?.market_vertical_id
  const name = typeof entity?.name === 'string' && entity.name.trim().length
    ? entity.name
    : (typeof entity?.key === 'string' && entity.key.trim().length
      ? entity.key.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
      : `Vertical ${id ?? ''}`.trim())

  return MarketVerticalSchema.parse({
    ...entity,
    id,
    name
  }) as MarketVertical
}

const api = createEntityApi({
  basePath: '/v1/market-verticals',
  syncPath: '/v1/market-verticals/sync',
  normalizeListItem: normalizeMarketVertical,
  normalizeById: normalizeMarketVertical
})

export async function listMarketVerticals(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any>; business_id?: number }) {
  const { items, meta } = await api.list({ business_id: params.business_id ?? 0, search: params.search, page: params.page, per_page: params.per_page, filters: params.filters })
  return { market_verticals: items as MarketVertical[], meta }
}

export async function listMarketVerticalsNoCache(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any>; business_id?: number }) {
  const { items, meta } = await api.listNoCache({ business_id: params.business_id ?? 0, search: params.search, page: params.page, per_page: params.per_page, filters: params.filters })
  return { market_verticals: items as MarketVertical[], meta }
}

export async function getMarketVerticalById(id: number, businessId = 0) {
  const mv = await api.getById(businessId, id)
  return mv as MarketVertical
}

export async function createMarketVertical(payload: any) {
  const parsed = CreateMarketVerticalInput.parse(payload)
  const data = await api.create(parsed)
  return MarketVerticalSchema.parse({ id: data?.id ?? data?.market_vertical_id, ...data }) as MarketVertical
}

export async function updateMarketVertical(id: number, payload: any) {
  const parsed = UpdateMarketVerticalInput.parse(payload)
  const data = await api.update(id, parsed)
  return MarketVerticalSchema.parse({ id: data?.id ?? data?.market_vertical_id, ...data }) as MarketVertical
}

export async function removeMarketVertical(id: number) {
  await api.remove(id)
  return { id }
}

export async function syncDelta(params: { business_id?: number; updated_since?: string; exclude_ids?: number[] }) {
  const { changed, deleted, serverTime } = await api.syncDelta({ business_id: params.business_id ?? 0, updated_since: params.updated_since, exclude_ids: params.exclude_ids })
  const normalized = (changed || []).map((e: any) => MarketVerticalSchema.parse({ id: e?.id ?? e?.market_vertical_id, ...e })) as MarketVertical[]
  const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
  return { changed: normalized, deleted: tombstones, serverTime }
}
