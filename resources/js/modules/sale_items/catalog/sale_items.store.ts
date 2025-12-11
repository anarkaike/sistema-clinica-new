import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { SaleItem } from '../domain/model'

export const useSaleItemsCatalog = createCatalogStore<SaleItem>('sale_items', 'catalog.sale_items', keyToString)

