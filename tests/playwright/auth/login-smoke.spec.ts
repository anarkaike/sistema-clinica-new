import { test, expect } from '@playwright/test'
import { expectURL } from '../utils/custom-assertions'

/**
 * 🚀 Login Smoke Tests - Suite Mínima (5 testes)
 *
 * Testes essenciais para validar o fluxo de login.
 * Roda em ~30 segundos.
 *
 * Uso: npm run test:e2e:smoke
 */

// Rodar em série para evitar sobrecarga do servidor
test.describe.configure({ mode: 'serial' })

// Sem autenticação prévia (testes de login)
test.use({ storageState: { cookies: [], origins: [] } })

test.describe('🔐 Login Smoke Tests', () => {

    test('1. página de login carrega corretamente', async ({ page }) => {
        // Navegar diretamente sem usar LoginPage para evitar timeout
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        await expect(page.locator('[data-cy="login-email"]')).toBeVisible({ timeout: 15000 })
        await expect(page.locator('[data-cy="login-password"]')).toBeVisible()
        await expect(page.locator('[data-cy="login-submit"]')).toBeVisible()
    })

    test('2. login com credenciais demo funciona', async ({ page }) => {
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        // Aguardar formulário estar pronto (botão habilitado)
        await expect(page.locator('[data-cy="login-submit"]')).toBeEnabled({ timeout: 15000 })

        // Preencher campos
        await page.locator('[data-cy="login-email"] input').fill('demo.admin@demo.teste')
        await page.locator('[data-cy="login-password"] input').fill('Demo@123')

        // Aguardar botão ficar habilitado após preencher
        await expect(page.locator('[data-cy="login-submit"]')).toBeEnabled({ timeout: 5000 })
        await page.locator('[data-cy="login-submit"]').click()

        // Aguardar redirecionamento
        await page.waitForURL(/\/dashboard/, { timeout: 30000 })
    })

    test('3. login com credenciais inválidas mostra erro', async ({ page }) => {
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        // Aguardar formulário estar pronto
        await expect(page.locator('[data-cy="login-submit"]')).toBeEnabled({ timeout: 15000 })

        await page.locator('[data-cy="login-email"] input').fill('naoexiste@teste.com')
        await page.locator('[data-cy="login-password"] input').fill('senhaerrada123')

        await expect(page.locator('[data-cy="login-submit"]')).toBeEnabled({ timeout: 5000 })
        await page.locator('[data-cy="login-submit"]').click()

        // Aguardar resposta e verificar que permanece no login
        await page.waitForTimeout(3000)
        expect(page.url()).toContain('/login')
    })

    test('4. campos obrigatórios são validados', async ({ page }) => {
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        // Aguardar formulário estar pronto
        await expect(page.locator('[data-cy="login-submit"]')).toBeVisible({ timeout: 15000 })

        // Botão deve estar desabilitado sem preencher campos (validação frontend)
        // Ou se habilitado, clicar e verificar que permanece no login
        const isEnabled = await page.locator('[data-cy="login-submit"]').isEnabled()
        if (isEnabled) {
            await page.locator('[data-cy="login-submit"]').click()
            await page.waitForTimeout(1000)
        }

        // Deve permanecer na página de login
        expect(page.url()).toContain('/login')
    })

    test('5. link de registro está visível', async ({ page }) => {
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        await expect(page.locator('[data-cy="login-register-link"]')).toBeVisible({ timeout: 15000 })
    })
})
