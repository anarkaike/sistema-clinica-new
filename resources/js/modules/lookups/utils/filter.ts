import type { Lookup } from '../domain/model'

export function normalize(val: any) {
    return String(val || '').toLowerCase()
}

export function lookupMatches(lookup: Lookup, term: string) {
    const t = normalize(term)
    if (!t) return true
    const label = normalize(lookup?.label)
    const value = normalize(lookup?.value)
    const type = normalize(lookup?.type)
    return label.includes(t) || value.includes(t) || type.includes(t)
}

export function filterLookups(lookups: Lookup[], term: any) {
    if (!term) return lookups
    return lookups.filter((lookup) => lookupMatches(lookup, term))
}

export function filterLookupsByType(lookups: Lookup[], type: string) {
    if (!type) return lookups
    return lookups.filter((lookup) => lookup.type === type)
}

export function sortByDisplayOrder(lookups: Lookup[]) {
    return [...lookups].sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
}
