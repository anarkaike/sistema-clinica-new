import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../../../utils/keys'

export const useBusinessesCatalog = createCatalogStore<any>('businesses', 'catalog.businesses', keyToString)

