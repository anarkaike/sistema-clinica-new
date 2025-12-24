import { Page } from '@playwright/test';
import { ensureAuthenticated, AuthSessionOptions } from './auth-session';
import { waitForURL } from './wait-helpers';
import { DashboardPage } from '../page-objects/DashboardPage';
import { createTestUser, CreateTestUserOptions } from './laravel-helpers';
import { createTestCleanup, TestCleanup } from './test-cleanup';
import { APIRequestContext } from '@playwright/test';
import { TestDataFactory } from '../factories';

/**
 * Helpers comuns para testes
 * 
 * Centraliza padrões comuns usados em múltiplos testes
 */

/**
 * Timeouts padrão para testes
 */
export const DEFAULT_TIMEOUTS = {
  navigation: 10_000,
  dashboard: 15_000,
  api: 10_000,
  element: 5_000,
  modal: 10_000,
} as const;

/**
 * URLs e endpoints padrão
 */
export function getApiUrl(endpoint: string = ''): string {
  const baseUrl = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';
  const apiBase = `${baseUrl}/api/v1`;
  return endpoint ? `${apiBase}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}` : apiBase;
}

/**
 * Autentica e aguarda redirecionamento para dashboard
 * 
 * Helper comum que combina autenticação e verificação de dashboard
 * 
 * @param page - Página do Playwright
 * @param options - Opções de autenticação
 * @param timeout - Timeout para aguardar dashboard (padrão: 15s)
 * 
 * @example
 * ```typescript
 * await authenticateAndWaitForDashboard(page, { role: 'admin' });
 * ```
 */
export async function authenticateAndWaitForDashboard(
  page: Page,
  options: AuthSessionOptions = {},
  timeout = DEFAULT_TIMEOUTS.dashboard
): Promise<void> {
  await ensureAuthenticated(page, options);
  await waitForURL(page, /\/dashboard/, timeout);
}

/**
 * Verifica se está no dashboard usando Page Object
 * 
 * @param page - Página do Playwright
 * @returns true se está no dashboard
 * 
 * @example
 * ```typescript
 * const isOnDashboard = await expectOnDashboard(page);
 * expect(isOnDashboard).toBe(true);
 * ```
 */
export async function expectOnDashboard(page: Page): Promise<boolean> {
  const dashboard = new DashboardPage(page);
  return await dashboard.isOnDashboard();
}

/**
 * Cria usuário de teste com limpeza automática
 * 
 * Helper que combina criação de usuário e registro para limpeza
 * 
 * @param email - Email do usuário (opcional, será gerado se não fornecido)
 * @param password - Senha do usuário
 * @param name - Nome do usuário
 * @param request - Contexto de API do Playwright
 * @param cleanup - Instância de TestCleanup (opcional, cria nova se não fornecido)
 * @returns Objeto com userId e cleanup
 * 
 * @example
 * ```typescript
 * const { userId, cleanup } = await createTestUserWithCleanup(
 *   undefined, // email será gerado
 *   'password123',
 *   'Usuário Teste',
 *   request
 * );
 * ```
 */
export async function createTestUserWithCleanup(
  email: string | undefined,
  password: string,
  name: string,
  request: APIRequestContext,
  cleanup?: TestCleanup
): Promise<{ userId: number; cleanup: TestCleanup }> {
  const testCleanup = cleanup || createTestCleanup();
  const testEmail = email || TestDataFactory.generateEmail('test-user');
  
  const userId = await createTestUser(testEmail, password, name, request);
  testCleanup.register('users', userId);
  
  return { userId, cleanup: testCleanup };
}

/**
 * Obtém valor do localStorage
 * 
 * @param page - Página do Playwright
 * @param key - Chave do localStorage
 * @returns Valor do localStorage ou null
 * 
 * @example
 * ```typescript
 * const lastSlug = await getLocalStorageItem(page, 'last_business_slug');
 * expect(lastSlug).toBe('my-business');
 * ```
 */
export async function getLocalStorageItem(page: Page, key: string): Promise<string | null> {
  return await page.evaluate((k) => localStorage.getItem(k), key);
}

/**
 * Define valor no localStorage
 * 
 * @param page - Página do Playwright
 * @param key - Chave do localStorage
 * @param value - Valor a definir
 * 
 * @example
 * ```typescript
 * await setLocalStorageItem(page, 'last_business_slug', 'my-business');
 * ```
 */
export async function setLocalStorageItem(page: Page, key: string, value: string): Promise<void> {
  await page.evaluate(({ k, v }) => localStorage.setItem(k, v), { k: key, v: value });
}

/**
 * Remove item do localStorage
 * 
 * @param page - Página do Playwright
 * @param key - Chave do localStorage
 * 
 * @example
 * ```typescript
 * await removeLocalStorageItem(page, 'last_business_slug');
 * ```
 */
export async function removeLocalStorageItem(page: Page, key: string): Promise<void> {
  await page.evaluate((k) => localStorage.removeItem(k), key);
}

/**
 * Limpa todo o localStorage
 * 
 * @param page - Página do Playwright
 * 
 * @example
 * ```typescript
 * await clearLocalStorage(page);
 * ```
 */
export async function clearLocalStorage(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.clear());
}

