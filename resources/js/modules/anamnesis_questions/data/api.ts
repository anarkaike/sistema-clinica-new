import { createEntityApi } from '@common/api/entityApiFactory'
import { AnamnesisQuestion } from '../domain/model'
import { AnamnesisQuestionSchema, CreateAnamnesisQuestionInput, UpdateAnamnesisQuestionInput } from '../domain/validation'

const api = createEntityApi({
    basePath: '/v1/anamnesis-questions',
    syncPath: '/v1/anamnesis-questions/sync',
    normalizeListItem: (e: any, business_id: number) => AnamnesisQuestionSchema.parse({ ...e, id: e.anamnesis_question_id || e.id }) as AnamnesisQuestion,
    normalizeById: (e: any, business_id: number) => AnamnesisQuestionSchema.parse({ ...e, id: e.anamnesis_question_id || e.id }) as AnamnesisQuestion
})

export async function listAnamnesisQuestions(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.list(params)
    return { questions: items as AnamnesisQuestion[], meta }
}

export async function listAnamnesisQuestionsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.listNoCache(params)
    return { questions: items as AnamnesisQuestion[], meta }
}

export async function getAnamnesisQuestionById(business_id: number, id: number) {
    const question = await api.getById(business_id, id)
    return question as AnamnesisQuestion
}

export async function createAnamnesisQuestion(payload: any) {
    const parsed = CreateAnamnesisQuestionInput.parse(payload)
    const data = await api.create(parsed)
    return AnamnesisQuestionSchema.parse({ ...data, id: data.anamnesis_question_id || data.id }) as AnamnesisQuestion
}

export async function updateAnamnesisQuestion(id: number, payload: any) {
    const parsed = UpdateAnamnesisQuestionInput.parse(payload)
    const data = await api.update(id, parsed)
    return AnamnesisQuestionSchema.parse({ ...data, id: data.anamnesis_question_id || data.id }) as AnamnesisQuestion
}

export async function removeAnamnesisQuestion(id: number) {
    await api.remove(id)
    return { id }
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
    const { changed, deleted, serverTime } = await api.syncDelta(params)
    const normalized = (changed || []).map((e: any) => AnamnesisQuestionSchema.parse({ ...e, id: e.anamnesis_question_id || e.id })) as AnamnesisQuestion[]
    const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
    return { changed: normalized, deleted: tombstones, serverTime }
}
