import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '@services/http'
import type { Plan } from '../domain/model'
import { PlanSchema, CreatePlanInput, UpdatePlanInput } from '../domain/validation'

const BASE_PATH = '/v1/plans'

export async function listPlans(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { search, page, per_page, filters } = params || {}
    const flat = { ...(filters || {}) }
    if (search) flat.search = search
    if (page) flat.page = page
    if (per_page) flat.limit = per_page
    const data = await getJSON(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => PlanSchema.parse({ ...e, id: e.plan_id || e.id })) as Plan[]
    return { plans: rows, meta: data?.meta || {} }
}

export async function listPlansNoCache(params: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { search, page, per_page, filters } = params || {}
    const flat = { ...(filters || {}) }
    if (search) flat.search = search
    if (page) flat.page = page
    if (per_page) flat.limit = per_page
    const data = await getJSONNoCache(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => PlanSchema.parse({ ...e, id: e.plan_id || e.id })) as Plan[]
    return { plans: rows, meta: data?.meta || {} }
}

export async function getPlanById(id: number) {
    const data = await getJSON(`${BASE_PATH}/${id}`)
    const plan = data?.data || data
    return PlanSchema.parse({ ...plan, id: plan.plan_id || plan.id }) as Plan
}

export async function createPlan(payload: any) {
    const parsed = CreatePlanInput.parse(payload)
    const data = await postJSON(BASE_PATH, parsed)
    const plan = data?.data || data
    return PlanSchema.parse({ ...plan, id: plan.plan_id || plan.id }) as Plan
}

export async function updatePlan(id: number, payload: any) {
    const parsed = UpdatePlanInput.parse(payload)
    const data = await putJSON(`${BASE_PATH}/${id}`, parsed)
    const plan = data?.data || data
    return PlanSchema.parse({ ...plan, id: plan.plan_id || plan.id }) as Plan
}

export async function removePlan(id: number) {
    await deleteJSON(`${BASE_PATH}/${id}`)
    return { id }
}
