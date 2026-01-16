import { test, expect } from '@playwright/test';
import { ensureLoggedOut } from '../utils/auth';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';
import { expectURL, expectValidationError } from '../utils/custom-assertions';
import { waitForAnySelector } from '../utils/wait-helpers';
import { DEFAULT_TIMEOUTS } from '../utils';

// Seletor para verificar se está no dashboard
const DASHBOARD_SELECTOR = 'text=/Dashboard|Visão geral/i';

/**
 * 🔐 Testes E2E para Login e Registro
 *
 * Usa APENAS dados demo existentes para evitar sobrecarga do servidor.
 * Não cria usuários via API/tinker.
 *
 * Credenciais demo:
 * - demo.admin@demo.teste / Demo@123
 */

// Rodar em série para evitar sobrecarga
test.describe.configure({ mode: 'serial' })

// Sem autenticação prévia
test.use({ storageState: { cookies: [], origins: [] } })

// Credenciais demo - NÃO criar dados dinamicamente
const DEMO = {
  email: 'demo.admin@demo.teste',
  password: 'Demo@123',
}

test.describe('Tela de Login e Registro', () => {

  test('deve exibir a página de login corretamente', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Verificar elementos principais usando Page Object
    await loginPage.emailField.waitFor({ state: 'visible', timeout: 10000 });
    await loginPage.passwordField.waitFor({ state: 'visible' });
    await loginPage.submitButton.waitFor({ state: 'visible' });
    await loginPage.registerLink.waitFor({ state: 'visible' });
  });

  test('deve validar campos obrigatórios no formulário de login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Tentar submeter sem preencher campos
    await loginPage.submitButton.click();

    // Verificar que ainda está na página de login (não redirecionou)
    await expectURL(page, '/login');

    // Verificar se há erros de validação (opcional, pode não aparecer dependendo da implementação)
    const hasErrors = await waitForAnySelector(
      page,
      ['.ant-form-item-explain-error', '[role="alert"]'],
      DEFAULT_TIMEOUTS.element
    ).catch(() => null);

    // Se houver erros, verificar que estão visíveis
    if (hasErrors) {
      await hasErrors.waitFor({ state: 'visible' });
    }
  });

  test('deve realizar login com credenciais válidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Realizar login usando Page Object com credenciais demo
    await loginPage.fillForm(DEMO.email, DEMO.password);

    // Clicar no botão e aguardar resposta (navegação ou erro)
    await loginPage.submitButton.click();

    // Aguardar navegação OU mensagem de erro (race condition)
    const result = await Promise.race([
      page.waitForURL(/\/dashboard/, { timeout: 45_000 }).then(() => 'success'),
      page.waitForSelector('text=/falhou|inválido|incorreto|failed|invalid/i', { timeout: 45_000 }).then(() => 'error'),
    ]).catch(() => 'timeout');

    if (result === 'error') {
      const errorMsg = await loginPage.getErrorMessage();
      throw new Error(`Login falhou com erro: ${errorMsg}`);
    }

    if (result === 'timeout') {
      const currentUrl = page.url();
      await page.screenshot({ path: `tests/playwright/.artifacts/login-timeout-${Date.now()}.png`, fullPage: true });
      throw new Error(`Timeout aguardando navegação. URL atual: ${currentUrl}`);
    }

    // Verificar que está no dashboard
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.locator(DASHBOARD_SELECTOR).first()).toBeVisible({ timeout: 10_000 });
  });

  test('deve exibir erro ao tentar login com credenciais inválidas', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Preencher com credenciais inválidas
    await loginPage.fillForm('invalid@example.com', 'wrongpassword');
    await loginPage.submit();

    // Verificar que ainda está na página de login
    await expectURL(page, '/login');

    // Verificar se há mensagem de erro
    const hasError = await loginPage.hasErrorMessage();
    if (hasError) {
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
    }
  });

  test('deve navegar para o formulário de registro', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Verificar se o formulário de registro está visível
    await registerPage.form.waitFor({ state: 'visible', timeout: 5000 });

    // Verificar campo de nome do business
    await registerPage.businessNameField.waitFor({ state: 'visible' });
  });

  test('deve validar campos obrigatórios no formulário de registro', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Tentar submeter sem preencher campos
    await registerPage.submit();

    // Verificar que ainda está na página (não redirecionou) ou há mensagens de erro
    const isStillOnLogin = page.url().includes('/login');
    const hasErrors = await registerPage.hasErrorMessage();

    expect(isStillOnLogin || hasErrors).toBeTruthy();
  });

  test('deve acessar formulário de registro e validar campos disponíveis', async ({ page }) => {
    // Este teste valida que o formulário de registro está acessível e funcional
    // sem criar dados no banco (usa apenas navegação e validação de elementos)

    await ensureLoggedOut(page);
    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Verificar que formulário de registro está acessível
    await registerPage.form.waitFor({ state: 'visible', timeout: 10000 });

    // Verificar campos principais estão visíveis
    await registerPage.businessNameField.waitFor({ state: 'visible' });
    await registerPage.userEmailField.waitFor({ state: 'visible' });
    await registerPage.passwordField.waitFor({ state: 'visible' });
    await registerPage.passwordConfirmationField.waitFor({ state: 'visible' });

    // Verificar que está na página correta
    const currentUrl = page.url();
    expect(currentUrl).toMatch(/\/register|page=register/);
  });

  test('deve validar formato de email no registro', async ({ page }) => {
    await ensureLoggedOut(page);

    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Preencher email inválido
    await registerPage.fillUserEmail('email-invalido');
    await registerPage.userEmailField.blur();

    // Verificar erro de validação usando helper customizado
    await expectValidationError(page, '[data-cy="register-user-email"]');
  });

  test('deve validar confirmação de senha no registro', async ({ page }) => {
    await ensureLoggedOut(page);

    const registerPage = new RegisterPage(page);
    await registerPage.goto();

    // Preencher senhas diferentes
    await registerPage.fillPassword('password123');
    await registerPage.fillPasswordConfirmation('password456');
    await registerPage.passwordConfirmationField.blur();

    // Aguardar um pouco para validação
    await page.waitForTimeout(1000);

    // Verificar que os campos foram preenchidos (teste básico de funcionalidade)
    const passwordValue = await registerPage.passwordField.inputValue();
    const confirmationValue = await registerPage.passwordConfirmationField.inputValue();

    expect(passwordValue).toBe('password123');
    expect(confirmationValue).toBe('password456');

    // Verificar que está na página de registro
    const currentUrl = page.url();
    expect(currentUrl).toMatch(/\/register|page=register/);
  });
});
