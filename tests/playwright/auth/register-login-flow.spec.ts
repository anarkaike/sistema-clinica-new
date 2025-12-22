import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { DashboardPage } from '../page-objects/DashboardPage';
import { navigateTo, waitForInertiaNavigation, waitForURL } from '../utils';
import { expectURL } from '../utils/custom-assertions';
import { waitForAnySelector } from '../utils/wait-helpers';
import { createTestCleanup } from '../utils/test-cleanup';
import { TestDataFactory } from '../factories';
import { ensureLoggedOut } from '../utils/auth';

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
  const cleanup = createTestCleanup();

  test.beforeEach(() => {
    // Gerar dados únicos usando Factory
    testEmail = TestDataFactory.generateEmail('test-e2e-flow');
    testPassword = 'password123456';
    testBusinessName = TestDataFactory.generateBusinessData().name;
  });

  test.afterEach(async ({ request }) => {
    // Limpar recursos usando TestCleanup
    if (testEmail) {
      cleanup.register('users', testEmail);
    }
    await cleanup.cleanup(request);
  });

  test('deve completar fluxo completo: cadastro -> login automático -> logout -> login manual', async ({ page }) => {
    // PASSO 1: Limpar sessão e navegar para página de login
    await ensureLoggedOut(page);
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // PASSO 2: Navegar para formulário de registro
    await loginPage.clickRegisterLink();

    // PASSO 3: Preencher formulário de cadastro
    const registerForm = page.locator('[data-cy="register-form"]');
    await registerForm.waitFor({ state: 'visible', timeout: 10000 });

    // Nome do business
    await page.locator('[data-cy="register-business-name"] input').fill(testBusinessName);

    // Market Vertical - selecionar primeira opção disponível
    const marketVerticalSelector = page.locator('[data-cy="register-market-vertical"] .ant-select-selector, #market_vertical_id .ant-select-selector').first();
    if (await marketVerticalSelector.isVisible({ timeout: 10000 }).catch(() => false)) {
      await marketVerticalSelector.click();
      const firstOption = await waitForAnySelector(page, ['.ant-select-item-option'], 5000);
      await firstOption.click();
    }

    // Preencher campos do usuário
    await page.locator('[data-cy="register-user-name"] input').fill('Usuário Teste E2E Flow');
    await page.locator('[data-cy="register-user-email"] input').fill(testEmail);
    await page.locator('[data-cy="register-password"] input').fill(testPassword);
    await page.locator('[data-cy="register-password-confirmation"] input').fill(testPassword);

    // PASSO 4: Submeter formulário de cadastro
    const submitButton = page.locator('[data-cy="register-submit"]');
    await submitButton.waitFor({ state: 'visible' });
    await submitButton.click();

    // PASSO 5: Aguardar redirecionamento para dashboard (login automático após cadastro)
    await waitForInertiaNavigation(page);
    await waitForURL(page, /\/dashboard/, 15000);
    
    // Verificar que está no dashboard usando Page Object
    const dashboard = new DashboardPage(page);
    const isOnDashboard = await dashboard.isOnDashboard();
    expect(isOnDashboard).toBe(true);

    // PASSO 6: Fazer logout
    const userMenuButton = page.locator('[data-cy="user-menu-button"]');
    
    if (await userMenuButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      await userMenuButton.click();
      const logoutButton = page.locator('[data-cy="user-menu-logout"]');
      await logoutButton.waitFor({ state: 'visible', timeout: 5000 });
      await logoutButton.click();
    } else {
      // Fallback: acessar rota diretamente
      await navigateTo(page, '/logout');
    }

    // Aguardar redirecionamento para login
    await waitForURL(page, /\/login/, 10000);
    await expectURL(page, '/login');

    // PASSO 7: Fazer login manualmente com as credenciais criadas
    await loginPage.login(testEmail, testPassword);

    // PASSO 8: Verificar que está no dashboard novamente
    await waitForURL(page, /\/dashboard/, 15000);
    const isOnDashboardAgain = await dashboard.isOnDashboard();
    expect(isOnDashboardAgain).toBe(true);
  });
});

