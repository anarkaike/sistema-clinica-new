import { ref, computed, toRef, type Ref } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '../stores'
import { type StoreGeneric } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { useFilterCounts } from './useFilterCounts'

interface EntityStore<T> extends StoreGeneric {
  records: Map<any, T>
}

interface UseEntityPageOptions<T> {
  store: EntityStore<T>
  keys: {
    summary: (businessId: number, params: { search: string; filters: Record<string, any> }) => readonly unknown[]
    list: (businessId: number, params: any) => readonly unknown[]
  }
  resyncFn: (businessId: number, params: any) => Promise<any>
  matchFn: (item: T, searchTerm: string) => boolean
  scopeFn: (items: T[], businessId: number) => T[]
  filterCategories: Ref<any[]>
  keyToString: (key: readonly unknown[]) => string
  businessIdRef?: Ref<number>
}

export function useEntityPage<T extends { id?: string | number }>(options: UseEntityPageOptions<T>) {
  const {
    store,
    keys,
    resyncFn,
    matchFn,
    scopeFn,
    filterCategories,
    keyToString
  } = options

  const auth = useAuthStore(pinia)
  const businessId = options.businessIdRef ?? computed(() => Number(auth?.user?.business_id || 0))
  
  const records = toRef(store as EntityStore<T>, 'records')
  
  const search = ref('')
  const page = ref(1)
  const pageSize = ref(5)
  const filters = ref<Record<string, any>>({})
  const editingEntity = ref<T | null>(null)

  const { meta } = useFilteredPagedList(records, {
    businessIdRef: businessId,
    searchRef: search,
    pageRef: page,
    perPageRef: pageSize,
    matchFn: matchFn as any,
    scopeFn: scopeFn as any
  })

  const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
    businessId,
    store,
    keys,
    resyncFn,
    {
      searchRef: search,
      pageRef: page,
      pageSizeRef: pageSize,
      filtersRef: filters
    }
  )

  const { filterCounts } = useFilterCounts({
    search,
    filters,
    records,
    businessId,
    filterCategories,
    matchFunction: matchFn,
    summaryKeyGenerator: (businessId, params) => keyToString(keys.summary(businessId, params)),
    store,
    scopeFunction: scopeFn
  })

  return {
    businessId,
    search,
    page,
    pageSize,
    filters,
    editingEntity,
    records,
    meta,
    pages,
    lastSyncLabel,
    onSyncNow,
    filterCounts
  }
}







