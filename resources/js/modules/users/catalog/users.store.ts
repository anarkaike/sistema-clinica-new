import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { User } from '../domain/model'

export const useUsersCatalog = createCatalogStore<User>('users', 'catalog.users', keyToString)
