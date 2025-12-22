import { Page, Locator } from '@playwright/test';

/**
 * Helpers de espera inteligente para testes E2E
 * 
 * Substitui waitForTimeout fixos por esperas baseadas em condições,
 * tornando os testes mais rápidos e confiáveis.
 */

/**
 * Aguarda um modal aparecer e retorna o locator
 * 
 * @param page - Página do Playwright
 * @param modalSelector - Seletor do modal (padrão: '.ant-modal')
 * @param timeout - Timeout em milissegundos
 * @returns Locator do modal visível
 * 
 * @example
 * ```typescript
 * const modal = await waitForModal(page);
 * await modal.locator('[data-cy="modal-save"]').click();
 * ```
 */
export async function waitForModal(
  page: Page,
  modalSelector: string = '.ant-modal',
  timeout = 10_000
): Promise<Locator> {
  const modal = page.locator(modalSelector).first();
  await modal.waitFor({ state: 'visible', timeout });
  return modal;
}

/**
 * Aguarda um modal desaparecer
 * 
 * @param page - Página do Playwright
 * @param modalSelector - Seletor do modal
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await waitForModalToClose(page);
 * ```
 */
export async function waitForModalToClose(
  page: Page,
  modalSelector: string = '.ant-modal',
  timeout = 10_000
): Promise<void> {
  const modal = page.locator(modalSelector).first();
  await modal.waitFor({ state: 'hidden', timeout });
}

/**
 * Aguarda um elemento estar visível usando múltiplas estratégias
 * 
 * Tenta diferentes seletores até encontrar um elemento visível.
 * Útil quando o seletor pode variar ou há múltiplas formas de encontrar.
 * 
 * @param page - Página do Playwright
 * @param selectors - Array de seletores para tentar
 * @param timeout - Timeout total em milissegundos
 * @returns Locator do primeiro elemento visível encontrado
 * 
 * @example
 * ```typescript
 * const element = await waitForAnySelector(page, [
 *   '[data-cy="submit"]',
 *   '[data-testid="submit"]',
 *   'button:has-text("Salvar")'
 * ]);
 * ```
 */
export async function waitForAnySelector(
  page: Page,
  selectors: string[],
  timeout = 10_000
): Promise<Locator> {
  const deadline = Date.now() + timeout;
  const interval = 200;

  while (Date.now() < deadline) {
    for (const selector of selectors) {
      const locator = page.locator(selector).first();
      const isVisible = await locator.isVisible().catch(() => false);
      
      if (isVisible) {
        return locator;
      }
    }
    
    await page.waitForTimeout(interval);
  }

  throw new Error(`Nenhum seletor ficou visível dentro do timeout: ${selectors.join(', ')}`);
}

/**
 * Aguarda um elemento estar visível OU aguarda timeout
 * 
 * Não lança erro se o elemento não aparecer, apenas retorna false.
 * Útil para verificações opcionais.
 * 
 * @param page - Página do Playwright
 * @param selector - Seletor do elemento
 * @param timeout - Timeout em milissegundos
 * @returns true se elemento apareceu, false caso contrário
 * 
 * @example
 * ```typescript
 * const hasError = await waitForSelectorOptional(page, '.error-message', 2000);
 * if (hasError) {
 *   // Tratar erro
 * }
 * ```
 */
export async function waitForSelectorOptional(
  page: Page,
  selector: string,
  timeout = 2_000
): Promise<boolean> {
  try {
    await page.waitForSelector(selector, { state: 'visible', timeout });
    return true;
  } catch {
    return false;
  }
}

/**
 * Aguarda uma condição customizada ser verdadeira
 * 
 * @param page - Página do Playwright
 * @param condition - Função que retorna boolean quando condição é satisfeita
 * @param timeout - Timeout em milissegundos
 * @param interval - Intervalo entre verificações em milissegundos
 * 
 * @example
 * ```typescript
 * await waitForCondition(
 *   page,
 *   () => page.locator('.loading').count() === 0,
 *   10_000
 * );
 * ```
 */
export async function waitForCondition(
  page: Page,
  condition: () => Promise<boolean> | boolean,
  timeout = 10_000,
  interval = 200
): Promise<void> {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    const result = await condition();
    if (result) {
      return;
    }
    await page.waitForTimeout(interval);
  }

  throw new Error('Condição não foi satisfeita dentro do timeout');
}

/**
 * Aguarda um texto aparecer na página
 * 
 * @param page - Página do Playwright
 * @param text - Texto a aguardar (pode ser regex ou string)
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await waitForText(page, 'Serviço criado com sucesso');
 * ```
 */
export async function waitForText(
  page: Page,
  text: string | RegExp,
  timeout = 10_000
): Promise<void> {
  await page.waitForSelector(`text=${text}`, { state: 'visible', timeout });
}

/**
 * Aguarda URL mudar para um padrão específico
 * 
 * @param page - Página do Playwright
 * @param urlPattern - Padrão de URL (string ou regex)
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await waitForURL(page, /\/dashboard/);
 * ```
 */
export async function waitForURL(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 10_000
): Promise<void> {
  await page.waitForURL(urlPattern, { timeout });
}

/**
 * Aguarda um elemento estar interativo (não desabilitado, visível, etc)
 * 
 * @param locator - Locator do elemento
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * const button = page.locator('[data-cy="submit"]');
 * await waitForInteractive(button);
 * await button.click();
 * ```
 */
export async function waitForInteractive(
  locator: Locator,
  timeout = 10_000
): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
  
  // Aguardar elemento não estar desabilitado
  await waitForCondition(
    locator.page(),
    async () => {
      const isDisabled = await locator.isDisabled().catch(() => true);
      return !isDisabled;
    },
    timeout
  );
}

/**
 * Aguarda animações CSS completarem
 * 
 * Útil após ações que disparam animações (modals, dropdowns, etc)
 * 
 * @param page - Página do Playwright
 * @param timeout - Timeout em milissegundos
 */
export async function waitForAnimations(
  page: Page,
  timeout = 2_000
): Promise<void> {
  await page.waitForFunction(
    () => {
      const animations = document.getAnimations();
      return animations.length === 0;
    },
    { timeout }
  ).catch(() => {
    // Se não houver animações ou timeout, continuar
  });
}

/**
 * Aguarda uma requisição de rede específica completar
 * 
 * @param page - Página do Playwright
 * @param urlPattern - Padrão da URL da requisição
 * @param timeout - Timeout em milissegundos
 * @returns Response da requisição
 * 
 * @example
 * ```typescript
 * const response = await waitForNetworkRequest(page, /\/api\/v1\/services/);
 * ```
 */
export async function waitForNetworkRequest(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 10_000
): Promise<any> {
  return page.waitForResponse(
    (response) => {
      const url = response.url();
      if (typeof urlPattern === 'string') {
        return url.includes(urlPattern);
      }
      return urlPattern.test(url);
    },
    { timeout }
  );
}

