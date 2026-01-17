import type { ScheduleOverride } from '../domain/model'

export function normalize(val: any) {
    return String(val || '').toLowerCase()
}

export function scheduleOverrideMatches(override: ScheduleOverride, term: string) {
    const t = normalize(term)
    if (!t) return true
    const reason = normalize(override?.reason)
    const notes = normalize(override?.notes)
    const userName = normalize(override?.user?.name)
    const unitName = normalize(override?.business_unit?.name)
    return reason.includes(t) || notes.includes(t) || userName.includes(t) || unitName.includes(t)
}

export function filterScheduleOverrides(overrides: ScheduleOverride[], term: any) {
    if (!term) return overrides
    return overrides.filter((override) => scheduleOverrideMatches(override, term))
}
