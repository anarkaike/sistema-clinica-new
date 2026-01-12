import { test, expect } from '@playwright/test'
import { createLogger } from '../utils/logger'
import {
    authenticateWithRole,
    DEFAULT_TIMEOUTS,
} from '../utils'
import { PatientsPage } from '../page-objects/PatientsPage'

const logger = createLogger('[PATIENTS-CRUD]')

/**
 * Teste de Navegação e Busca de Pacientes usando dados DEMO
 *
 * IMPORTANTE: Este teste usa pacientes do PatientsDemoSeeder.
 * Não cria novos dados, apenas valida navegação e busca na UI.
 *
 * Pacientes demo disponíveis:
 * - Nome: "Paciente Demo 1" até "Paciente Demo 10"
 * - Email: paciente.demo1@teste.com até paciente.demo10@teste.com
 */
test.describe.skip('Pacientes - navegação e busca', () => {
    test('deve navegar para página de pacientes e buscar paciente demo', async ({
        page,
        request,
    }) => {
        test.setTimeout(60000); // 60s - mais tempo para estabilizar

        // Autenticação via API direta (rápida)
        await authenticateWithRole(page, request, 'admin')
        logger.info('Autenticação via API concluída')

        // Navegar diretamente para página de pacientes
        await page.goto('http://127.0.0.1:8000/pacientes', { waitUntil: 'domcontentloaded' })

        // Aguardar um pouco para estabilização
        await page.waitForTimeout(2000)

        await expect(page).toHaveURL(/\/pacientes/, { timeout: 30000 })
        logger.info('Navegação para página de pacientes concluída')

        // Aguardar página carregar completamente
        const patientsPage = new PatientsPage(page)
        await patientsPage.waitForPageLoad()
        logger.info('Página de pacientes carregada')

        // Buscar paciente demo existente
        await patientsPage.search('Paciente Demo 1')
        logger.info('Busca realizada: Paciente Demo 1')

        // Verificar se paciente aparece na listagem
        const patientCard = page.locator('text=Paciente Demo 1').first()
        await expect(patientCard).toBeVisible({ timeout: 15000 })
        logger.info(' Paciente Demo 1 encontrado na listagem')

        // Testar busca por outro paciente
        await patientsPage.search('Paciente Demo 2')
        logger.info('Busca realizada: Paciente Demo 2')

        const patientCard2 = page.locator('text=Paciente Demo 2').first()
        await expect(patientCard2).toBeVisible({ timeout: DEFAULT_TIMEOUTS.element })
        logger.info(' Paciente Demo 2 encontrado na listagem')

        // Limpar busca e verificar que lista completa aparece
        await patientsPage.search('')
        logger.info('Busca limpa - verificando lista completa')

        // Verificar que múltiplos pacientes aparecem
        const patientCards = page.locator('.card-lg')
        await expect(patientCards.first()).toBeVisible({ timeout: DEFAULT_TIMEOUTS.element })
        logger.info(' Lista de pacientes visível após limpar busca')

        logger.info(' Teste de navegação e busca concluído com sucesso!')
    })
})
