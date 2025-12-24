import { useSalesCatalog } from './sales.store'
import type { Sale } from '../domain/model'
import { salesKeys, keyToString } from '../data/keys'
import { createSelectors } from '@common/catalog/selectorsFactory'
import { pinia } from '@/stores'

const base = createSelectors<Sale>(() => useSalesCatalog(pinia), salesKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById

