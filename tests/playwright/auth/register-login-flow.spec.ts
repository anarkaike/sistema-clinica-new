import { test, expect } from '@playwright/test';
import { deleteTestUserByEmail } from '../utils/laravel-helpers';
import { login } from '../utils/auth';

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
  test.setTimeout(120000); // 2 minutos para este teste completo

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
    // PASSO 1: Limpar qualquer sessão existente e navegar para página de login
    // Fazer logout primeiro caso esteja autenticado
    try {
      await page.goto('/logout');
      await page.waitForURL(/\/login/, { timeout: 5000 }).catch(() => { });
    } catch {
      // Se não conseguir fazer logout, continuar
    }

    // Limpar cookies e storage
    await page.context().clearCookies();
    await page.goto('/login');
    await page.waitForLoadState('networkidle');

    // PASSO 2: Navegar para formulário de registro
    // Aguardar página carregar completamente
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Tentar encontrar link de registro usando data-cy primeiro
    let registerLink = page.locator('[data-cy="login-register-link"]');
    const isVisible = await registerLink.isVisible({ timeout: 5000 }).catch(() => false);

    if (!isVisible) {
      // Fallback: procurar por texto ou navegar diretamente para registro
      registerLink = page.locator('button, a').filter({ hasText: /Cadastre-se|Registrar|Cadastrar|Register/i }).first();
      const fallbackVisible = await registerLink.isVisible({ timeout: 3000 }).catch(() => false);

      if (!fallbackVisible) {
        // Último recurso: navegar diretamente para a página de registro
        await page.goto('/login?page=register');
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
      } else {
        await registerLink.click();
        await page.waitForTimeout(2000);
      }
    } else {
      await registerLink.click();
      await page.waitForTimeout(2000);
    }

    // PASSO 3: Preencher formulário de cadastro
    // Aguardar formulário aparecer com múltiplas estratégias
    await page.waitForLoadState('networkidle');

    // Tentar aguardar o formulário de registro
    const registerFormVisible = await page.locator('[data-cy="register-form"]').waitFor({ state: 'visible', timeout: 15000 }).catch(() => false);

    if (!registerFormVisible) {
      // Se não encontrou, verificar se ainda está na página de login
      const currentUrl = page.url();
      if (!currentUrl.includes('register') && !currentUrl.includes('page=register')) {
        // Tentar navegar diretamente novamente
        await page.goto('/login?page=register');
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
      }

      // Aguardar novamente
      await page.waitForSelector('[data-cy="register-form"]', { timeout: 15000 });
    }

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
    await submitButton.click();

    // PASSO 5: Aguardar redirecionamento para dashboard (login automático após cadastro)
    await page.waitForTimeout(2000);

    // Verificar se está no dashboard
    const dashboardIndicators = [
      page.locator('text=/Dashboard|Visão geral/i').first(),
      page.locator('[data-testid="dashboard"]').first(),
      page.locator('text=/Agendamentos|appointments/i').first(),
    ];

    let foundDashboard = false;
    for (const indicator of dashboardIndicators) {
      try {
        await indicator.waitFor({ state: 'visible', timeout: 10000 });
        foundDashboard = true;
        break;
      } catch {
        continue;
      }
    }

    // Se não encontrou indicadores, verificar URL
    if (!foundDashboard) {
      const urlChanged = await page.waitForURL(/\/dashboard/, { timeout: 10000 }).catch(() => false);
      expect(urlChanged || page.url().includes('/dashboard')).toBeTruthy();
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
        // Último recurso: fazer POST para /logout
        await page.request.post('/logout');
      }
    }

    // Aguardar redirecionamento para login e página carregar completamente
    await page.waitForURL(/\/login/, { timeout: 10000 });
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000); // Aguardar um pouco mais para garantir que tudo está pronto
    expect(page.url()).toContain('/login');

    // PASSO 7: Fazer login manualmente com as credenciais criadas
    // Garantir que estamos na página de login e ela está completamente carregada
    if (!page.url().includes('/login')) {
      await page.goto('/login');
    }
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('[data-cy="login-email"]', { timeout: 10000 });

    // Aguardar um pouco mais para garantir que o formulário está totalmente pronto
    await page.waitForTimeout(1000);

    // Usar o helper de login que já existe
    try {
      await login(page, testEmail, testPassword);
    } catch (error: any) {
      // Se o helper falhar, verificar se há mensagem de erro na página
      try {
        const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid|erro|error/i').first();
        if (await errorMessage.isVisible({ timeout: 2000 }).catch(() => false)) {
          const errorText = await errorMessage.textContent();
          throw new Error(`Login falhou após logout: ${errorText}`);
        }

        // Verificar se ainda está na página de login (pode indicar erro silencioso)
        await page.waitForTimeout(1000);
        const currentUrl = page.url();
        if (currentUrl.includes('/login') && !currentUrl.includes('/dashboard')) {
          // Tentar capturar qualquer mensagem de erro visível
          const pageContent = await page.content().catch(() => '');
          if (pageContent.includes('falhou') || pageContent.includes('failed') || pageContent.includes('inválido')) {
            throw new Error(`Login falhou após logout. Verifique as credenciais ou logs do servidor.`);
          }
        }
      } catch (checkError) {
        // Se a página foi fechada, relançar o erro original
        if (checkError.message.includes('Target page') || checkError.message.includes('closed')) {
          throw error;
        }
        throw checkError;
      }
      throw error;
    }

    // PASSO 8: Aguardar redirecionamento para dashboard novamente
    await page.waitForTimeout(2000);

    // Aguardar navegação do Inertia.js
    try {
      // Tentar aguardar elementos do dashboard primeiro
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

      // Se não encontrou indicadores, verificar URL como fallback
      if (!foundDashboard) {
        const urlChanged = await page.waitForURL(/\/dashboard/, { timeout: 15000 }).catch(() => false);
        if (!urlChanged && !page.url().includes('/dashboard')) {
          // Verificar se há mensagem de erro
          const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid|erro|error/i').first();
          if (await errorMessage.isVisible({ timeout: 2000 }).catch(() => false)) {
            const errorText = await errorMessage.textContent();
            throw new Error(`Login falhou após logout: ${errorText}`);
          }
          throw new Error(`Login não redirecionou para dashboard. URL atual: ${page.url()}`);
        }
      }
    } catch (error: any) {
      // Se falhou, verificar se ainda está na página de login (pode indicar erro)
      if (page.url().includes('/login')) {
        const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid|erro|error/i').first();
        if (await errorMessage.isVisible({ timeout: 2000 }).catch(() => false)) {
          const errorText = await errorMessage.textContent();
          throw new Error(`Login falhou após logout: ${errorText}`);
        }
      }
      throw error;
    }

    // Verificar que o login foi bem-sucedido verificando elementos do dashboard
    const dashboardTitle = page.locator('text=/Dashboard|Visão geral/i').first();
    await expect(dashboardTitle).toBeVisible({ timeout: 10000 });
  });
});

