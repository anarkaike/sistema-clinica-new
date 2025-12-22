import { Page, expect } from '@playwright/test';

/**
 * Helpers para autenticação nos testes E2E
 */

/**
 * Realiza login na aplicação
 */
export async function login(
  page: Page,
  email: string,
  password: string,
  slug?: string
): Promise<void> {
  // Navegar para a página de login
  const loginUrl = slug ? `/${slug}/login` : '/login';
  await page.goto(loginUrl);
  await page.waitForLoadState('networkidle');

  // Aguardar o formulário de login aparecer usando data-cy
  await page.waitForSelector('[data-cy="login-email"]', { timeout: 10000 });

  // Preencher email usando data-cy
  const emailField = page.locator('[data-cy="login-email"] input');
  await emailField.fill(email);
  await page.waitForTimeout(300);

  // Preencher senha usando data-cy
  const passwordField = page.locator('[data-cy="login-password"] input');
  await passwordField.fill(password);
  await page.waitForTimeout(300);

  // Clicar no botão de login usando data-cy
  const loginButton = page.locator('[data-cy="login-submit"]');
  await expect(loginButton).toBeVisible();
  await loginButton.click();

  // Aguardar redirecionamento para o dashboard ou verificar se houve erro
  // Como o Inertia.js faz navegação SPA, precisamos aguardar elementos específicos do dashboard
  try {
    // Aguardar um pouco para a navegação SPA acontecer
    await page.waitForTimeout(2000);

    // Tentar aguardar URL mudar primeiro
    const urlChanged = await page.waitForURL(/\/dashboard/, { timeout: 5000 }).catch(() => false);

    // Se URL não mudou, tentar encontrar elementos do dashboard
    if (!urlChanged) {
      const dashboardSelectors = [
        'text=/Dashboard|Visão geral/i',
        '[data-testid="dashboard"]',
        'text=/Agendamentos|appointments/i',
        'h1, h2',
      ];

      let foundDashboard = false;
      for (const selector of dashboardSelectors) {
        try {
          await page.waitForSelector(selector, { timeout: 3000 });
          foundDashboard = true;
          break;
        } catch {
          continue;
        }
      }

      // Se não encontrou indicadores do dashboard, verificar URL novamente
      if (!foundDashboard && !page.url().includes('/dashboard')) {
        throw new Error(`Login não redirecionou para dashboard. URL atual: ${page.url()}`);
      }
    }
  } catch (error) {
    // Se não redirecionou, verificar se há mensagem de erro
    const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid/i').first();
    if (await errorMessage.isVisible().catch(() => false)) {
      const errorText = await errorMessage.textContent();
      throw new Error(`Login falhou: ${errorText}`);
    }
    throw new Error(`Login não redirecionou para dashboard. URL atual: ${page.url()}`);
  }
}

/**
 * Verifica se o usuário está autenticado
 */
export async function isAuthenticated(page: Page): Promise<boolean> {
  try {
    await page.goto('/dashboard');
    // Se não redirecionar para login, está autenticado
    return !page.url().includes('/login');
  } catch {
    return false;
  }
}

/**
 * Realiza logout
 */
export async function logout(page: Page): Promise<void> {
  // Procurar botão de logout ou fazer POST para /logout
  try {
    await page.goto('/logout');
  } catch {
    // Se não houver rota GET, fazer POST
    await page.request.post('/logout');
  }

  // Aguardar redirecionamento para login
  await page.waitForURL(/\/login/, { timeout: 5000 });
}

/**
 * Garante que o usuário está deslogado
 * 
 * Esta função limpa a sessão e navega para a página de login.
 * Útil para testes que precisam começar sem autenticação.
 */
export async function ensureLoggedOut(page: Page): Promise<void> {
  try {
    // Limpar cookies e storage
    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });

    // Navegar para logout ou login
    try {
      await page.goto('/logout');
      await page.waitForURL(/\/login/, { timeout: 5000 });
    } catch {
      // Se não houver rota /logout, ir direto para login
      await page.goto('/login');
    }

    await page.waitForLoadState('networkidle');
  } catch (error) {
    // Em caso de erro, pelo menos garantir que está na página de login
    try {
      await page.goto('/login');
      await page.waitForLoadState('networkidle');
    } catch {
      // Ignorar erros finais
    }
  }
}
