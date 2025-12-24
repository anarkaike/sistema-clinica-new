import { useSaleItemsCatalog } from './sale_items.store'
import type { SaleItem } from '../domain/model'
import { saleItemsKeys, keyToString } from '../data/keys'
import { createSelectors } from '@common/catalog/selectorsFactory'
import { pinia } from '@/stores'

const base = createSelectors<SaleItem>(() => useSaleItemsCatalog(pinia), saleItemsKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById


