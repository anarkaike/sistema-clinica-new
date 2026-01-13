import { Page, Locator } from '@playwright/test';

/**
 * Helpers para aguardar animações e transições CSS
 *
 * Útil para casos onde é necessário aguardar animações específicas
 * após interações (cliques, mudanças de estado, etc).
 */

/**
 * Aguarda animações CSS completarem
 *
 * Verifica se há animações ativas no documento e aguarda até que terminem.
 *
 * @param page - Página do Playwright
 * @param timeout - Timeout em milissegundos
 *
 * @example
 * ```typescript
 * await target.switchElement.click();
 * await waitForAnimationsToComplete(page);
 * ```
 */
export async function waitForAnimationsToComplete(
  page: Page,
  timeout = 2_000
): Promise<void> {
  try {
    await page.waitForFunction(
      () => {
        const animations = document.getAnimations();
        return animations.length === 0;
      },
      { timeout }
    );
  } catch {
    // Se não houver animações ou timeout, continuar
  }
}

/**
 * Aguarda transição CSS de um elemento específico
 *
 * Útil para aguardar transições de estado (ex: toggle switches, modals, etc).
 *
 * @param locator - Locator do elemento
 * @param timeout - Timeout em milissegundos
 *
 * @example
 * ```typescript
 * await switchElement.click();
 * await waitForElementTransition(switchElement);
 * ```
 */
export async function waitForElementTransition(
  locator: Locator,
  timeout = 1_000
): Promise<void> {
  try {
    // Aguardar animações do elemento específico
    await locator.evaluate((el) => {
      return new Promise<void>((resolve) => {
        const handleTransitionEnd = () => {
          el.removeEventListener('transitionend', handleTransitionEnd);
          resolve();
        };

        el.addEventListener('transitionend', handleTransitionEnd, { once: true });

        // Fallback timeout
        setTimeout(() => {
          el.removeEventListener('transitionend', handleTransitionEnd);
          resolve();
        }, timeout);
      });
    });
  } catch {
    // Se não houver transição, aguardar um pouco
    await locator.page().waitForTimeout(300);
  }
}

/**
 * Aguarda um pequeno delay para garantir que a UI atualizou
 *
 * ÚTIL APENAS quando não há outra forma de aguardar (ex: animações CSS,
 * atualizações de estado que não disparam eventos, etc).
 *
 * ⚠️ PREFIRA sempre esperas baseadas em condições quando possível.
 *
 * @param page - Página do Playwright
 * @param ms - Milissegundos a aguardar (padrão: 300ms)
 *
 * @example
 * ```typescript
 * // PREFERIR:
 * await waitForCondition(page, () => element.isVisible());
 *
 * // APENAS SE NECESSÁRIO:
 * await smallDelay(page, 300);
 * ```
 */
export async function smallDelay(
  page: Page,
  ms: number = 300
): Promise<void> {
  if (!page) {
    console.warn('⚠️ Page is null in smallDelay, using setTimeout fallback');
    await new Promise(resolve => setTimeout(resolve, ms));
    return;
  }
  await page.waitForTimeout(ms);
}

