import { createEntityApi } from '@common/api/entityApiFactory'
import { User } from '../domain/model'
import { UserSchema, CreateUserInput, UpdateUserInput } from '../domain/validation'
import { getEntityFieldOptions } from '@modules/lookups/entity'
import { getJSON } from '@services/http'

const api = createEntityApi({
  basePath: '/v1/users',
  syncPath: '/v1/users/sync',
  // ⚠️ NOTA: users NÃO têm business_id diretamente - a API retorna membership data
  normalizeListItem: (u: any, business_id: number) => UserSchema.parse(u) as User,
  normalizeById: (u: any, business_id: number) => UserSchema.parse(u) as User
})

export async function listUsers(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { users: items as User[], meta }
}

export async function listUsersNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { items: items as User[], meta }
}

export async function getUserById(business_id: number, id: number) {
  const user = await api.getById(business_id, id)
  return user as User
}

export async function createUser(payload: any) {
  const parsed = CreateUserInput.parse(payload)
  const data = await api.create(parsed)
  // ⚠️ NOTA: users NÃO têm business_id diretamente - a API retorna membership data
  return UserSchema.parse(data) as User
}

export async function updateUser(id: number, payload: any) {
  const parsed = UpdateUserInput.parse(payload)
  const data = await api.update(id, parsed)
  return UserSchema.parse({ ...data }) as User
}

export async function removeUser(id: number) {
  await api.remove(id)
  return { id }
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  const { changed, deleted, serverTime } = await api.syncDelta(params)
  // ⚠️ NOTA: users NÃO têm business_id diretamente - a API retorna membership data
  const normalized = (changed || []).map((u: any) => UserSchema.parse(u)) as User[]
  const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
  return { changed: normalized, deleted: tombstones, serverTime }
}

export async function getUserFieldOptions(field: string, idMode: 'id' | 'value' = 'id') {
  return await getEntityFieldOptions('users', field, idMode)
}

export async function checkEmail(email: string) {
  return await getJSON('/api/users/check-email', { params: { email } })
}
