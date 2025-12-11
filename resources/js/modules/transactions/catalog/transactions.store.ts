import { createCatalogStore } from '../../../common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { Transaction } from '../domain/model'

export const useTransactionsCatalog = createCatalogStore<Transaction>('transactions', 'catalog.transactions', keyToString)

