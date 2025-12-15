import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../../../utils/keys'

export const useBusinessUnitsCatalog = createCatalogStore<any>('business_units', 'catalog.business_units', keyToString)

