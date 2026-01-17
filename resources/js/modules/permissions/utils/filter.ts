import type { Permission } from '../domain/model'

export function normalize(val: any) {
    return String(val || '').toLowerCase()
}

export function permissionMatches(permission: Permission, term: string) {
    const t = normalize(term)
    if (!t) return true
    const name = normalize(permission?.permission_name)
    const slug = normalize(permission?.slug)
    const description = normalize(permission?.description)
    return name.includes(t) || slug.includes(t) || description.includes(t)
}

export function filterPermissions(permissions: Permission[], term: any) {
    if (!term) return permissions
    return permissions.filter((permission) => permissionMatches(permission, term))
}
