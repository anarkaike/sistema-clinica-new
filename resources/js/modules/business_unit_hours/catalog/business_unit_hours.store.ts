import { createCatalogStore } from '@common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { BusinessUnitHour } from '../domain/model'

export const useBusinessUnitHoursCatalog = createCatalogStore<BusinessUnitHour>('business_unit_hours', 'catalog.business_unit_hours', keyToString)


