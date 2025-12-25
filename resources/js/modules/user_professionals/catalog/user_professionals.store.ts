import { createCatalogStore } from '@common/catalog/catalogFactory'
import { userProfessionalsKeys } from '../data/keys'
import type { UserProfessional } from '../domain/model'

export const useUserProfessionalsCatalog = createCatalogStore<UserProfessional>(
  'user-professionals',
  'catalog.userProfessionals',
  (key: readonly unknown[]) => key.join('-')
)
