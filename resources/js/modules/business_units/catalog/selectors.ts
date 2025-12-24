import { useBusinessUnitsCatalog } from './business_units.store'
import type { BusinessUnit } from '../domain/model'
import { businessUnitsKeys, keyToString } from '../data/keys'
import { createSelectors } from '@common/catalog/selectorsFactory'
import { pinia } from '@/stores'

const base = createSelectors<BusinessUnit>(() => useBusinessUnitsCatalog(pinia), businessUnitsKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById


