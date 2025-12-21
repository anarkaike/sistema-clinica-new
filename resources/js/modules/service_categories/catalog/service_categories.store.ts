import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { ServiceCategory } from '../domain/model'

export const useServiceCategoriesCatalog = createCatalogStore<ServiceCategory>('service_categories', 'catalog.service_categories', keyToString)

