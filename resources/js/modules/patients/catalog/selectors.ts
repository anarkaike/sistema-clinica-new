import { usePatientsCatalog } from './patients.store'
import type { Patient } from '../domain/model'
import { patientsKeys, keyToString } from '../data/keys'
import { createSelectors } from '../../../common/catalog/selectorsFactory'
import { pinia } from '../../../stores'

const base = createSelectors<Patient>(() => usePatientsCatalog(pinia), patientsKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById
