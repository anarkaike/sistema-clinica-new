import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'

export const useServicesCatalog = createCatalogStore<any>('services', 'catalog.services', keyToString)
