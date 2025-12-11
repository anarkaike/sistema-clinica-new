import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { Sale } from '../domain/model'

export const useSalesCatalog = createCatalogStore<Sale>('sales', 'catalog.sales', keyToString)

