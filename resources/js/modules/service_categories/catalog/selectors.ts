import { useServiceCategoriesCatalog } from './service_categories.store'
import type { ServiceCategory } from '../domain/model'
import { serviceCategoriesKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<ServiceCategory>(() => useServiceCategoriesCatalog(pinia), serviceCategoriesKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById

