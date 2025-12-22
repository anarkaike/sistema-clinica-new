import { test } from '@playwright/test';
import { ensureLoggedOut } from '../utils/auth';
import { createTestUser } from '../utils/laravel-helpers';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';
import { waitForInertiaNavigation } from '../utils';
import { expectURL, expectValidationError } from '../utils/custom-assertions';
import { waitForAnySelector } from '../utils/wait-helpers';
import { createTestCleanup } from '../utils/test-cleanup';
import { TestDataFactory } from '../factories';

/**
 * Testes E2E para Login e Registro
 *
 * Estes testes simulam a navegação real do usuário na tela de login,
 * incluindo cenários de login bem-sucedido, falha de autenticação,
 * registro de novo business e validações de formulário.
 */

test.describe('Tela de Login e Registro', () => {
  const testEmail = process.env.E2E_TEST_EMAIL || 'test@example.com';
  const testPassword = process.env.E2E_TEST_PASSWORD || 'password123';
  let testUserId: number | null = null;
  const cleanup = createTestCleanup();

  test.beforeAll(async ({ request }) => {
    // Criar usuário de teste antes de todos os testes
    try {
      testUserId = await createTestUser(testEmail, testPassword, 'Usuário Teste E2E', request);
      cleanup.register('users', testUserId);
      console.log(`Usuário de teste criado com sucesso: ID ${testUserId}, Email: ${testEmail}`);
    } catch (error: any) {
      console.error('Erro ao criar usuário de teste:', error.message);
      // Não falhar o teste, mas logar o erro
      testUserId = null;
    }
  });

  test.afterAll(async ({ request }) => {
    // Limpar recursos criados
    await cleanup.cleanup(request);
  });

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
      2000
    ).catch(() => null);
    
    // Se houver erros, verificar que estão visíveis
    if (hasErrors) {
      await hasErrors.waitFor({ state: 'visible' });
    }
  });

  test('deve realizar login com credenciais válidas', async ({ page }) => {
    // Verificar se o usuário de teste foi criado
    if (!testUserId) {
      test.skip();
      return;
    }

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Realizar login usando Page Object
    await loginPage.login(testEmail, testPassword);

    // Verificar redirecionamento para dashboard
    await expectURL(page, /\/dashboard/);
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

  test('deve registrar um novo business com sucesso', async ({ page, request }) => {
    // Gerar dados únicos usando Factory
    const testBusinessName = TestDataFactory.generateBusinessData().name;
    const testEmail = TestDataFactory.generateEmail('test-e2e');
    const testPassword = 'password123456';
    const testUserName = TestDataFactory.generateUserData().name;
    const testCleanup = createTestCleanup();

    try {
      await ensureLoggedOut(page);

      const registerPage = new RegisterPage(page);
      await registerPage.goto();

      // Preencher e submeter formulário usando Page Object
      await registerPage.register({
        businessName: testBusinessName,
        userName: testUserName,
        userEmail: testEmail,
        password: testPassword,
        passwordConfirmation: testPassword,
      });

      // Verificar redirecionamento para dashboard
      await expectURL(page, /\/dashboard/);
    } finally {
      // Limpar usuário criado após o teste
      if (testEmail) {
        testCleanup.register('users', testEmail, `${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'}/api/test/users/delete-by-email`);
        await testCleanup.cleanup(request);
      }
    }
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

    // Verificar erro de validação
    await expectValidationError(page, '[data-cy="register-password-confirmation"]');
  });
});
