import { test as base, Page, BrowserContext } from '@playwright/test';
import { ensureAuthenticated, AuthSessionOptions } from '../utils/auth-session';

/**
 * Fixture customizada que garante que a página está sempre autenticada
 * 
 * Esta fixture abstrai completamente o processo de login, garantindo
 * que todos os testes que a usam tenham uma sessão válida.
 */

type AuthenticatedPageFixture = {
  authenticatedPage: Page;
};

/**
 * Fixture que retorna uma página garantidamente autenticada
 */
export const authenticatedPageFixture = base.extend<AuthenticatedPageFixture>({
  authenticatedPage: async ({ page, context }, use, testInfo) => {
    // Opções de autenticação podem ser passadas via metadata do teste
    const authOptions: AuthSessionOptions = testInfo.project.metadata?.authOptions || {};

    // Garantir que a página está autenticada
    await ensureAuthenticated(page, authOptions);

    // Usar a página autenticada no teste
    await use(page);
  },
});

/**
 * Fixture para contexto persistente do Chrome
 * 
 * Esta fixture permite usar o Chrome normal com perfil persistente,
 * reutilizando sessões entre execuções.
 */
type PersistentContextFixture = {
  persistentContext: BrowserContext;
  persistentPage: Page;
};

export const persistentContextFixture = base.extend<PersistentContextFixture>({
  persistentContext: async ({ browser }, use) => {
    // Usar perfil persistente do Chrome
    const userDataDir = process.env.PLAYWRIGHT_USER_DATA_DIR || 'tests/playwright/.chrome-profile';
    
    const { chromium } = await import('@playwright/test');
    const context = await chromium.launchPersistentContext(userDataDir, {
      headless: process.env.PLAYWRIGHT_HEADLESS !== 'false',
      channel: process.env.PLAYWRIGHT_USE_CHROME === 'false' ? undefined : 'chrome',
      args: [
        '--disable-blink-features=AutomationControlled',
        '--disable-dev-shm-usage',
      ],
      viewport: null, // Usar tamanho real da janela
    });

    await use(context);
    await context.close();
  },

  persistentPage: async ({ persistentContext }, use) => {
    const page = await persistentContext.newPage();
    
    // Garantir autenticação na página
    const authOptions: AuthSessionOptions = {};
    await ensureAuthenticated(page, authOptions);

    await use(page);
  },
});

