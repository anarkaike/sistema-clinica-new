import { useTransactionsCatalog } from './transactions.store'
import type { Transaction } from '../domain/model'
import { transactionsKeys, keyToString } from '../data/keys'
import { createSelectors } from '@common/catalog/selectorsFactory'
import { pinia } from '@/stores'

const base = createSelectors<Transaction>(() => useTransactionsCatalog(pinia), transactionsKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById

