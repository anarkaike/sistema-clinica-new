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
        test.setTimeout(120000); // 2 minutos para operações de CRUD completas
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

            // Navegar para pacientes e buscar (sem reload desnecessário)
            await patientsPage.goto()
            await patientsPage.search('Paciente Playwright')

            // Verificar se paciente aparece na listagem (busca por nome do usuário)
            const patientCard = page.locator('text=Paciente Playwright').first()
            await expect(patientCard).toBeVisible({ timeout: DEFAULT_TIMEOUTS.element })
            logger.info('Paciente encontrado na listagem após atualização')

            await deleteTestPatient(request, token, businessId, patient.user_patient_id)
            cleanup.unregister('patients', patient.user_patient_id)
            logger.info('Paciente deletado via API')

            // Recarregar página e verificar que paciente não existe mais
            await page.reload()
            await patientsPage.waitForPageLoad()
            await expect(page.locator('text=Paciente Playwright')).toHaveCount(0, { timeout: DEFAULT_TIMEOUTS.element })
            logger.info('Paciente não aparece mais na listagem após deleção')
        } finally {
            await cleanup.cleanup(request).catch((error) => {
                logger.warn(`Erro ao limpar dados de teste: ${String(error)}`)
            })
        }
    })
})
