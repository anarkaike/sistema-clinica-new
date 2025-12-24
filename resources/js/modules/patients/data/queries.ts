import { patientsKeys } from './keys'
import { listPatients, listPatientsNoCache, getPatientById, createPatient, updatePatient, removePatient, syncDelta } from './api'
import { usePatientsCatalog } from '../catalog/patients.store'
import type { Patient } from '../domain/model'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { normalizeText } from '@utils/text'

function normalize(val: any) {
  return normalizeText(val)
}

const q = createEntityQueries<Patient>({
  keys: patientsKeys,
  api: {
    list: async (p: any) => {
      const { patients, meta } = await listPatients(p)
      return { items: patients, meta }
    },
    listNoCache: async (p: any) => {
      const { patients, meta } = await listPatientsNoCache(p)
      return { items: patients, meta }
    },
    getById: getPatientById,
    create: createPatient,
    update: updatePatient,
    remove: removePatient,
    syncDelta,
  },
  useCatalog: usePatientsCatalog,
  placeholderFilter: (p: any, term: string) => {
    const t = normalize(term)
    if (!t) return true
    const name = normalize(p?.name || p?.full_name)
    const email = normalize(p?.email)
    const phone = normalize(p?.phone)
    const cpf = normalize(p?.cpf)
    return name.includes(t) || email.includes(t) || phone.includes(t) || cpf.includes(t)
  },
})

export const useListPatients = q.useList
export const usePatientById = q.useById
export const useCreatePatient = q.useCreate
export const useUpdatePatient = q.useUpdate
export const useRemovePatient = q.useRemove
export const usePatientsSyncDelta = q.useSyncDelta
export const resyncStalePatients = q.resyncStale
