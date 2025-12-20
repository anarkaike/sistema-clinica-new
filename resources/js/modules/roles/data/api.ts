import { createEntityApi } from '../../../common/api/entityApiFactory'
import { RoleSchema } from '../domain/validation'

const api = createEntityApi({
  basePath: '/v1/roles',
  syncPath: '/v1/roles/sync',
  normalizeListItem: (e: any) => RoleSchema.parse({ id: e?.id ?? e?.role_id, ...e }),
  normalizeById: (e: any) => RoleSchema.parse({ id: e?.id ?? e?.role_id, ...e })
})

export async function listRoles(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { roles: items, meta }
}

export async function listRolesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { roles: items, meta }
}

export async function getRoleById(business_id: number, id: number) {
  return await api.getById(business_id, id)
}

export async function createRole(payload: any) {
  return await api.create(payload)
}

export async function updateRole(id: number, payload: any) {
  return await api.update(id, payload)
}

export async function removeRole(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}
