import { createCatalogStore } from '@common/catalog/catalogFactory'
import type { ServicePackageItem } from '../domain/model'

export const useServicePackageItemsCatalog = createCatalogStore<ServicePackageItem>(
  'service_package_items',
  'servicePackageItems',
  (id) => String(id)
)

