import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '../../../services/http'
import { buildListParams } from '../../../common/http/queryParams'
import { User } from '../domain/model'
import { UserSchema, CreateUserInput, UpdateUserInput } from '../domain/validation'

export async function listUsers(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { business_id, search, page, per_page, filters } = params
  const flat = buildListParams({ search, page, per_page, filters })
  const data = await getJSON('/users', { params: { ...flat, business_id } })
  // espera: { data: User[], meta: { total, per_page, current_page } }
  const users = (data?.data || []).map((u: any) => UserSchema.parse({ business_id, ...u })) as User[]
  return { users, meta: data?.meta || {} }
}

export async function listUsersNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { business_id, search, page, per_page, filters } = params
  const flat = buildListParams({ search, page, per_page, filters })
  const data = await getJSONNoCache('/users', { params: { ...flat, business_id } })
  const users = (data?.data || []).map((u: any) => UserSchema.parse({ business_id, ...u })) as User[]
  return { users, meta: data?.meta || {} }
}

export async function getUserById(business_id: number, id: number) {
  const data = await getJSON(`/users/${id}`, { params: { business_id } })
  return UserSchema.parse({ business_id, ...data }) as User
}

export async function createUser(payload: any) {
  const parsed = CreateUserInput.parse(payload)
  const data = await postJSON('/users', parsed)
  return UserSchema.parse({ business_id: parsed.business_id, ...data }) as User
}

export async function updateUser(id: number, payload: any) {
  const parsed = UpdateUserInput.parse(payload)
  const data = await putJSON(`/users/${id}`, parsed)
  return UserSchema.parse({ ...data }) as User
}

export async function removeUser(id: number) {
  await deleteJSON(`/users/${id}`)
  return { id }
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  const data = await getJSON('/v1/users/sync', { params })
  const changed = (data?.changed || []).map((u: any) => UserSchema.parse({ business_id: params.business_id, ...u })) as User[]
  const deleted = (data?.deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
  return { changed, deleted, serverTime: data?.serverTime }
}
