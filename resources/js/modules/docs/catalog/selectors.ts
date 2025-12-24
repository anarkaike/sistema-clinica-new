import { useDocsCatalog } from './docs.store'
import { docsKeys, keyToString } from '../data/keys'
import { createSelectors } from '@common/catalog/selectorsFactory'
import { pinia } from '@/stores'
import type { Doc } from '../domain/model'

const base = createSelectors<Doc>(
  () => useDocsCatalog(pinia),
  docsKeys,
  keyToString
)

export const selectDocsList = base.selectList
export const selectDocById = base.selectById

