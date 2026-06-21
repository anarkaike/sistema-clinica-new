import { marketVerticalsKeys } from './keys'
import { listMarketVerticals, listMarketVerticalsNoCache, getMarketVerticalById, createMarketVertical, updateMarketVertical, removeMarketVertical, syncDelta } from './api'
import { useMarketVerticalsCatalog } from '../catalog/market_verticals.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'

import type { MarketVertical } from '../domain/model'

function norm(s: string){ return String(s || '').trim().toLowerCase() }

const q = createEntityQueries<MarketVertical>({
  keys: marketVerticalsKeys,
  api: {
    list: async (p: any) => {
      const { market_verticals, meta } = await listMarketVerticals(p)
      return { items: market_verticals, meta }
    },
    listNoCache: async (p: any) => {
      const { market_verticals, meta } = await listMarketVerticalsNoCache(p)
      return { items: market_verticals, meta }
    },
    getById: getMarketVerticalById,
    create: createMarketVertical,
    update: updateMarketVertical,
    remove: removeMarketVertical,
    syncDelta
  },
  useCatalog: useMarketVerticalsCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = norm(term)
    const name = norm(e?.name)
    const key = norm(e?.key)
    return name.includes(t) || key.includes(t)
  }
})

export const useListMarketVerticals = q.useList
export const useMarketVerticalById = q.useById
export const useCreateMarketVertical = q.useCreate
export const useUpdateMarketVertical = q.useUpdate
export const useRemoveMarketVertical = q.useRemove
export const useMarketVerticalsSyncDelta = q.useSyncDelta
export const resyncStaleMarketVerticals = q.resyncStale

