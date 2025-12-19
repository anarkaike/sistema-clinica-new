import { storeToRefs } from 'pinia'
import type { Ref } from 'vue'
import { computed } from 'vue'

export function createSelectors<T>(useStore: any, keys: any, keyToString: (key: readonly unknown[]) => string) {
  function selectList(businessId: number, params: any) {
    const store = useStore()
    const s = storeToRefs(store) as any
    const records = s.records as Ref<Map<number, T>>
    const indexes = s.indexes as Ref<Record<string, { ids: number[]; meta: any }>>
    const keyIdx = (keys.indexes ? keys.indexes(businessId, params) : keys.list(businessId, params))
    const keyStrIdx = keyToString(keyIdx)
    const keyList = (keys.list ? keys.list(businessId, params) : keyIdx)
    const keyStrList = keyToString(keyList)
    const keyStrLegacy = keyStrIdx.replace('"indexes"', '"list"')
    const items = computed(() => {
      const index = indexes.value[keyStrIdx] || indexes.value[keyStrList] || indexes.value[keyStrLegacy]
      const ids = index?.ids || []
      return ids.map(id => records.value.get(id)).filter(Boolean) as T[]
    })
    const meta = computed(() => {
      const index = indexes.value[keyStrIdx] || indexes.value[keyStrList] || indexes.value[keyStrLegacy]
      const ids = index?.ids || []
      const m = index?.meta || {}
      return {
        ...m,
        total: m?.total ?? ids.length,
        per_page: m?.per_page ?? params?.per_page ?? ids.length,
        current_page: m?.current_page ?? params?.page ?? 1
      }
    })
    return { items, meta }
  }

  function selectById(id: number) {
    const store = useStore()
    const s = storeToRefs(store) as any
    const records = s.records as Ref<Map<number, T>>
    return (records.value.get(id) || null) as T | null
  }

  return { selectList, selectById }
}
