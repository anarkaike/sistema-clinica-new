import { useServicePackagesCatalog } from './service_packages.store'
import type { ServicePackage } from '../domain/model'
import { servicePackagesKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<ServicePackage>(() => useServicePackagesCatalog(pinia), servicePackagesKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById
