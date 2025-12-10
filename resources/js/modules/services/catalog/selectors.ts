import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { useServicesCatalog } from './services.store'
import { pinia } from '../../../stores'
import type { Service } from '../domain/model'
import { servicesKeys, keyToString } from '../data/keys'

export function selectList(businessId: number, params: any) {
  const store = useServicesCatalog(pinia)
  const { records, indexes } = storeToRefs(store)
  const key = servicesKeys.list(businessId, params)
  const keyStr = keyToString(key)
  const items = computed(() => {
    const index = indexes.value[keyStr]
    const ids = index?.ids || []
    return ids.map(id => records.value.get(id)).filter(Boolean) as Service[]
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

export function selectById(id: number) {
  const store = useServicesCatalog(pinia)
  const { records } = storeToRefs(store)
  return records.value.get(id) || null
}
