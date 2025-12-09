import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { useUsersCatalog } from './users.store'
import { pinia } from '../../../stores'
import type { User } from '../domain/model'
import { usersKeys, keyToString } from '../data/keys'

export function selectList(businessId: number, params: any) {
  const store = useUsersCatalog(pinia)
  const { records, indexes } = storeToRefs(store)
  const key = usersKeys.list(businessId, params)
  const keyStr = keyToString(key)
  const items = computed(() => {
    const index = indexes.value[keyStr]
    const ids = index?.ids || []
    return ids.map(id => records.value.get(id)).filter(Boolean) as User[]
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
  const store = useUsersCatalog(pinia)
  const { records } = storeToRefs(store)
  return records.value.get(id) || null
}
