import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '@services/http'
import type { Permission } from '../domain/model'
import { PermissionSchema, CreatePermissionInput, UpdatePermissionInput } from '../domain/validation'

const BASE_PATH = '/v1/permissions'

export async function listPermissions(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { search, page, per_page, filters } = params || {}
    const flat = { ...(filters || {}) }
    if (search) flat.search = search
    if (page) flat.page = page
    if (per_page) flat.limit = per_page
    const data = await getJSON(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => PermissionSchema.parse({ ...e, id: e.permission_id || e.id })) as Permission[]
    return { permissions: rows, meta: data?.meta || {} }
}

export async function listPermissionsNoCache(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { search, page, per_page, filters } = params || {}
    const flat = { ...(filters || {}) }
    if (search) flat.search = search
    if (page) flat.page = page
    if (per_page) flat.limit = per_page
    const data = await getJSONNoCache(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => PermissionSchema.parse({ ...e, id: e.permission_id || e.id })) as Permission[]
    return { permissions: rows, meta: data?.meta || {} }
}

export async function getPermissionById(id: number) {
    const data = await getJSON(`${BASE_PATH}/${id}`)
    const permission = data?.data || data
    return PermissionSchema.parse({ ...permission, id: permission.permission_id || permission.id }) as Permission
}

export async function createPermission(payload: any) {
    const parsed = CreatePermissionInput.parse(payload)
    const data = await postJSON(BASE_PATH, parsed)
    const permission = data?.data || data
    return PermissionSchema.parse({ ...permission, id: permission.permission_id || permission.id }) as Permission
}

export async function updatePermission(id: number, payload: any) {
    const parsed = UpdatePermissionInput.parse(payload)
    const data = await putJSON(`${BASE_PATH}/${id}`, parsed)
    const permission = data?.data || data
    return PermissionSchema.parse({ ...permission, id: permission.permission_id || permission.id }) as Permission
}

export async function removePermission(id: number) {
    await deleteJSON(`${BASE_PATH}/${id}`)
    return { id }
}
