import { useApiKeysCatalog } from './apiKeys.store'
import type { ApiKey } from '../domain/model'
import { apiKeysKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<ApiKey>(
  () => useApiKeysCatalog(pinia),
  apiKeysKeys,
  keyToString
)
export const selectList = base.selectList
export const selectById = base.selectById

