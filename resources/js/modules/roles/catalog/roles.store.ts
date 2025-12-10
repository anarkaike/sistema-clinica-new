import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { Role } from '../domain/model'

export const useRolesCatalog = createCatalogStore<Role>('roles', 'catalog.roles', keyToString)
