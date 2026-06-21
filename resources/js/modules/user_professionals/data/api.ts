import { createEntityApi } from '@common/api/entityApiFactory'
import { UserProfessional } from '../domain/model'
import { UserProfessionalSchema, CreateUserProfessionalInput, UpdateUserProfessionalInput } from '../domain/validation'
import { getEntityFieldOptions } from '@modules/lookups/entity'

const api = createEntityApi({
  basePath: '/user-professionals',
  syncPath: '/v1/user-professionals/sync', // Assuming a sync path might be needed in the future
  normalizeListItem: (up: any) => UserProfessionalSchema.parse(up) as unknown as UserProfessional,
  normalizeById: (up: any) => UserProfessionalSchema.parse(up) as unknown as UserProfessional
})

export async function listUserProfessionals(business_id: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list({ business_id, ...params })
  return { userProfessionals: items as UserProfessional[], meta }
}

export async function listUserProfessionalsNoCache(business_id: number, params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache({ business_id, ...params })
  return { userProfessionals: items as UserProfessional[], meta }
}

export async function getUserProfessionalById(business_id: number, id: number) {
  const userProfessional = await api.getById(business_id, id)
  return userProfessional as UserProfessional
}

export async function createUserProfessional(payload: any) {
  const parsed = CreateUserProfessionalInput.parse(payload)
  const data = await api.create(parsed)
  return UserProfessionalSchema.parse(data) as unknown as UserProfessional
}

export async function updateUserProfessional(id: number, payload: any) {
  const parsed = UpdateUserProfessionalInput.parse(payload)
  const data = await api.update(id, parsed)
  return UserProfessionalSchema.parse(data) as unknown as UserProfessional
}

export async function removeUserProfessional(id: number) {
  await api.remove(id)
  return { id }
}

export async function syncDelta(business_id: number, params: { updated_since?: string; exclude_ids?: number[] }) {
  const { changed, deleted, serverTime } = await api.syncDelta({ business_id, ...params })
  const normalized = (changed || []).map((up: any) => UserProfessionalSchema.parse(up)) as UserProfessional[]
  const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
  return { changed: normalized, deleted: tombstones, serverTime }
}

export async function getUserProfessionalFieldOptions(field: string, idMode: 'id' | 'value' = 'id') {
  return await getEntityFieldOptions('user-professionals', field, idMode)
}
