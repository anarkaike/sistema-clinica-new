import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';
import { DashboardPage } from '../page-objects/DashboardPage';
import { waitForURL, authenticateAndWaitForDashboard, expectOnDashboard, DEFAULT_TIMEOUTS } from '../utils';
import { expectURL } from '../utils/custom-assertions';
import { createTestCleanup } from '../utils/test-cleanup';
import { TestDataFactory } from '../factories';
import { ensureLoggedOut } from '../utils/auth';
import { logout } from '../utils/logout-helpers';

/**
 * Teste E2E completo do fluxo de cadastro, login e logout
 *
 * Este teste simula o fluxo completo:
 * 1. Cadastrar um novo business
 * 2. Fazer login automaticamente após cadastro
 * 3. Deslogar
 * 4. Fazer login novamente com as credenciais criadas
 */

// SKIP: Este teste cria dados dinamicamente que podem conflitar com outros testes
// TODO: Refatorar para usar dados demo ou rodar isoladamente
test.describe.skip('Fluxo Completo: Cadastro -> Login -> Logout -> Login', () => {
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
    await ensureLoggedOut(page);
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.clickRegisterLink();

    const registerPage = new RegisterPage(page);
    await registerPage.register({
      businessName: testBusinessName,
      userName: 'Usuário Teste E2E Flow',
      userEmail: testEmail,
      password: testPassword,
      passwordConfirmation: testPassword,
    });

    await waitForURL(page, /\/dashboard/, DEFAULT_TIMEOUTS.dashboard);

    const isOnDashboard = await expectOnDashboard(page);
    expect(isOnDashboard).toBe(true);

    await logout(page);

    await loginPage.login(testEmail, testPassword);

    await waitForURL(page, /\/dashboard/, DEFAULT_TIMEOUTS.dashboard);
    const isOnDashboardAgain = await expectOnDashboard(page);
    expect(isOnDashboardAgain).toBe(true);
  });
});

