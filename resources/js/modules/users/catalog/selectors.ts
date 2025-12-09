import { storeToRefs } from 'pinia'
import { useUsersCatalog } from './users.store'
import { pinia } from '../../../stores'
import type { User } from '../domain/model'

export function selectList(businessId: number, params: any) {
  const store = useUsersCatalog(pinia)
  const { byId } = storeToRefs(store)
  const index = store.getIndex(['business', businessId, 'users', 'list', params])
  const ids = index?.ids || []
  const items = ids.map(id => byId.value.get(id)).filter(Boolean) as User[]
  return { items, meta: index?.meta || {} }
}

export function selectById(id: number) {
  const store = useUsersCatalog(pinia)
  const { byId } = storeToRefs(store)
  return byId.value.get(id) || null
}
