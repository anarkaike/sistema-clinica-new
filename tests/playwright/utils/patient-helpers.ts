import { APIRequestContext } from '@playwright/test'
import { createLogger } from './logger'
import { TestCleanup } from './test-cleanup'

const logger = createLogger('[PATIENT]')
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'
const API_BASE_URL = `${BASE_URL}/api`

export interface TestPatientPayload {
    user_id: number
    emergency_contact_name?: string | null
    emergency_contact_phone?: string | null
    notes_private?: string | null
    notes_public?: string | null
    origin?: string | null
    origin_lookup_id?: number | null
    address_street?: string | null
    address_number?: string | null
    address_complement?: string | null
    address_neighborhood?: string | null
    address_city?: string | null
    address_state?: string | null
    address_zip_code?: string | null
}

export interface TestPatientRecord extends TestPatientPayload {
    user_patient_id: number
    id?: number
}

export async function createTestPatient(
    request: APIRequestContext,
    token: string,
    businessId: number,
    payload: TestPatientPayload,
    cleanup?: TestCleanup
): Promise<TestPatientRecord> {
    const response = await request.post(`${API_BASE_URL}/v1/patients`, {
        data: payload,
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
            'X-Business-Id': String(businessId),
        },
    })

    if (!response.ok()) {
        const errorText = await response.text()
        throw new Error(`Falha ao criar paciente: ${response.status()} ${errorText}`)
    }

    const data = await response.json()
    if (!data?.data?.user_patient_id) {
        throw new Error('Resposta inesperada ao criar paciente')
    }

    if (cleanup) {
        cleanup.register('patients', data.data.user_patient_id, `/api/v1/patients/${data.data.user_patient_id}`)
    }

    return data.data as TestPatientRecord
}

export async function updateTestPatient(
    request: APIRequestContext,
    token: string,
    businessId: number,
    patientId: number,
    payload: Partial<TestPatientPayload>
): Promise<TestPatientRecord> {
    const response = await request.put(`${API_BASE_URL}/v1/patients/${patientId}`, {
        data: payload,
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
            'X-Business-Id': String(businessId),
        },
    })

    if (!response.ok()) {
        const errorText = await response.text()
        throw new Error(`Falha ao atualizar paciente: ${response.status()} ${errorText}`)
    }

    const data = await response.json()
    return data.data as TestPatientRecord
}

export async function deleteTestPatient(
    request: APIRequestContext,
    token: string,
    businessId: number,
    patientId: number
): Promise<void> {
    const response = await request.delete(`${API_BASE_URL}/v1/patients/${patientId}`, {
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
            'X-Business-Id': String(businessId),
        },
    })

    if (!response.ok() && response.status() !== 404) {
        const errorText = await response.text()
        logger.warn(`Erro ao deletar paciente ${patientId}: ${response.status()} ${errorText}`)
    }
}
