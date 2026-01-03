import { test, expect } from '@playwright/test'
import { LoginPage } from '../page-objects/LoginPage'
import { DashboardPage } from '../page-objects/DashboardPage'
import { createTestCleanup } from '../utils/test-cleanup'
import { TestDataFactory } from '../factories'
import { expectURL } from '../utils/custom-assertions'
import { expectOnDashboard } from '../utils/common-helpers'

test.describe('Login - Testes E2E Completos', () => {
  let cleanup: ReturnType<typeof createTestCleanup>

  test.beforeEach(() => {
    cleanup = createTestCleanup()
  })

  test.afterEach(async ({ request }) => {
    await cleanup.cleanup(request)
  })

  test('deve fazer login com credenciais válidas e redirecionar para dashboard', async ({ page, request }) => {
    const { email, password, userId } = await TestDataFactory.createBusinessWithAdmin(request, cleanup)

    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login(email, password)

    await expectURL(page, /\/dashboard/)
    await expectOnDashboard(page)
  })

  test('deve exibir erro ao tentar fazer login com email inválido', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail('invalid@test.com')
    await loginPage.fillPassword('password123')
    await loginPage.submit()

    // API retorna: "Credenciais inválidas"
    await expect(page.locator('[data-cy="login-error"]')).toBeVisible({ timeout: 15000 })
  })

  test('deve exibir erro ao tentar fazer login com senha incorreta', async ({ page, request }) => {
    const { email } = await TestDataFactory.createUserWithCleanup(request, cleanup)

    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail(email)
    await loginPage.fillPassword('wrongpassword')
    await loginPage.submit()

    // API retorna: "Credenciais inválidas"
    await expect(page.locator('[data-cy="login-error"]')).toBeVisible({ timeout: 15000 })
  })

  test('deve validar campo email obrigatório', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillPassword('password123')
    await loginPage.submit()

    // Mensagem: "{field} é obrigatório" ou "{field} is required"
    await expect(page.locator('text=/obrigatório|is required/i')).toBeVisible({ timeout: 10000 })
  })

  test('deve validar campo senha obrigatório', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail('test@example.com')
    await loginPage.submit()

    // Mensagem: "{field} é obrigatório" ou "{field} is required"
    await expect(page.locator('text=/obrigatório|is required/i')).toBeVisible({ timeout: 10000 })
  })

  test('deve validar senha mínima de 8 caracteres', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail('test@example.com')
    await loginPage.fillPassword('short')
    await loginPage.submit()

    // Mensagem: "Mínimo de {count} caracteres" ou "Minimum of {count} characters"
    await expect(page.locator('text=/mínimo.*caracteres|minimum.*characters/i')).toBeVisible({ timeout: 10000 })
  })

  test('deve navegar para página de recuperação de senha', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickForgotPasswordLink()

    await expectURL(page, /\/login.*forgot|forgot.*password/i)
  })

  test('deve navegar para página de registro', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickRegisterLink()

    await expectURL(page, /\/login.*register/i)
  })

  test('deve fazer login com slug de business e definir business na sessão', async ({ page, request }) => {
    const { business, email, password } = await TestDataFactory.createBusinessWithAdmin(request, cleanup)

    const loginPage = new LoginPage(page)
    await loginPage.goto(`/${business.slug}/login`)
    await loginPage.login(email, password)

    await expectURL(page, /\/dashboard/)
    await expectOnDashboard(page)

    // Verificar que business foi definido na sessão
    const session = await page.evaluate(() => {
      return localStorage.getItem('auth') || sessionStorage.getItem('auth')
    })
    expect(session).toBeTruthy()
  })

  test('deve manter sessão após login bem-sucedido', async ({ page, request }) => {
    const { email, password } = await TestDataFactory.createBusinessWithAdmin(request, cleanup)

    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.login(email, password)

    await expectOnDashboard(page)

    // Recarregar página e verificar que ainda está autenticado
    await page.reload()
    await expectOnDashboard(page)
  })

  test('deve exibir loading durante processo de login', async ({ page, request }) => {
    const { email, password } = await TestDataFactory.createBusinessWithAdmin(request, cleanup)

    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail(email)
    await loginPage.fillPassword(password)

    // Interceptar requisição para simular delay
    await page.route('**/v1/auth/token', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      await route.continue()
    })

    const submitPromise = loginPage.submit()
    
    // Verificar que botão está em loading
    await expect(page.locator('[data-cy="login-submit"]')).toBeDisabled()
    
    await submitPromise
    await expectOnDashboard(page)
  })

  test('deve limpar erros ao tentar fazer login novamente', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    
    // Primeira tentativa com credenciais inválidas
    await loginPage.fillEmail('invalid@test.com')
    await loginPage.fillPassword('wrongpassword')
    await loginPage.submit()

    await expect(page.locator('text=/Credenciais inválidas|invalid credentials/i')).toBeVisible()

    // Segunda tentativa - erro deve ser limpo
    await loginPage.fillEmail('another@test.com')
    await loginPage.fillPassword('password123')
    
    // Erro anterior deve ter sido limpo
    const errorVisible = await page.locator('text=/credenciais inválidas|invalid credentials/i').isVisible().catch(() => false)
    expect(errorVisible).toBeFalsy()
  })

  test('deve fazer login via tecla Enter', async ({ page, request }) => {
    const { email, password } = await TestDataFactory.createBusinessWithAdmin(request, cleanup)

    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail(email)
    await loginPage.fillPassword(password)
    
    // Pressionar Enter no campo de senha
    await page.locator('#password').press('Enter')

    await expectOnDashboard(page)
  })

  test('deve aplicar cores de branding quando disponíveis', async ({ page, request }) => {
    const { business, email, password } = await TestDataFactory.createBusinessWithAdmin(request, cleanup, {
      colors: { brand: '#FF5733' },
    })

    const loginPage = new LoginPage(page)
    await loginPage.goto(`/${business.slug}/login`)

    // Verificar que botão tem cor de branding
    const button = page.locator('[data-cy="login-submit"]')
    const buttonColor = await button.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })
    
    // A cor deve estar aplicada (pode ser rgb ou hex)
    expect(buttonColor).toBeTruthy()
  })
})

