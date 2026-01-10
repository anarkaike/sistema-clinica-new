import { test, expect } from '@playwright/test'
import { createLogger } from '../utils/logger'
import {
    authenticateAndWaitForDashboard,
    DEFAULT_TIMEOUTS,
    createTestUserWithCleanup,
    TestCleanup,
    createMembership,
    createTestPatient,
    updateTestPatient,
    deleteTestPatient,
} from '../utils'
import { PatientsPage } from '../page-objects/PatientsPage'

const logger = createLogger('[PATIENTS-CRUD]')

test.describe('Pacientes - fluxo de atualizar e deletar', () => {
    test('deve atualizar paciente, verificar listagem e deletar no mesmo fluxo', async ({
        page,
        request,
    }) => {
        const cleanup = new TestCleanup()

        try {
            await authenticateAndWaitForDashboard(page, { role: 'admin' })

            const { userId: patientUserId } = await createTestUserWithCleanup(
                undefined,
                'password123',
                'Paciente Playwright',
                request,
                cleanup
            )

            const sessionData = await page.evaluate(() => {
                const raw = window.localStorage.getItem('auth:session')
                return raw ? JSON.parse(raw) : null
            })

            const token: string | null = sessionData?.token ?? null
            const businessId: number = Number(
                sessionData?.business?.business_id ??
                sessionData?.membership?.business_id ??
                0
            )

            if (!token || !businessId) {
                throw new Error('Não foi possível obter token ou businessId da sessão')
            }

            await createMembership(request, patientUserId, businessId, {}, cleanup)

            const patientPayload = {
                user_id: patientUserId,
                emergency_contact_name: 'Contato Inicial',
                emergency_contact_phone: '11999999999',
                notes_public: 'Nota inicial',
                origin: 'Playwright',
            }

            const patient = await createTestPatient(request, token, businessId, patientPayload, cleanup)
            logger.info(`Paciente criado via API com ID ${patient.user_patient_id}`)

            const patientsPage = new PatientsPage(page)
            await patientsPage.goto()
            await expect(page).toHaveURL(/\/pacientes/, { timeout: DEFAULT_TIMEOUTS.navigation })

            const updatedPayload = {
                emergency_contact_name: 'Contato Atualizado',
                notes_public: 'Nota atualizada via Playwright',
            }
            await updateTestPatient(request, token, businessId, patient.user_patient_id, updatedPayload)
            logger.info('Paciente atualizado via API')

            await page.reload()
            await patientsPage.waitForPageLoad()
            await patientsPage.search('Contato Atualizado')

            const patientCard = page.locator('.card-lg').locator('text=Contato Atualizado').first()
            await expect(patientCard).toBeVisible({ timeout: DEFAULT_TIMEOUTS.element })

            await deleteTestPatient(request, token, businessId, patient.user_patient_id)
            cleanup.unregister('patients', patient.user_patient_id)
            logger.info('Paciente deletado via API')

            await page.reload()
            await patientsPage.waitForPageLoad()
            await patientsPage.search('Contato Atualizado')
            await expect(page.locator('text=Contato Atualizado')).toHaveCount(0, { timeout: DEFAULT_TIMEOUTS.element })
        } finally {
            await cleanup.cleanup(request).catch((error) => {
                logger.warn(`Erro ao limpar dados de teste: ${String(error)}`)
            })
        }
    })
})
