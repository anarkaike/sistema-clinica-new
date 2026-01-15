import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { DashboardPage } from '../page-objects/DashboardPage';
import { logout } from '../utils/logout-helpers';
import { ensureLoggedOut } from '../utils/auth';
import { createLogger } from '../utils/logger';

const logger = createLogger('[REGISTER-FLOW]');

/**
 * 🧪 Teste E2E do fluxo de Login e Logout usando dados DEMO
 *
 * Este teste simula o fluxo completo:
 * 1. Fazer login com credenciais demo existentes
 * 2. Verificar acesso ao dashboard
 * 3. Fazer logout
 * 4. Fazer login novamente
 *
 * NOTA: O teste de REGISTRO real foi movido para testes manuais
 * pois cria dados no banco e pode conflitar com outros testes.
 */

// Credenciais demo - NÃO criar dados dinamicamente
const DEMO = {
  email: 'demo.admin@demo.teste',
  password: 'Demo@123',
}

// Rodar em série para evitar conflitos de sessão
test.describe.configure({ mode: 'serial' })

// Sem autenticação prévia (limpar storage)
test.use({ storageState: { cookies: [], origins: [] } })

test.describe('Fluxo Completo: Login -> Dashboard -> Logout -> Login', () => {
  test('deve fazer login, acessar dashboard, logout e login novamente', async ({ page }) => {
    // === PASSO 1: Garantir logout inicial ===
    await ensureLoggedOut(page)
    logger.info('Estado inicial: deslogado')

    // === PASSO 2: Login com credenciais demo ===
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login(DEMO.email, DEMO.password)
    logger.info('Login realizado com credenciais demo')

    // === PASSO 3: Verificar acesso ao dashboard ===
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 45000 })
    logger.info('Dashboard acessado com sucesso')

    // Verificar que elementos do dashboard estão visíveis
    const dashboardContent = page.locator('text=/Dashboard|Visão geral/i').first()
    await expect(dashboardContent).toBeVisible({ timeout: 15000 })
    logger.info('Conteúdo do dashboard visível')

    // === PASSO 4: Logout ===
    await logout(page)
    logger.info('Logout realizado')

    // Verificar que voltou para login
    await expect(page).toHaveURL(/\/login/, { timeout: 15000 })
    logger.info('Redirecionado para página de login após logout')

    // === PASSO 5: Login novamente ===
    await loginPage.login(DEMO.email, DEMO.password)
    logger.info('Segundo login realizado')

    // Verificar acesso ao dashboard novamente
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 45000 })
    logger.info('Dashboard acessado novamente após segundo login')

    logger.info('✅ Fluxo completo testado com sucesso!')
  })

  test('deve verificar que sessão persiste durante navegação', async ({ page }) => {
    // Login inicial
    await ensureLoggedOut(page)
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login(DEMO.email, DEMO.password)

    await expect(page).toHaveURL(/\/dashboard/, { timeout: 45000 })
    logger.info('Login inicial realizado')

    // Navegar para outra página (ex: usuários)
    await page.goto('/users', { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(2000)

    // Verificar que ainda está autenticado (não foi redirecionado para login)
    const currentUrl = page.url()
    expect(currentUrl).not.toContain('/login')
    logger.info('Sessão mantida após navegação para /users')

    // Voltar para dashboard
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(2000)

    await expect(page).toHaveURL(/\/dashboard/)
    logger.info('✅ Sessão persistiu durante navegação')
  })
})
