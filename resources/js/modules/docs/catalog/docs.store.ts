import { createCatalogStore } from '@common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { Doc } from '../domain/model'

export const useDocsCatalog = createCatalogStore<Doc>('docs', 'catalog.docs', keyToString)

