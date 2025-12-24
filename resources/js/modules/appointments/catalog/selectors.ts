import { useAppointmentsCatalog } from './appointments.store'
import type { Appointment } from '../domain/model'
import { appointmentsKeys, keyToString } from '../data/keys'
import { createSelectors } from '@common/catalog/selectorsFactory'
import { pinia } from '@/stores'

const base = createSelectors<Appointment>(() => useAppointmentsCatalog(pinia), appointmentsKeys, keyToString)
export const selectList = base.selectList
export const selectById = base.selectById

