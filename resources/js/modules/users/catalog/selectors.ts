import { useUsersCatalog } from './users.store'
import type { User } from '../domain/model'
import { usersKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<User>(() => useUsersCatalog(pinia), usersKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById
