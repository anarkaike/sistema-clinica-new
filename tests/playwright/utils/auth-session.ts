import { Page, BrowserContext } from '@playwright/test';
import { login, isAuthenticated } from './auth';
import { waitForInertiaNavigation } from './navigation';
import {
  getDemoCredentials,
  getDefaultDemoCredentials,
  DemoRole,
  DemoCredentials,
} from './demo-credentials';
import { createLogger } from './logger';

const logger = createLogger('[AUTH-SESSION]');

/**
 * Camada de abstração para gerenciamento de sessão de autenticação
 *
 * Esta camada garante que todos os testes tenham uma sessão autenticada
 * sempre disponível, reutilizando sessões quando possível e fazendo
 * reautenticação automática quando necessário.
 *
 * Por padrão, usa as credenciais demo das seeders baseadas em role.
 */

export interface AuthCredentials {
  email: string;
  password: string;
  slug?: string;
}

export interface AuthSessionOptions {
  /**
   * Role demo para autenticação (usa credenciais das seeders)
   * Se especificado, ignora credentials customizadas
   */
  role?: DemoRole | string;
  /**
   * Credenciais customizadas para autenticação
   * Usado apenas se role não for especificado
   */
  credentials?: AuthCredentials;
  /** Forçar reautenticação mesmo se já estiver autenticado */
  forceReauth?: boolean;
  /** Timeout para verificação de autenticação (ms) */
  timeout?: number;
}

/**
 * Credenciais padrão do ambiente de teste
 *
 * Por padrão, usa as credenciais demo baseadas em role.
 * Se E2E_TEST_EMAIL e E2E_TEST_PASSWORD estiverem definidos,
 * usa essas credenciais customizadas.
 */
function getDefaultCredentials(): AuthCredentials {
  // Se credenciais customizadas estão definidas, usar elas
  if (process.env.E2E_TEST_EMAIL && process.env.E2E_TEST_PASSWORD) {
    return {
      email: process.env.E2E_TEST_EMAIL,
      password: process.env.E2E_TEST_PASSWORD,
    };
  }

  // Caso contrário, usar credenciais demo padrão
  const demoCreds = getDefaultDemoCredentials();
  return {
    email: demoCreds.email,
    password: demoCreds.password,
  };
}

/**
 * Verifica se a sessão está válida e autenticada
 */
async function isSessionValid(page: Page, timeout: number = 5000): Promise<boolean> {
  try {
    // Verificar se já está em uma página autenticada
    const currentUrl = page.url();

    // Se está na página de login, claramente não está autenticado
    if (currentUrl.includes('/login')) {
      return false;
    }

    // Se está em página autenticada, verificar se a sessão ainda é válida
    if (currentUrl.includes('/dashboard') || currentUrl.includes('/services')) {
      // Tentar verificar se ainda está autenticado fazendo uma requisição leve
      try {
        const response = await page.request.get('/dashboard', { timeout: Math.min(timeout, 5000) });
        // Aceitar 200 (OK), 302 (redirect interno do Inertia), ou 304 (not modified)
        return response.status() === 200 || response.status() === 302 || response.status() === 304;
      } catch {
        // Se a requisição falhar, verificar usando função existente
        try {
          return await isAuthenticated(page);
        } catch {
          return false;
        }
      }
    }

    // Se não está em página autenticada conhecida, verificar usando função existente
    try {
      return await isAuthenticated(page);
    } catch {
      // Se falhar, tentar fazer uma requisição para verificar
      try {
        const response = await page.request.get('/dashboard', { timeout: Math.min(timeout, 3000) });
        return response.status() === 200 || response.status() === 302 || response.status() === 304;
      } catch {
        return false;
      }
    }
  } catch {
    return false;
  }
}

/**
 * Garante que a página está autenticada
 *
 * Esta função verifica se há uma sessão válida e, se não houver,
 * realiza login automaticamente usando as credenciais fornecidas
 * ou as credenciais padrão do ambiente.
 *
 * @param page - Página do Playwright
 * @param options - Opções de autenticação
 * @returns Promise que resolve quando a autenticação está garantida
 */
