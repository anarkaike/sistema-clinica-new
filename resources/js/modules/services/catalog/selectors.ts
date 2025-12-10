import { useServicesCatalog } from './services.store'
import type { Service } from '../domain/model'
import { servicesKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<Service>(() => useServicesCatalog(pinia), servicesKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById
