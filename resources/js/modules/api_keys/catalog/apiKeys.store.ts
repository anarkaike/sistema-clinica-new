import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'

export const useApiKeysCatalog = createCatalogStore<any>(
  'api_keys',
  'catalog.api_keys',
  keyToString
)

