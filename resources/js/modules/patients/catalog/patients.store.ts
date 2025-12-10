import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { Patient } from '../domain/model'

export const usePatientsCatalog = createCatalogStore<Patient>('patients', 'catalog.patients', keyToString)
