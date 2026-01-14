import { Page, Locator } from '@playwright/test';
import { smallDelay } from './animation-helpers';

/**
 * Helpers para retry e esperas com tentativas
 * 
 * Úteis para aguardar condições que podem demorar ou precisar de múltiplas tentativas
 */

export interface RetryOptions {
  maxAttempts?: number;
  delayBetweenAttempts?: number;
  timeout?: number;
  onRetry?: (attempt: number, maxAttempts: number) => void;
}

const DEFAULT_RETRY_OPTIONS: Required<RetryOptions> = {
  maxAttempts: 6,
  delayBetweenAttempts: 500,
  timeout: 10_000,
  onRetry: () => { },
};

/**
 * Aguarda uma condição com retry
 * 
 * Tenta verificar uma condição múltiplas vezes até que seja verdadeira
 * ou até esgotar as tentativas.
 * 
 * @param condition - Função que retorna true quando a condição é satisfeita
 * @param options - Opções de retry
 * @returns true se a condição foi satisfeita, false caso contrário
 * 
 * @example
 * ```typescript
 * const stateChanged = await waitForConditionWithRetry(
 *   async () => await changelogModal.isSwitchActive(switchElement) === expectedState,
 *   { maxAttempts: 10, delayBetweenAttempts: 300 }
 * );
 * expect(stateChanged).toBe(true);
 * ```
 */
export async function waitForConditionWithRetry(
  condition: () => Promise<boolean>,
  options: RetryOptions & { page?: Page | null } = {}
): Promise<boolean> {
  const opts = { ...DEFAULT_RETRY_OPTIONS, ...options };
  const startTime = Date.now();

  for (let attempt = 1; attempt <= opts.maxAttempts; attempt++) {
    // Verificar timeout total
    if (opts.timeout && Date.now() - startTime > opts.timeout) {
      return false;
    }

    const result = await condition().catch(() => false);
    if (result) {
      return true;
    }

    // Não fazer delay na última tentativa
    if (attempt < opts.maxAttempts) {
      opts.onRetry(attempt, opts.maxAttempts);
      await smallDelay(options.page as Page, opts.delayBetweenAttempts);
    }
  }

  return false;
}

/**
 * Aguarda mudança de estado de um elemento com retry
 * 
 * Útil para aguardar que um switch, checkbox ou outro elemento mude de estado
 * 
 * @param page - Página do Playwright (opcional, usado apenas para delay)
 * @param getState - Função que retorna o estado atual do elemento
 * @param expectedState - Estado esperado
 * @param options - Opções de retry
 * @returns true se o estado mudou para o esperado
 * 
 * @example
 * ```typescript
 * const stateChanged = await waitForStateChange(
 *   page,
 *   async () => await changelogModal.isSwitchActive(switchElement),
 *   true,
 *   { maxAttempts: 6 }
 * );
 * expect(stateChanged).toBe(true);
 * ```
 */
export async function waitForStateChange<T>(
  page: Page | null,
  getState: () => Promise<T>,
  expectedState: T,
  options: RetryOptions = {}
): Promise<boolean> {
  return await waitForConditionWithRetry(
    async () => {
      const currentState = await getState();
      return currentState === expectedState;
    },
    { ...options, page }
  );
}

/**
 * Aguarda que um locator tenha um estado específico com retry
 * 
 * @param locator - Locator do elemento
 * @param expectedState - Estado esperado ('visible', 'hidden', 'attached', 'detached')
 * @param options - Opções de retry
 * @returns true se o elemento está no estado esperado
 * 
 * @example
 * ```typescript
 * const isVisible = await waitForLocatorStateWithRetry(
 *   page.locator('[data-cy="modal"]'),
 *   'visible',
 *   { maxAttempts: 5 }
 * );
 * ```
 */
export async function waitForLocatorStateWithRetry(
  locator: Locator,
  expectedState: 'visible' | 'hidden' | 'attached' | 'detached',
  options: RetryOptions = {}
): Promise<boolean> {
  return await waitForConditionWithRetry(
    async () => {
      try {
        const state = await locator.evaluate((el) => {
          const style = window.getComputedStyle(el);
          const isVisible = style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
          return {
            visible: isVisible,
            hidden: !isVisible,
            attached: el.isConnected,
            detached: !el.isConnected,
          };
        });
        return state[expectedState];
      } catch {
        return expectedState === 'detached' || expectedState === 'hidden';
      }
    },
    { ...options, page: locator.page() }
  );
}

