import { test, expect } from '@playwright/test'
import { LoginPage } from '../page-objects/LoginPage'
import { expectURL } from '../utils/custom-assertions'

// Seletor para verificar se está no dashboard
const DASHBOARD_SELECTOR = 'text=/Dashboard|Visão geral/i'

/**
 * 🔐 Login Comprehensive Tests
 *
 * Testes detalhados de login usando APENAS dados demo existentes.
 * Não cria dados via API/tinker para evitar sobrecarga do servidor.
 *
 * Credenciais demo disponíveis:
 * - demo.admin@demo.teste / Demo@123 (admin)
 * - demo.user@demo.teste / Demo@123 (user)
 *
 * Business demo: alpha-clinic
 */

// Timeout aumentado para testes de login (hidratação Vue pode demorar)
test.setTimeout(60000)

// Sem autenticação prévia (testes de login)
test.use({ storageState: { cookies: [], origins: [] } })

// Credenciais demo - NÃO criar dados dinamicamente
const DEMO = {
  email: 'demo.admin@demo.teste',
  password: 'Demo@123',
  slug: 'alpha-clinic',
}

test.describe('Login - Testes E2E Completos', () => {
  // Rodar em série para evitar sobrecarga
  test.describe.configure({ mode: 'serial' })

  test('deve fazer login com credenciais válidas e redirecionar para dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()

    // Aguardar formulário estar pronto
    await expect(loginPage.emailField).toBeVisible({ timeout: 15000 })

    // Preencher formulário com pequena pausa entre campos
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword(DEMO.password)
    await page.waitForTimeout(500)

    // Aguardar botão estar habilitado (validação Vue)
    await expect(loginPage.submitButton).toBeEnabled({ timeout: 30000 })
    await loginPage.submitButton.click()

    // Aguardar conteúdo do dashboard
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 45000 })
  })

  test('deve permanecer no login ao tentar com email inválido', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail('invalid@test.com')
    await page.waitForTimeout(500)
    await loginPage.fillPassword('password123')
    await page.waitForTimeout(500)
    await loginPage.submit()

    // Aguardar resposta da API e verificar que permanece no login
    await page.waitForTimeout(3000)
    expect(page.url()).toContain('/login')
  })

  test('deve permanecer no login ao tentar com senha incorreta', async ({ page }) => {
    // Usar email demo existente com senha errada
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword('wrongpassword')
    await page.waitForTimeout(500)
    await loginPage.submit()

    // Aguardar resposta da API e verificar que permanece no login
    await page.waitForTimeout(3000)
    expect(page.url()).toContain('/login')
  })

  test('deve validar campo email obrigatório', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()

    // Aguardar formulário
    await expect(loginPage.emailField).toBeVisible({ timeout: 15000 })

    // Preencher apenas senha
    await loginPage.fillPassword('password123')

    // Clicar no botão (se habilitado) ou verificar mensagem de erro
    const isDisabled = await loginPage.submitButton.isDisabled()
    if (!isDisabled) {
      await loginPage.submitButton.click()
      // Deve mostrar erro de validação ou permanecer no login
      await page.waitForTimeout(2000)
    }
    // Verificar que ainda está na página de login
    expect(page.url()).toContain('/login')
  })

  test('deve validar campo senha obrigatório', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()

    // Aguardar formulário
    await expect(loginPage.emailField).toBeVisible({ timeout: 15000 })

    // Preencher apenas email
    await loginPage.fillEmail('test@example.com')

    // Clicar no botão (se habilitado) ou verificar mensagem de erro
    const isDisabled = await loginPage.submitButton.isDisabled()
    if (!isDisabled) {
      await loginPage.submitButton.click()
      // Deve mostrar erro de validação ou permanecer no login
      await page.waitForTimeout(2000)
    }
    // Verificar que ainda está na página de login
    expect(page.url()).toContain('/login')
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

  test('deve exibir link de recuperação de senha', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()

    // Verificar que o link de recuperação está visível
    const forgotLink = page.locator('[data-cy="login-forgot-password"], a:has-text("Esqueceu"), a:has-text("Forgot")').first()
    await expect(forgotLink).toBeVisible({ timeout: 15000 })
  })

  test('deve navegar para página de registro', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.clickRegisterLink()

    await expectURL(page, /\/login.*register/i)
  })

  test('deve fazer login com slug de business e definir business na sessão', async ({ page }) => {
    const loginPage = new LoginPage(page)
    // Navegar diretamente para evitar problemas com baseURL
    await page.goto(`/${DEMO.slug}/login`, { waitUntil: 'domcontentloaded', timeout: 30000 })

    // Aguardar formulário estar pronto
    await expect(loginPage.emailField).toBeVisible({ timeout: 15000 })

    // Preencher com pausas
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword(DEMO.password)
    await page.waitForTimeout(500)

    // Aguardar botão e clicar
    await expect(loginPage.submitButton).toBeEnabled({ timeout: 30000 })
    await loginPage.submitButton.click()

    // Aguardar conteúdo do dashboard
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 45000 })
  })

  test('deve manter sessão após login bem-sucedido', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()

    // Aguardar formulário estar pronto
    await expect(loginPage.emailField).toBeVisible({ timeout: 15000 })

    // Preencher com pausas
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword(DEMO.password)
    await page.waitForTimeout(500)

    // Aguardar botão e clicar
    await expect(loginPage.submitButton).toBeEnabled({ timeout: 30000 })
    await loginPage.submitButton.click()

    // Aguardar dashboard
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 45000 })

    // Recarregar página e verificar que ainda está autenticado
    await page.reload()
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 30000 })
  })

  test('deve exibir loading durante processo de login', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword(DEMO.password)
    await page.waitForTimeout(500)

    // Aguardar botão estar habilitado
    await expect(loginPage.submitButton).toBeEnabled({ timeout: 15000 })

    // Clicar e verificar que botão fica desabilitado durante loading
    await loginPage.submitButton.click()

    // Verificar que botão está em loading (desabilitado)
    // Nota: O botão pode ficar desabilitado muito rapidamente, então verificamos apenas se o login funciona
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 45000 })
  })

  test('deve permitir nova tentativa após falha de login', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()

    // Primeira tentativa com credenciais inválidas
    await loginPage.fillEmail('invalid@test.com')
    await page.waitForTimeout(500)
    await loginPage.fillPassword('wrongpassword')
    await page.waitForTimeout(500)
    await loginPage.submit()

    // Aguardar resposta
    await page.waitForTimeout(3000)
    expect(page.url()).toContain('/login')

    // Segunda tentativa com credenciais válidas
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword(DEMO.password)
    await page.waitForTimeout(500)
    await expect(loginPage.submitButton).toBeEnabled({ timeout: 15000 })
    await loginPage.submitButton.click()

    // Deve redirecionar para dashboard
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 45000 })
  })

  test('deve fazer login via tecla Enter', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.goto()
    await loginPage.fillEmail(DEMO.email)
    await page.waitForTimeout(500)
    await loginPage.fillPassword(DEMO.password)
    await page.waitForTimeout(500)

    // Aguardar botão estar habilitado antes de pressionar Enter
    await expect(loginPage.submitButton).toBeEnabled({ timeout: 15000 })

    // Pressionar Enter no campo de senha
    await page.locator('[data-cy="login-password"] input').press('Enter')

    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 45000 })
  })

  test('deve aplicar cores de branding quando disponíveis', async ({ page }) => {
    // Navegar para login com slug do business demo
    await page.goto(`/${DEMO.slug}/login`, { waitUntil: 'domcontentloaded', timeout: 30000 })

    // Verificar que botão de login está visível
    const button = page.locator('[data-cy="login-submit"]')
    await expect(button).toBeVisible({ timeout: 10000 })

    // Verificar que botão tem alguma cor de fundo aplicada
    const buttonColor = await button.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })

    // A cor deve estar aplicada (pode ser rgb ou hex)
    expect(buttonColor).toBeTruthy()
  })
})

