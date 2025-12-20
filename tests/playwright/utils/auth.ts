import { Page } from '@playwright/test';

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

  // Aguardar o formulário de login aparecer
  await page.waitForSelector('input[id="email"]', { timeout: 10000 });

  // Preencher email
  await page.fill('input[id="email"]', email);

  // Preencher senha
  await page.fill('input[id="password"]', password);

  // Aguardar um pouco para garantir que o formulário está pronto
  await page.waitForTimeout(500);

  // Tentar vários seletores para o botão de login
  // O botão pode estar em diferentes estruturas (GlobalButton, ant-button, etc.)
  const loginButtonSelectors = [
    'button:has-text("Entrar")',
    'button:has-text("Login")',
    'button[type="button"]:has-text("Entrar")',
    'button[type="submit"]:has-text("Entrar")',
    '.ant-btn:has-text("Entrar")',
    'button:has([class*="button"]):has-text("Entrar")',
  ];

  let loginButton = null;
  for (const selector of loginButtonSelectors) {
    const button = page.locator(selector).first();
    if (await button.isVisible().catch(() => false)) {
      loginButton = button;
      break;
    }
  }

  if (!loginButton) {
    // Fallback: procurar qualquer botão que contenha "Entrar"
    loginButton = page.locator('button').filter({ hasText: /Entrar/i }).first();
  }

  // Verificar se o botão existe antes de clicar
  if (!(await loginButton.isVisible().catch(() => false))) {
    throw new Error('Botão de login não encontrado na página');
  }

  // Clicar no botão de login
  await loginButton.click();

  // Aguardar redirecionamento para o dashboard ou verificar se houve erro
  // Como o Inertia.js faz navegação SPA, precisamos aguardar elementos específicos do dashboard
  try {
    // Aguardar URL mudar OU elementos do dashboard aparecerem
    await Promise.race([
      page.waitForURL(/\/dashboard/, { timeout: 15000 }),
      page.waitForSelector('text=/Dashboard|Visão geral/i', { timeout: 15000 }).catch(() => 
        page.waitForSelector('[data-testid="dashboard"]', { timeout: 15000 }).catch(() =>
          page.waitForSelector('h1, h2', { timeout: 15000 })
        )
      )
    ]);
    
    // Verificar se realmente está no dashboard verificando elementos específicos
    const dashboardIndicators = [
      page.locator('text=/Dashboard|Visão geral/i').first(),
      page.locator('[data-testid="dashboard"]').first(),
      page.locator('text=/Agendamentos|appointments/i').first(),
    ];
    
    let foundDashboard = false;
    for (const indicator of dashboardIndicators) {
      if (await indicator.isVisible({ timeout: 3000 }).catch(() => false)) {
        foundDashboard = true;
        break;
      }
    }
    
    // Se não encontrou indicadores do dashboard, verificar URL
    if (!foundDashboard && !page.url().includes('/dashboard')) {
      throw new Error(`Login não redirecionou para dashboard. URL atual: ${page.url()}`);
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

