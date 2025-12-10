import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { ServicePackage } from '../domain/model'

export const useServicePackagesCatalog = createCatalogStore<ServicePackage>('service_packages', 'catalog.service_packages', keyToString)
