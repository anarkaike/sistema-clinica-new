import type { Plan } from '../domain/model'

export function normalize(val: any) {
    return String(val || '').toLowerCase()
}

export function planMatches(plan: Plan, term: string) {
    const t = normalize(term)
    if (!t) return true
    const name = normalize(plan?.name)
    const description = normalize(plan?.description)
    const billingCycle = normalize(plan?.billing_cycle)
    return name.includes(t) || description.includes(t) || billingCycle.includes(t)
}

export function filterPlans(plans: Plan[], term: any) {
    if (!term) return plans
    return plans.filter((plan) => planMatches(plan, term))
}
