import { useRolesCatalog } from './roles.store'
import type { Role } from '../domain/model'
import { rolesKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<Role>(() => useRolesCatalog(pinia), rolesKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById
