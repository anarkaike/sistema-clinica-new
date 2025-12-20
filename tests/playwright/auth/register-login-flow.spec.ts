import { test, expect } from '@playwright/test';
import { deleteTestUserByEmail } from '../utils/laravel-helpers';

/**
 * Teste E2E completo do fluxo de cadastro, login e logout
 *
 * Este teste simula o fluxo completo:
 * 1. Cadastrar um novo business
 * 2. Fazer login automaticamente após cadastro
 * 3. Deslogar
 * 4. Fazer login novamente com as credenciais criadas
 */

test.describe('Fluxo Completo: Cadastro -> Login -> Logout -> Login', () => {
  let testEmail: string;
  let testPassword: string;
  let testBusinessName: string;

  test.beforeEach(() => {
    // Gerar dados únicos para cada teste
    const timestamp = Date.now();
    testEmail = `test-e2e-flow-${timestamp}@example.com`;
    testPassword = 'password123456';
    testBusinessName = `Clínica Teste E2E Flow ${timestamp}`;
  });

  test.afterEach(async ({ request }) => {
    // Limpar usuário criado após cada teste
    if (testEmail) {
      try {
        await deleteTestUserByEmail(testEmail, request);
      } catch (error) {
        console.warn(`Não foi possível deletar usuário de teste ${testEmail}:`, error);
      }
    }
  });

  test('deve completar fluxo completo: cadastro -> login automático -> logout -> login manual', async ({ page }) => {
    // PASSO 1: Limpar sessão e navegar para página de login
    await page.context().clearCookies();
    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    // Verificar se não foi redirecionado para dashboard (usuário autenticado)
    if (page.url().includes('/dashboard')) {
      await page.goto('/logout');
      await page.waitForURL(/\/login/, { timeout: 5000 });
      await page.waitForLoadState('networkidle');
    }

    // PASSO 2: Navegar para formulário de registro
    // Aguardar página carregar completamente
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Tentar encontrar link de registro usando data-cy ou fallback
    let registerLink = page.locator('[data-cy="login-register-link"]');
    if (!(await registerLink.isVisible({ timeout: 3000 }).catch(() => false))) {
      // Fallback: procurar por texto
      registerLink = page.locator('button, a').filter({ hasText: /Cadastre-se|Registrar|Cadastrar/i }).first();
    }

    await expect(registerLink).toBeVisible({ timeout: 10000 });
    await registerLink.click();
    await page.waitForTimeout(1000);

    // PASSO 3: Preencher formulário de cadastro
    await page.waitForSelector('[data-cy="register-form"]', { timeout: 10000 });

    // Nome do business
    const businessNameField = page.locator('[data-cy="register-business-name"] input');
    await businessNameField.fill(testBusinessName);
    await page.waitForTimeout(300);

    // Market Vertical - usar seletor mais específico para o select clicável
    const marketVerticalSelector = page.locator('[data-cy="register-market-vertical"] .ant-select-selector, #market_vertical_id .ant-select-selector').first();
    await expect(marketVerticalSelector).toBeVisible({ timeout: 10000 });
    await marketVerticalSelector.click();
    await page.waitForTimeout(500);

    // Selecionar primeira opção disponível
    const firstOption = page.locator('.ant-select-item-option').first();
    await firstOption.waitFor({ state: 'visible', timeout: 5000 }).catch(() => { });
    if (await firstOption.isVisible().catch(() => false)) {
      await firstOption.click();
      await page.waitForTimeout(300);
    }

    // Nome do usuário
    const userNameField = page.locator('[data-cy="register-user-name"] input');
    await userNameField.fill('Usuário Teste E2E Flow');
    await page.waitForTimeout(300);

    // Email
    const emailField = page.locator('[data-cy="register-user-email"] input');
    await emailField.fill(testEmail);
    await page.waitForTimeout(300);

    // Senha
    const passwordField = page.locator('[data-cy="register-password"] input');
    await passwordField.fill(testPassword);
    await page.waitForTimeout(300);

    // Confirmação de senha
    const passwordConfirmationField = page.locator('[data-cy="register-password-confirmation"] input');
    await passwordConfirmationField.fill(testPassword);
    await page.waitForTimeout(300);

    // PASSO 4: Submeter formulário de cadastro
    const submitButton = page.locator('[data-cy="register-submit"]');
    await expect(submitButton).toBeVisible();

    // Verificar se há erros de validação antes de submeter
    await page.waitForTimeout(500);
    const validationErrors = page.locator('.ant-form-item-explain-error, [role="alert"]');
    const hasValidationErrors = await validationErrors.count() > 0;

    if (hasValidationErrors) {
      const errorTexts = await Promise.all(
        (await validationErrors.all()).map(el => el.textContent())
      );
      throw new Error(`Erros de validação encontrados antes do submit: ${errorTexts.join(', ')}`);
    }

    await submitButton.click();

    // PASSO 5: Aguardar redirecionamento para dashboard (login automático após cadastro)
    // Aguardar navegação SPA do Inertia.js
    await page.waitForLoadState('networkidle');

    // Aguardar até que a URL mude ou elementos do dashboard apareçam
    const dashboardIndicators = [
      page.locator('text=/Dashboard|Visão geral/i').first(),
      page.locator('[data-testid="dashboard"]').first(),
      page.locator('text=/Agendamentos|appointments/i').first(),
    ];

    let foundDashboard = false;
    let urlChanged = false;

    // Tentar aguardar URL primeiro
    try {
      urlChanged = await page.waitForURL(/\/dashboard/, { timeout: 15000 });
    } catch {
      // Continuar tentando encontrar elementos
    }

    // Se URL mudou, verificar elementos
    if (urlChanged) {
      for (const indicator of dashboardIndicators) {
        try {
          await indicator.waitFor({ state: 'visible', timeout: 10000 });
          foundDashboard = true;
          break;
        } catch {
          continue;
        }
      }
    } else {
      // Se URL não mudou, tentar encontrar elementos do dashboard
      for (const indicator of dashboardIndicators) {
        try {
          await indicator.waitFor({ state: 'visible', timeout: 15000 });
          foundDashboard = true;
          break;
        } catch {
          continue;
        }
      }
    }

    // Se não encontrou indicadores nem URL mudou, verificar erros
    if (!foundDashboard && !urlChanged) {
      const currentUrl = page.url();

      // Verificar se há mensagem de erro
      const errorMessage = page.locator('text=/erro|error|falhou|failed|inválido|invalid|obrigatório|required/i').first();
      if (await errorMessage.isVisible({ timeout: 2000 }).catch(() => false)) {
        const errorText = await errorMessage.textContent();
        throw new Error(`Cadastro falhou: ${errorText}. URL atual: ${currentUrl}`);
      }

      // Verificar erros de validação
      const validationErrorCount = await validationErrors.count();
      if (validationErrorCount > 0) {
        const errorTexts = await Promise.all(
          (await validationErrors.all()).map(el => el.textContent())
        );
        throw new Error(`Erros de validação após submit: ${errorTexts.join(', ')}. URL atual: ${currentUrl}`);
      }

      throw new Error(`Cadastro não redirecionou para dashboard. URL atual: ${currentUrl}`);
    }

    // PASSO 6: Fazer logout
    // Tentar encontrar o menu de usuário primeiro
    const userMenuButton = page.locator('[data-cy="user-menu-button"]');

    if (await userMenuButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      // Clicar no menu de usuário
      await userMenuButton.click();
      await page.waitForTimeout(500);

      // Clicar no botão de logout do menu
      const logoutButton = page.locator('[data-cy="user-menu-logout"]');
      await expect(logoutButton).toBeVisible({ timeout: 5000 });
      await logoutButton.click();
    } else {
      // Fallback: tentar botão de logout na sidebar
      const sidebarLogoutButton = page.locator('[data-cy="sidebar-logout"]');
      if (await sidebarLogoutButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await sidebarLogoutButton.click();
      } else {
        // Último recurso: acessar rota diretamente
        await page.goto('/logout');
      }
    }

    // Aguardar redirecionamento para login
    await page.waitForURL(/\/login/, { timeout: 10000 });
    expect(page.url()).toContain('/login');

    // PASSO 7: Fazer login manualmente com as credenciais criadas
    await page.waitForSelector('[data-cy="login-email"]', { timeout: 10000 });

    // Preencher formulário de login
    const loginEmailField = page.locator('[data-cy="login-email"] input');
    await loginEmailField.fill(testEmail);
    await page.waitForTimeout(300);

    const loginPasswordField = page.locator('[data-cy="login-password"] input');
    await loginPasswordField.fill(testPassword);
    await page.waitForTimeout(300);

    // Submeter formulário de login
    const loginSubmitButton = page.locator('[data-cy="login-submit"]');
    await expect(loginSubmitButton).toBeVisible();
    await loginSubmitButton.click();

    // PASSO 8: Aguardar redirecionamento para dashboard novamente
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verificar se está no dashboard novamente
    foundDashboard = false;
    for (const indicator of dashboardIndicators) {
      try {
        await indicator.waitFor({ state: 'visible', timeout: 15000 });
        foundDashboard = true;
        break;
      } catch {
        continue;
      }
    }

    // Se não encontrou indicadores, verificar URL
    if (!foundDashboard) {
      const urlChanged = await page.waitForURL(/\/dashboard/, { timeout: 15000 }).catch(() => false);
      const currentUrl = page.url();

      if (!urlChanged && !currentUrl.includes('/dashboard')) {
        // Verificar se há mensagem de erro
        const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid|erro|error/i').first();
        if (await errorMessage.isVisible({ timeout: 2000 }).catch(() => false)) {
          const errorText = await errorMessage.textContent();
          throw new Error(`Login falhou após logout: ${errorText}`);
        }
        throw new Error(`Login não redirecionou para dashboard. URL atual: ${currentUrl}`);
      }
    }

    // Verificar que o login foi bem-sucedido verificando elementos do dashboard
    const dashboardTitle = page.locator('text=/Dashboard|Visão geral/i').first();
    await expect(dashboardTitle).toBeVisible({ timeout: 10000 });
  });
});

