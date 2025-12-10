import { storeToRefs } from 'pinia'
import { computed } from 'vue'

export function createSelectors<T>(useStore: any, keys: any, keyToString: (key: readonly unknown[]) => string) {
  function selectList(businessId: number, params: any) {
    const store = useStore()
    const { records, indexes } = storeToRefs(store)
    const key = keys.list(businessId, params)
    const keyStr = keyToString(key)
    const items = computed(() => {
      const index = indexes.value[keyStr]
      const ids = index?.ids || []
      return ids.map(id => records.value.get(id)).filter(Boolean) as T[]
    })
    const meta = computed(() => {
      const index = indexes.value[keyStr]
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
    const { records } = storeToRefs(store)
    return records.value.get(id) || null
  }

  return { selectList, selectById }
}
