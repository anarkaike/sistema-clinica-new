import { Page, expect } from '@playwright/test';
import { promises as fs } from 'fs';

/**
 * Helpers para autenticação nos testes E2E
 */

/**
 * Realiza login na aplicação com retry inteligente
 * Otimizado para evitar timeouts e melhorar experiência de desenvolvimento
 */
export async function login(
  page: Page,
  options: {
    credentials: { email: string; password: string };
    slug?: string;
    onDashboard?: () => Promise<void>;
    onError?: (error: any) => Promise<void>;
  }
): Promise<void> {
  const { credentials, slug } = options;
  const { email, password } = credentials;
  console.log(`[AUTH] Starting login for email: ${email}, slug: ${slug || 'none'}`);

  const loginUrl = slug ? `/${slug}/login` : '/login';
  console.log(`[AUTH] Navigating to: ${loginUrl}`);

  // Navegar com retry
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await page.goto(loginUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      break;
    } catch (gotoError: any) {
      if (attempt === 3) {
        console.error(`[AUTH] Goto failed after 3 attempts: ${gotoError.message}`);
        await captureLoginArtifacts(page, 'goto-failure');
        throw gotoError;
      }
      console.warn(`[AUTH] Goto attempt ${attempt}/3 failed, retrying...`);
      await page.waitForTimeout(2000);
    }
  }

  console.log(`[AUTH] Navigated to URL: ${page.url()}`);

  // Aguardar hidratação do Vue (mais eficiente que networkidle)
  await page.waitForFunction(() => {
    return document.querySelector('[data-cy="login-email"]') !== null;
  }, { timeout: 30000 }).catch(() => {
    console.warn('[AUTH] Vue hydration timeout, trying direct selector wait');
  });

  // Aguardar elementos do formulário em paralelo (mais rápido)
  console.log('[AUTH] Waiting for login form elements');
  try {
    await Promise.all([
      page.waitForSelector('[data-cy="login-email"]', { state: 'visible', timeout: 15000 }),
      page.waitForSelector('[data-cy="login-password"]', { state: 'visible', timeout: 15000 }),
      page.waitForSelector('[data-cy="login-submit"]', { state: 'visible', timeout: 15000 }),
    ]);
  } catch (error: any) {
    console.error(`[AUTH] Selector timeout: ${error.message}`);
    await captureLoginArtifacts(page, 'selector-timeout');
    throw error;
  }
  console.log('[AUTH] Login form elements visible');

  // Preencher email usando data-cy (pressSequentially para disparar eventos Vue)
  const emailField = page.locator('[data-cy="login-email"] input');
  console.log('[AUTH] Filling email');
  await emailField.click();
  await emailField.clear();
  await emailField.pressSequentially(email, { delay: 10 });
  await emailField.blur();

  // Pequena pausa para Vue processar
  await page.waitForTimeout(300);

  // Preencher senha usando data-cy (pressSequentially para disparar eventos Vue)
  const passwordField = page.locator('[data-cy="login-password"] input');
  console.log('[AUTH] Filling password');
  await passwordField.click();
  await passwordField.clear();
  await passwordField.pressSequentially(password, { delay: 10 });
  await passwordField.blur();

  // Pequena pausa para Vue processar
  await page.waitForTimeout(300);

  // Clicar no botão de login usando data-cy
  const loginButton = page.locator('[data-cy="login-submit"]');
  console.log('[AUTH] Checking login button');

  // Aguardar botão estar habilitado (validação Vue)
  await expect(loginButton).toBeEnabled({ timeout: 15000 });

  // Promise para capturar a resposta da requisição de login Web
  const webLoginPromise = page.waitForResponse(
    response => response.url().includes('/login') && response.request().method() === 'POST',
    { timeout: 60000 }
  ).catch((e) => {
    console.log('⚠️ Timeout ou erro aguardando POST /login (createWebSession):', e.message);
    return null;
  });

  // Promise para capturar a resposta da API de token
  const apiTokenPromise = page.waitForResponse(
    response => response.url().includes('/v1/auth/token') && response.request().method() === 'POST',
    { timeout: 60000 }
  ).catch((e) => {
    console.log('⚠️ Timeout ou erro aguardando POST /v1/auth/token:', e.message);
    return null;
  });

  // Monitorar console do navegador para debug
  page.on('console', msg => console.log(`[BROWSER]: ${msg.text()}`));

  console.log('[AUTH] Clicking login button');
  await loginButton.click();

  // Verificar resposta da API primeiro
  const apiResponse = await apiTokenPromise;
  if (apiResponse) {
    console.log(`[AUTH] API Token status: ${apiResponse.status()}`);
    if (apiResponse.status() !== 200 && apiResponse.status() !== 201) {
      console.log(`[AUTH] API Token error body: ${await apiResponse.text()}`);
      // Tentamos capturar o request para ver o que foi enviado
      try {
        const postData = apiResponse.request().postData();
        console.log(`[AUTH] Dados enviados na falha: ${postData}`);
      } catch (e) { }
      throw new Error(`Falha na API de login (/v1/auth/token): ${apiResponse.status()}`);
    }
  } else {
    console.log('[AUTH] Sem resposta da API (/v1/auth/token) capturada - possível timeout ou erro de rede');
  }

  // Aguardar resposta do backend Web OU Redirecionamento para Dashboard
  // Usamos race para não bloquear se o redirecionamento acontecer antes de capturarmos a resposta
  console.log('[AUTH] Waiting for dashboard redirect');
  const dashboardPromise = await page.waitForURL(/\/dashboard/, { timeout: 60000 }).catch(() => 'dashboard_timeout');

  // Esperamos explicitamente pelo webLoginPromise também, se ele ocorrer
  const webLoginResponse = await webLoginPromise;
  if (webLoginResponse) {
    console.log(`[AUTH] Web Login status: ${webLoginResponse.status()}`);
  }

  const navResult = await dashboardPromise;

  if (navResult === 'dashboard_timeout') {
    console.error('[AUTH] Timeout aguardando redirecionamento para /dashboard');
    console.log('[AUTH] URL atual:', page.url());
    // Verifica se houve erro visual
    const errorMessage = page.locator('text=/falhou|inválido|incorreto|failed|invalid|essas credenciais/i').first();
    if (await errorMessage.isVisible({ timeout: 2000 }).catch(() => false)) {
      throw new Error(`Login falhou com mensagem na tela: ${await errorMessage.textContent()}`);
    }
    throw new Error('Login não redirecionou para dashboard (Timeout). Verifique se createWebSession falhou.');
  }

  console.log('[AUTH] Login successful, redirected to dashboard');
}

async function captureLoginArtifacts(page: Page, reason: string) {
  try {
    const artifactsDir = 'tests/playwright/.artifacts';
    await fs.mkdir(artifactsDir, { recursive: true });
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const basePath = `${artifactsDir}/login-${reason}-${timestamp}`;
    const screenshotPath = `${basePath}.png`;
    await page.screenshot({ path: screenshotPath, fullPage: true }).catch(() => { });
    const html = await page.content().catch(() => '');
    console.error(`[AUTH] Captura (${reason}). Screenshot: ${screenshotPath}`);
    if (html) {
      const htmlPath = `${basePath}.html`;
      await fs.writeFile(htmlPath, html);
      console.error('[AUTH] HTML salvo em:', htmlPath);
    }
  } catch (captureError) {
    console.error('[AUTH] Erro ao capturar evidências do login:', captureError);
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

    await page.waitForLoadState('domcontentloaded');
  } catch (error) {
    // Em caso de erro, pelo menos garantir que está na página de login
    try {
      await page.goto('/login');
      await page.waitForLoadState('domcontentloaded');
    } catch {
      // Ignorar erros finais
    }
  }
}
