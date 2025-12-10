import { patientsKeys } from './keys'
import { listPatients, listPatientsNoCache, getPatientById, createPatient, updatePatient, removePatient, syncDelta } from './api'
import { usePatientsCatalog } from '../catalog/patients.store'
import { createEntityQueries } from '../../../common/queries/entityQueriesFactory'

function normalize(val: any) { return String(val || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') }

const q = createEntityQueries<any>({
  keys: patientsKeys,
  api: {
    list: async (p: any) => { const { patients, meta } = await listPatients(p); return { items: patients, meta } },
    listNoCache: async (p: any) => { const { patients, meta } = await listPatientsNoCache(p); return { items: patients, meta } },
    getById: getPatientById,
    create: createPatient,
    update: updatePatient,
    remove: removePatient,
    syncDelta
  },
  useCatalog: usePatientsCatalog,
  placeholderFilter: (e: any, term: string) => {
    const t = normalize(term)
    const name = normalize(e?.name)
    const email = normalize(e?.email)
    const phone = normalize(e?.phone)
    return name.includes(t) || email.includes(t) || phone.includes(t)
  }
})

export const useListPatients = q.useList
export const usePatientById = q.useById
export const useCreatePatient = q.useCreate
export const useUpdatePatient = q.useUpdate
export const useRemovePatient = q.useRemove
export const usePatientsSyncDelta = q.useSyncDelta
export const resyncStalePatients = q.resyncStale