export async function ensureAuthenticated(
  page: Page,
  options: AuthSessionOptions = {}
): Promise<void> {
  const {
    role,
    credentials,
    forceReauth = false,
    timeout = 30000,
  } = options;

  // Determinar credenciais a usar
  let finalCredentials: AuthCredentials;

  if (role) {
    // Se role foi especificada, usar credenciais demo
    const demoCreds = getDemoCredentials(role);
    finalCredentials = {
      email: demoCreds.email,
      password: demoCreds.password,
    };
  } else if (credentials) {
    // Se credenciais customizadas foram fornecidas, usar elas
    finalCredentials = credentials;
  } else {
    // Caso contrário, usar padrão (demo ou variáveis de ambiente)
    finalCredentials = getDefaultCredentials();
  }

  // Se não forçar reautenticação, verificar se já está autenticado
  if (!forceReauth) {
    const isValid = await isSessionValid(page, timeout);
    if (isValid) {
      return; // Já está autenticado, não precisa fazer nada
    }
  }

  // Realizar login
  try {
    await login(
      page,
      finalCredentials.email,
      finalCredentials.password,
      finalCredentials.slug
    );

    // Aguardar navegação completa em vez de waits fixos
    const urlPattern = /\/(dashboard|services|pacientes|users)/;
    await Promise.race([
      page.waitForURL(urlPattern, { timeout }),
      page.waitForLoadState('networkidle', { timeout }),
    ]).catch(() => {
      // Ignorar para validar manualmente logo abaixo
    });

    await waitForInertiaNavigation(page, Math.min(timeout, 10_000));

    // Verificar URL atual
    const currentUrl = page.url();
    logger.debug(`URL após login: ${currentUrl}`);

    // Se ainda está na página de login, o login falhou
    if (currentUrl.includes('/login')) {
      // Verificar se há mensagem de erro
      const errorMessage = await page.locator('text=/falhou|inválido|incorreto|failed|invalid/i').first().textContent().catch(() => null);
      if (errorMessage) {
        throw new Error(`Login falhou: ${errorMessage}`);
      }
      throw new Error(`Login não redirecionou. Ainda na página de login: ${currentUrl}`);
    }

    // Verificar se está em página autenticada
    const isNowAuthenticated = await isSessionValid(page, timeout);

    if (!isNowAuthenticated) {
      // Tirar screenshot para debug
      try {
        await page.screenshot({ path: `tests/playwright/screenshots/auth-failed-${Date.now()}.png`, fullPage: true });
      } catch {
        // Ignorar erro de screenshot
      }
      throw new Error(`Login realizado mas sessão não está válida. URL atual: ${currentUrl}`);
    }
  } catch (error) {
    const roleInfo = role ? ` (role: ${role})` : '';
    throw new Error(
      `Falha ao garantir autenticação${roleInfo}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Garante que a página NÃO está autenticada (logout)
 *
 * Esta função verifica se há uma sessão ativa e, se houver,
 * realiza logout para garantir estado limpo.
 *
 * @param page - Página do Playwright
 */
export async function ensureLoggedOut(page: Page): Promise<void> {
  try {
    // Verificar se está autenticado
    const isAuth = await isAuthenticated(page);

    if (!isAuth) {
      // Já está deslogado, garantir que está na página de login
      if (!page.url().includes('/login')) {
        await page.goto('/login');
        await page.waitForLoadState('networkidle');
      }
      return;
    }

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

/**
 * Obtém ou cria uma página autenticada
 *
 * Esta função é útil quando você precisa de uma nova página
 * mas quer garantir que ela já esteja autenticada.
 *
 * @param context - Contexto do navegador
 * @param options - Opções de autenticação
 * @returns Página autenticada
 */
export async function getAuthenticatedPage(
  context: BrowserContext,
  options: AuthSessionOptions = {}
): Promise<Page> {
  const page = await context.newPage();
  await ensureAuthenticated(page, options);
  return page;
}

/**
 * Verifica se o contexto tem uma sessão válida
 *
 * @param context - Contexto do navegador
 * @returns true se há cookies de sessão válidos
 */
export async function hasValidSession(context: BrowserContext): Promise<boolean> {
  const cookies = await context.cookies();
  const sessionCookie = cookies.find(
    (c) => c.name === 'laravel_session' || c.name === 'laravel-session'
  );

  if (!sessionCookie) {
    return false;
  }

  // Verificar se o cookie não expirou
  if (sessionCookie.expires && sessionCookie.expires < Date.now() / 1000) {
    return false;
  }

  return true;
}


