import { appointmentsKeys } from './keys'
import { listAppointments, listAppointmentsNoCache, getAppointmentById, createAppointment, updateAppointment, removeAppointment, syncDelta } from './api'
import { useAppointmentsCatalog } from '../catalog/appointments.store'
import { createEntityQueries } from '@common/queries/entityQueriesFactory'
import { appointmentMatches } from '../utils/filter'
import type { Appointment } from '../domain/model'

const q = createEntityQueries<Appointment>({
  keys: appointmentsKeys,
  api: {
    list: async (p: any) => {
      const { appointments, meta } = await listAppointments(p)
      return { items: appointments, meta }
    },
    listNoCache: async (p: any) => {
      const { appointments, meta } = await listAppointmentsNoCache(p)
      return { items: appointments, meta }
    },
    getById: getAppointmentById,
    create: createAppointment,
    update: updateAppointment,
    remove: removeAppointment,
    syncDelta
  },
  useCatalog: useAppointmentsCatalog,
  placeholderFilter: (e: any, term: string) => appointmentMatches(e, term)
})

export const useListAppointments = q.useList
export const useAppointmentById = q.useById
export const useCreateAppointment = q.useCreate
export const useUpdateAppointment = q.useUpdate
export const useRemoveAppointment = q.useRemove
export const useAppointmentsSyncDelta = q.useSyncDelta
export const resyncStaleAppointments = q.resyncStale

