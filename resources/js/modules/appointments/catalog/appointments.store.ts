import { createCatalogStore } from '@common/catalog/catalogFactory'
import { keyToString } from '../data/keys'
import type { Appointment } from '../domain/model'

export const useAppointmentsCatalog = createCatalogStore<Appointment>('appointments', 'catalog.appointments', keyToString)

