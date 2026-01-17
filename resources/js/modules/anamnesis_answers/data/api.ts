import { getJSON, getJSONNoCache, postJSON, putJSON, deleteJSON } from '@services/http'
import type { AnamnesisAnswer } from '../domain/model'
import { AnamnesisAnswerSchema, CreateAnamnesisAnswerInput, UpdateAnamnesisAnswerInput, BulkCreateAnamnesisAnswersInput } from '../domain/validation'

const BASE_PATH = '/v1/anamnesis-answers'

export async function listAnamnesisAnswers(params: { business_id: number; user_patient_id?: number; anamnesis_question_id?: number; search?: string; page?: number; per_page?: number }) {
    const flat: Record<string, any> = { business_id: params.business_id }
    if (params.user_patient_id) flat.user_patient_id = params.user_patient_id
    if (params.anamnesis_question_id) flat.anamnesis_question_id = params.anamnesis_question_id
    if (params.search) flat.search = params.search
    if (params.page) flat.page = params.page
    if (params.per_page) flat.limit = params.per_page
    const data = await getJSON(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => AnamnesisAnswerSchema.parse({ ...e, id: e.anamnesis_answer_id || e.id })) as AnamnesisAnswer[]
    return { answers: rows, meta: data?.meta || {} }
}

export async function listAnamnesisAnswersNoCache(params: { business_id: number; user_patient_id?: number; anamnesis_question_id?: number; search?: string; page?: number; per_page?: number }) {
    const flat: Record<string, any> = { business_id: params.business_id }
    if (params.user_patient_id) flat.user_patient_id = params.user_patient_id
    if (params.anamnesis_question_id) flat.anamnesis_question_id = params.anamnesis_question_id
    if (params.search) flat.search = params.search
    if (params.page) flat.page = params.page
    if (params.per_page) flat.limit = params.per_page
    const data = await getJSONNoCache(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => AnamnesisAnswerSchema.parse({ ...e, id: e.anamnesis_answer_id || e.id })) as AnamnesisAnswer[]
    return { answers: rows, meta: data?.meta || {} }
}

export async function getAnamnesisAnswerById(business_id: number, id: number) {
    const data = await getJSON(`${BASE_PATH}/${id}`, { params: { business_id } })
    const answer = data?.data || data
    return AnamnesisAnswerSchema.parse({ ...answer, id: answer.anamnesis_answer_id || answer.id }) as AnamnesisAnswer
}

export async function getPatientAnswers(business_id: number, user_patient_id: number) {
    const data = await getJSON(`${BASE_PATH}/patient/${user_patient_id}`, { params: { business_id } })
    const rows = (data?.data || []).map((e: any) => AnamnesisAnswerSchema.parse({ ...e, id: e.anamnesis_answer_id || e.id })) as AnamnesisAnswer[]
    return { answers: rows }
}

export async function createAnamnesisAnswer(payload: any) {
    const parsed = CreateAnamnesisAnswerInput.parse(payload)
    const data = await postJSON(BASE_PATH, parsed)
    const answer = data?.data || data
    return AnamnesisAnswerSchema.parse({ ...answer, id: answer.anamnesis_answer_id || answer.id }) as AnamnesisAnswer
}

export async function bulkCreateAnamnesisAnswers(payload: any) {
    const parsed = BulkCreateAnamnesisAnswersInput.parse(payload)
    const data = await postJSON(`${BASE_PATH}/bulk`, parsed)
    const rows = (data?.data || []).map((e: any) => AnamnesisAnswerSchema.parse({ ...e, id: e.anamnesis_answer_id || e.id })) as AnamnesisAnswer[]
    return { answers: rows }
}

export async function updateAnamnesisAnswer(id: number, payload: any) {
    const parsed = UpdateAnamnesisAnswerInput.parse(payload)
    const data = await putJSON(`${BASE_PATH}/${id}`, parsed)
    const answer = data?.data || data
    return AnamnesisAnswerSchema.parse({ ...answer, id: answer.anamnesis_answer_id || answer.id }) as AnamnesisAnswer
}

export async function removeAnamnesisAnswer(id: number) {
    await deleteJSON(`${BASE_PATH}/${id}`)
    return { id }
}
