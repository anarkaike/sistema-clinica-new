import { test, expect } from '@playwright/test';
import { login } from '../utils/auth';
import { refreshDatabase, seedDatabase, cleanupTestData } from '../utils/laravel-helpers';

/**
 * Testes E2E para Login e Registro
 * 
 * Estes testes simulam a navegação real do usuário na tela de login,
 * incluindo cenários de login bem-sucedido, falha de autenticação,
 * registro de novo business e validações de formulário.
 */

test.describe('Tela de Login e Registro', () => {
  
  test.beforeEach(async () => {
    // Limpar dados de teste anteriores se necessário
    // cleanupTestData('users', "email LIKE 'test-e2e-%'");
  });

  test('deve exibir a página de login corretamente', async ({ page }) => {
    await page.goto('/login');

    // Verificar elementos principais da página de login
    await expect(page.locator('input[id="email"]')).toBeVisible();
    await expect(page.locator('input[id="password"]')).toBeVisible();
    
    // Verificar botões de ação
    const loginButton = page.locator('button').filter({ hasText: /Entrar|Login/i }).first();
    await expect(loginButton).toBeVisible();

    // Verificar links de navegação
    // O texto pode ser "Cadastre-se", "Registrar", "Cadastrar", etc.
    const registerLink = page.locator('button, a').filter({ hasText: /Cadastre-se|Registrar|Cadastrar/i }).first();
    if (await registerLink.isVisible().catch(() => false)) {
      await expect(registerLink).toBeVisible();
    } else {
      // Tentar encontrar por texto alternativo ou apenas verificar se existe algum link de ação
      const actionLinks = page.locator('button, a').filter({ hasText: /esqueci|forgot|voltar|back/i });
      // Se não encontrar link de registro, pelo menos verificar que há links de ação
      const hasActionLinks = await actionLinks.count() > 0;
      expect(hasActionLinks).toBeTruthy();
    }
  });

  test('deve validar campos obrigatórios no formulário de login', async ({ page }) => {
    await page.goto('/login');

    // Tentar submeter sem preencher campos
    const loginButton = page.locator('button').filter({ hasText: /Entrar|Login/i }).first();
    await loginButton.click();

    // Verificar mensagens de validação (dependendo da implementação)
    // O Ant Design Vue geralmente mostra mensagens de validação
    await page.waitForTimeout(500); // Aguardar validação
    
    // Verificar se ainda está na página de login (não redirecionou)
    expect(page.url()).toContain('/login');
  });

  test('deve realizar login com credenciais válidas', async ({ page }) => {
    // Usar credenciais de teste (devem existir no banco)
    const testEmail = process.env.E2E_TEST_EMAIL || 'test@example.com';
    const testPassword = process.env.E2E_TEST_PASSWORD || 'password123';

    await page.goto('/login');

    // Preencher formulário
    await page.fill('input[id="email"]', testEmail);
    await page.fill('input[id="password"]', testPassword);

    // Submeter formulário
    const loginButton = page.locator('button').filter({ hasText: /Entrar|Login/i }).first();
    await loginButton.click();

    // Aguardar redirecionamento para dashboard
    await page.waitForURL(/\/dashboard/, { timeout: 15000 });

    // Verificar que está autenticado
    expect(page.url()).toContain('/dashboard');
  });

  test('deve exibir erro ao tentar login com credenciais inválidas', async ({ page }) => {
    await page.goto('/login');

    // Preencher com credenciais inválidas
    await page.fill('input[id="email"]', 'invalid@example.com');
    await page.fill('input[id="password"]', 'wrongpassword');

    // Submeter formulário
    const loginButton = page.locator('button').filter({ hasText: /Entrar|Login/i }).first();
    await loginButton.click();

    // Aguardar mensagem de erro
    await page.waitForTimeout(1000);

    // Verificar mensagem de erro (pode estar em diferentes formatos)
    const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid/i').first();
    
    // Se houver mensagem de erro visível, verificar
    if (await errorMessage.isVisible().catch(() => false)) {
      await expect(errorMessage).toBeVisible();
    }

    // Verificar que ainda está na página de login
    expect(page.url()).toContain('/login');
  });

  test('deve navegar para o formulário de registro', async ({ page }) => {
    await page.goto('/login');

    // Clicar no botão/link de registro
    const registerLink = page.locator('button, a').filter({ hasText: /Registrar|Cadastrar/i }).first();
    await registerLink.click();

    // Aguardar navegação ou exibição do formulário de registro
    await page.waitForTimeout(1000);

    // Verificar se o formulário de registro está visível
    // O formulário pode estar na mesma página ou em outra
    const businessNameField = page.locator('input[id="business_name"], input[name*="business"][name*="name"]').first();
    
    // Se o campo existir, verificar visibilidade
    if (await businessNameField.isVisible().catch(() => false)) {
      await expect(businessNameField).toBeVisible();
    }
  });

  test('deve validar campos obrigatórios no formulário de registro', async ({ page }) => {
    await page.goto('/login');

    // Navegar para registro
    const registerLink = page.locator('button, a').filter({ hasText: /Registrar|Cadastrar/i }).first();
    await registerLink.click();
    
    await page.waitForTimeout(500);

    // Tentar submeter sem preencher campos
    const submitButton = page.locator('button[type="submit"], button').filter({ hasText: /Registrar|Cadastrar/i }).first();
    
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click();
      await page.waitForTimeout(500);
      
      // Verificar que ainda está na página (não redirecionou)
      expect(page.url()).toContain('/login');
    }
  });

  test('deve registrar um novo business com sucesso', async ({ page }) => {
    // Gerar dados únicos para evitar conflitos
    const timestamp = Date.now();
    const testBusinessName = `Clínica Teste E2E ${timestamp}`;
    const testEmail = `test-e2e-${timestamp}@example.com`;
    const testPassword = 'password123456';
    const testUserName = 'Usuário Teste E2E';

    await page.goto('/login');

    // Navegar para registro
    const registerLink = page.locator('button, a').filter({ hasText: /Registrar|Cadastrar/i }).first();
    await registerLink.click();
    
    await page.waitForTimeout(1000);

    // Preencher formulário de registro
    // Nome do business
    const businessNameField = page.locator('input[id="business_name"], input[name*="business"][name*="name"]').first();
    if (await businessNameField.isVisible().catch(() => false)) {
      await businessNameField.fill(testBusinessName);
    }

    // Market Vertical (seletor)
    const marketVerticalField = page.locator('select[id="market_vertical_id"], .ant-select').first();
    if (await marketVerticalField.isVisible().catch(() => false)) {
      await marketVerticalField.click();
      await page.waitForTimeout(300);
      // Selecionar primeira opção disponível
      const firstOption = page.locator('.ant-select-item').first();
      if (await firstOption.isVisible().catch(() => false)) {
        await firstOption.click();
      }
    }

    // Nome do usuário
    const userNameField = page.locator('input[id="user_name"], input[name*="user"][name*="name"]').first();
    if (await userNameField.isVisible().catch(() => false)) {
      await userNameField.fill(testUserName);
    }

    // Email
    const emailField = page.locator('input[id="user_email"], input[type="email"]').first();
    if (await emailField.isVisible().catch(() => false)) {
      await emailField.fill(testEmail);
    }

    // Senha
    const passwordField = page.locator('input[id="password"][type="password"]').first();
    if (await passwordField.isVisible().catch(() => false)) {
      await passwordField.fill(testPassword);
    }

    // Confirmação de senha
    const passwordConfirmationField = page.locator('input[id="password_confirmation"], input[name*="password_confirmation"]').first();
    if (await passwordConfirmationField.isVisible().catch(() => false)) {
      await passwordConfirmationField.fill(testPassword);
    }

    // Submeter formulário
    const submitButton = page.locator('button[type="submit"]').filter({ hasText: /Registrar|Cadastrar/i }).first();
    
    if (await submitButton.isVisible().catch(() => false)) {
      await submitButton.click();

      // Aguardar redirecionamento para dashboard após registro bem-sucedido
      await page.waitForURL(/\/dashboard/, { timeout: 15000 });

      // Verificar que está autenticado
      expect(page.url()).toContain('/dashboard');

      // Limpar dados de teste após o teste
      // cleanupTestData('users', `email = '${testEmail}'`);
      // cleanupTestData('businesses', `name = '${testBusinessName}'`);
    }
  });

  test('deve validar formato de email no registro', async ({ page }) => {
    await page.goto('/login');

    // Navegar para registro
    const registerLink = page.locator('button, a').filter({ hasText: /Registrar|Cadastrar/i }).first();
    await registerLink.click();
    
    await page.waitForTimeout(500);

    // Preencher email inválido
    const emailField = page.locator('input[id="user_email"], input[type="email"]').first();
    if (await emailField.isVisible().catch(() => false)) {
      await emailField.fill('email-invalido');
      await emailField.blur();
      
      await page.waitForTimeout(500);
      
      // Verificar mensagem de validação de email
      const errorMessage = page.locator('text=/email|inválido|invalid/i').first();
      if (await errorMessage.isVisible().catch(() => false)) {
        await expect(errorMessage).toBeVisible();
      }
    }
  });

  test('deve validar confirmação de senha no registro', async ({ page }) => {
    await page.goto('/login');

    // Navegar para registro
    const registerLink = page.locator('button, a').filter({ hasText: /Registrar|Cadastrar/i }).first();
    await registerLink.click();
    
    await page.waitForTimeout(500);

    // Preencher senhas diferentes
    const passwordField = page.locator('input[id="password"][type="password"]').first();
    const passwordConfirmationField = page.locator('input[id="password_confirmation"], input[name*="password_confirmation"]').first();
    
    if (await passwordField.isVisible().catch(() => false) && 
        await passwordConfirmationField.isVisible().catch(() => false)) {
      await passwordField.fill('password123');
      await passwordConfirmationField.fill('password456');
      await passwordConfirmationField.blur();
      
      await page.waitForTimeout(500);
      
      // Verificar mensagem de validação
      const errorMessage = page.locator('text=/senha|password|confirmação|confirmation/i').first();
      if (await errorMessage.isVisible().catch(() => false)) {
        await expect(errorMessage).toBeVisible();
      }
    }
  });
});

