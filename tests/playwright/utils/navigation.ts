import { Page } from '@playwright/test';

/**
 * Helpers de navegação padronizados para testes E2E
 *
 * Fornece funções consistentes para navegação que aguardam
 * corretamente o carregamento da página e o Inertia.js estar pronto.
 */

export interface NavigationOptions {
  /**
   * Estratégia de espera para carregamento da página
   * - 'domcontentloaded': Aguarda apenas DOM estar pronto (mais rápido)
   * - 'networkidle': Aguarda rede estar idle (mais seguro, mais lento)
   * - 'load': Aguarda todos os recursos carregarem
   */
  waitFor?: 'domcontentloaded' | 'networkidle' | 'load';

  /**
   * Timeout customizado em milissegundos
   */
  timeout?: number;

  /**
   * Se deve aguardar Inertia.js estar pronto (padrão: true)
   */
  waitForInertia?: boolean;
}

/**
 * Navega para uma URL e aguarda carregamento completo
 *
 * @param page - Página do Playwright
 * @param path - Caminho relativo ou URL completa
 * @param options - Opções de navegação
 *
 * @example
 * ```typescript
 * await navigateTo(page, '/services');
 * await navigateTo(page, '/dashboard', { waitFor: 'networkidle' });
 * ```
 */
export async function navigateTo(
  page: Page,
  path: string,
  options: NavigationOptions = {}
): Promise<void> {
  const {
    waitFor = 'domcontentloaded',
    timeout = 30_000,
    waitForInertia = true,
  } = options;

  // Construir URL completa se necessário
  const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';
  const url = path.startsWith('http') ? path : `${baseURL}${path}`;

  // Navegar para a página com retries para lidar com backend lento
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await page.goto(url, {
        waitUntil: waitFor,
        timeout,
      });
      break;
    } catch (error) {
      if (attempt === 3) {
        throw error;
      }
      console.warn(`[NAVIGATE] Falha ao acessar ${url} (tentativa ${attempt}/3). Repetindo...`);
      await page.waitForTimeout(2000);
    }
  }

  // Aguardar Inertia.js estar pronto (mais eficiente que networkidle)
  if (waitForInertia) {
    await page.waitForFunction(
      () => {
        // Verificar se Vue/Inertia hidratou
        const app = document.querySelector('#app');
        return app && app.children.length > 0;
      },
      { timeout: 10_000 }
    ).catch(() => {
      // Se não encontrar #app, continuar (pode ser página estática)
    });
  }
}

/**
 * Aguarda navegação do Inertia.js estar completa
 *
 * Útil após cliques em links ou submissões de formulário que
 * usam Inertia para navegação SPA.
 *
 * @param page - Página do Playwright
 * @param timeout - Timeout em milissegundos
 *
 * @example
 * ```typescript
 * await page.click('[data-cy="login-submit"]');
 * await waitForInertiaNavigation(page);
 * ```
 */
export async function waitForInertiaNavigation(
  page: Page,
  timeout: number = 5000
): Promise<void> {
  try {
    // Aguardar que o Inertia termine de processar a navegação
    // Verificar múltiplos sinais de que a página está pronta
    await page.waitForFunction(
      () => {
        // Verificar se axios está autenticado (sinal de app hidratado)
        const hasAuth = !!(window as any).axios?.defaults?.headers?.common?.Authorization;
        // Verificar se Vue está montado
        const hasVue = document.querySelector('[data-v-app]') !== null ||
          document.querySelector('#app') !== null;
        // Verificar se não há loading spinner
        const noLoading = document.querySelector('[data-loading="true"]') === null;

        return hasAuth && hasVue && noLoading;
      },
      { timeout: Math.min(timeout, 10000) } // Máximo 10s
    ).catch(() => {
      // Fallback: aguardar pelo menos que o DOM esteja pronto
      return page.waitForLoadState('domcontentloaded', { timeout: 3000 });
    });
  } catch (error) {
    // Se timeout, continuar mesmo assim
    // Alguns testes podem não usar Inertia
  }

  // Aguardar DOM estar estabilizado (mais rápido que networkidle)
  await page.waitForLoadState('domcontentloaded', { timeout: 3_000 }).catch(() => { });
}

/**
 * Navega para uma página e aguarda elemento específico estar visível
 *
 * Útil quando você precisa garantir que um elemento específico
 * esteja carregado antes de continuar.
 *
 * @param page - Página do Playwright
 * @param path - Caminho para navegar
 * @param selector - Seletor do elemento a aguardar
 * @param timeout - Timeout em milissegundos
 *
 * @example
 * ```typescript
 * await navigateToAndWaitFor(page, '/services', '[data-cy="entity-index-create"]');
 * ```
 */
export async function navigateToAndWaitFor(
  page: Page,
  path: string,
  selector: string,
  timeout = 15_000
): Promise<void> {
  await navigateTo(page, path);
  await page.waitForSelector(selector, { state: 'visible', timeout });
}

/**
 * Recarrega a página atual e aguarda carregamento completo
 *
 * @param page - Página do Playwright
 * @param options - Opções de navegação
 */
export async function reloadPage(
  page: Page,
  options: NavigationOptions = {}
): Promise<void> {
  const {
    waitFor = 'domcontentloaded',
    timeout = 15_000,
    waitForInertia = true,
  } = options;

  await page.reload({
    waitUntil: waitFor,
    timeout,
  });

  if (waitForInertia) {
    await waitForInertiaNavigation(page, 5_000);
  }
}

