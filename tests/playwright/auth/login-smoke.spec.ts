import { test, expect } from '@playwright/test'
import { expectURL } from '../utils/custom-assertions'

/**
 * 🚀 Testes Smoke de Login - Suite Mínima (5 testes)
 *
 * Testes essenciais para validar o fluxo de login.
 * Roda em ~30 segundos.
 *
 * Uso: npm run test:e2e:smoke
 */

// Timeout aumentado para hidratação Vue
test.setTimeout(60000)

// Rodar em série para evitar sobrecarga do servidor
test.describe.configure({ mode: 'serial' })

// Sem autenticação prévia (testes de login)
test.use({ storageState: { cookies: [], origins: [] } })

test.describe('🔐 Testes Smoke de Login', () => {

    test('1. página de login carrega corretamente', async ({ page }) => {
        test.setTimeout(30000)
        // Navegar diretamente sem usar LoginPage para evitar timeout
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        await expect(page.locator('[data-cy="login-email"]')).toBeVisible({ timeout: 15000 })
        await expect(page.locator('[data-cy="login-password"]')).toBeVisible()
        await expect(page.locator('[data-cy="login-submit"]')).toBeVisible()
    })

    test('2. login com credenciais demo funciona', async ({ page }) => {
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        // Aguardar formulário estar pronto
        await expect(page.locator('[data-cy="login-email"]')).toBeVisible({ timeout: 15000 })

        // Preencher campos usando pressSequentially para disparar eventos Vue
        const emailField = page.locator('[data-cy="login-email"] input')
        await emailField.click()
        await emailField.clear()
        await emailField.pressSequentially('demo.admin@demo.teste', { delay: 10 })
        await emailField.blur()

        await page.waitForTimeout(300)

        const passField = page.locator('[data-cy="login-password"] input')
        await passField.click()
        await passField.clear()
        await passField.pressSequentially('Demo@123', { delay: 10 })
        await passField.blur()

        await page.waitForTimeout(300)

        // Aguardar botão ficar habilitado após preencher
        await expect(page.locator('[data-cy="login-submit"]')).toBeEnabled({ timeout: 15000 })
        await page.locator('[data-cy="login-submit"]').click()

        // Aguardar conteúdo do dashboard (mais confiável que URL)
        await expect(page.locator('text=/Dashboard|Visão geral/i').first()).toBeVisible({ timeout: 45000 })
    })

    test('3. login com credenciais inválidas permanece no login', async ({ page }) => {
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        // Aguardar formulário estar pronto
        await expect(page.locator('[data-cy="login-email"]')).toBeVisible({ timeout: 15000 })

        // Preencher campos usando pressSequentially
        const emailField = page.locator('[data-cy="login-email"] input')
        await emailField.click()
        await emailField.clear()
        await emailField.pressSequentially('naoexiste@teste.com', { delay: 10 })
        await emailField.blur()

        await page.waitForTimeout(300)

        const passField = page.locator('[data-cy="login-password"] input')
        await passField.click()
        await passField.clear()
        await passField.pressSequentially('senhaerrada123', { delay: 10 })
        await passField.blur()

        await page.waitForTimeout(300)

        await expect(page.locator('[data-cy="login-submit"]')).toBeEnabled({ timeout: 15000 })
        await page.locator('[data-cy="login-submit"]').click()

        // Aguardar resposta e verificar que permanece no login
        await page.waitForTimeout(3000)
        expect(page.url()).toContain('/login')
    })

    test('4. campos obrigatórios são validados', async ({ page }) => {
        test.setTimeout(30000)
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
        test.setTimeout(30000)
        await page.goto('/login', { timeout: 30000, waitUntil: 'domcontentloaded' })

        await expect(page.locator('[data-cy="login-register-link"]')).toBeVisible({ timeout: 15000 })
    })
})
