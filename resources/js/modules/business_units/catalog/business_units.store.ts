import { createCatalogStore } from '@common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { BusinessUnit } from '../domain/model'

export const useBusinessUnitsCatalog = createCatalogStore<BusinessUnit>('business_units', 'catalog.business_units', keyToString)

