import { Page, Locator, expect } from '@playwright/test';

/**
 * Assertions customizadas para testes E2E
 * 
 * Fornece assertions reutilizáveis e descritivas para cenários comuns,
 * melhorando a legibilidade e manutenibilidade dos testes.
 */

/**
 * Verifica se um modal está visível
 * 
 * @param page - Página do Playwright
 * @param modalSelector - Seletor do modal (padrão: '.ant-modal')
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await expectModalVisible(page);
 * await expectModalVisible(page, '[data-testid="custom-modal"]');
 * ```
 */
export async function expectModalVisible(
  page: Page,
  modalSelector: string = '.ant-modal',
  timeout = 10_000
): Promise<void> {
  const modal = page.locator(modalSelector).first();
  await expect(modal).toBeVisible({ timeout });
}

/**
 * Verifica se um modal está oculto/fechado
 * 
 * @param page - Página do Playwright
 * @param modalSelector - Seletor do modal
 * @param timeout - Timeout em milissegundos
 */
export async function expectModalHidden(
  page: Page,
  modalSelector: string = '.ant-modal',
  timeout = 10_000
): Promise<void> {
  const modal = page.locator(modalSelector).first();
  await expect(modal).toHaveCount(0, { timeout });
}

/**
 * Verifica se uma mensagem de sucesso está visível
 * 
 * @param page - Página do Playwright
 * @param message - Texto da mensagem (opcional, se não fornecido apenas verifica presença)
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await expectSuccessMessage(page);
 * await expectSuccessMessage(page, 'Serviço criado com sucesso');
 * ```
 */
export async function expectSuccessMessage(
  page: Page,
  message?: string,
  timeout = 10_000
): Promise<void> {
  const successLocator = page.locator(
    '.ant-message-success, [role="alert"]:has-text("sucesso"), .success-message'
  ).first();
  
  await expect(successLocator).toBeVisible({ timeout });
  
  if (message) {
    await expect(successLocator).toContainText(message, { timeout });
  }
}

/**
 * Verifica se uma mensagem de erro está visível
 * 
 * @param page - Página do Playwright
 * @param message - Texto da mensagem (opcional)
 * @param timeout - Timeout em milissegundos
 */
export async function expectErrorMessage(
  page: Page,
  message?: string,
  timeout = 10_000
): Promise<void> {
  const errorLocator = page.locator(
    '.ant-message-error, [role="alert"]:has-text("erro"), .error-message, .text-red-500'
  ).first();
  
  await expect(errorLocator).toBeVisible({ timeout });
  
  if (message) {
    await expect(errorLocator).toContainText(message, { timeout });
  }
}

/**
 * Verifica se um elemento está desabilitado
 * 
 * @param locator - Locator do elemento
 * 
 * @example
 * ```typescript
 * const button = page.locator('[data-cy="submit"]');
 * await expectDisabled(button);
 * ```
 */
export async function expectDisabled(locator: Locator): Promise<void> {
  await expect(locator).toBeDisabled();
}

/**
 * Verifica se um elemento está habilitado
 * 
 * @param locator - Locator do elemento
 */
export async function expectEnabled(locator: Locator): Promise<void> {
  await expect(locator).toBeEnabled();
}

/**
 * Verifica se um elemento contém texto específico
 * 
 * @param locator - Locator do elemento
 * @param text - Texto esperado (pode ser regex)
 * @param options - Opções adicionais
 */
export async function expectContainsText(
  locator: Locator,
  text: string | RegExp,
  options?: { timeout?: number; ignoreCase?: boolean }
): Promise<void> {
  await expect(locator).toContainText(text, options);
}

/**
 * Verifica se a URL atual corresponde a um padrão
 * 
 * @param page - Página do Playwright
 * @param urlPattern - Padrão de URL (string ou regex)
 * 
 * @example
 * ```typescript
 * await expectURL(page, /\/dashboard/);
 * await expectURL(page, '/services');
 * ```
 */
export async function expectURL(
  page: Page,
  urlPattern: string | RegExp
): Promise<void> {
  // Aguarda a URL atender ao padrão antes de validar, para evitar flakiness
  const pattern =
    typeof urlPattern === 'string'
      ? new RegExp(urlPattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      : urlPattern;

  await page.waitForURL(pattern, { timeout: 60_000 }).catch(() => {
    // se não trocar a tempo, ainda validamos estado atual para capturar contexto
  });

  if (typeof urlPattern === 'string') {
    expect(page.url()).toContain(urlPattern);
  } else {
    expect(page.url()).toMatch(urlPattern);
  }
}

/**
 * Verifica se um formulário tem erros de validação
 * 
 * @param page - Página do Playwright
 * @param fieldSelector - Seletor do campo (opcional, se não fornecido verifica qualquer erro)
 * 
 * @example
 * ```typescript
 * await expectValidationError(page, '[data-cy="email"]');
 * ```
 */
export async function expectValidationError(
  page: Page,
  fieldSelector?: string
): Promise<void> {
  if (fieldSelector) {
    const field = page.locator(fieldSelector);
    const hasError = await field.evaluate((el) => {
      return el.classList.contains('ant-input-status-error') ||
        el.closest('.ant-form-item-has-error') !== null;
    });
    expect(hasError).toBe(true);
  } else {
    const errorLocator = page.locator(
      '.ant-form-item-explain-error, [role="alert"], .ant-input-status-error'
    ).first();
    await expect(errorLocator).toBeVisible();
  }
}

/**
 * Verifica se um elemento tem uma classe específica
 * 
 * @param locator - Locator do elemento
 * @param className - Nome da classe (sem o ponto)
 * 
 * @example
 * ```typescript
 * await expectHasClass(button, 'bg-blue-500');
 * ```
 */
export async function expectHasClass(
  locator: Locator,
  className: string
): Promise<void> {
  await expect(locator).toHaveClass(new RegExp(className));
}

/**
 * Verifica se um elemento está visível e interativo
 * 
 * @param locator - Locator do elemento
 * @param timeout - Timeout em milissegundos
 */
export async function expectVisibleAndEnabled(
  locator: Locator,
  timeout = 10_000
): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await expect(locator).toBeEnabled({ timeout });
}

/**
 * Verifica se um elemento tem um atributo específico
 * 
 * @param locator - Locator do elemento
 * @param attribute - Nome do atributo
 * @param value - Valor esperado (opcional)
 * 
 * @example
 * ```typescript
 * await expectAttribute(link, 'href', '/dashboard');
 * ```
 */
export async function expectAttribute(
  locator: Locator,
  attribute: string,
  value?: string
): Promise<void> {
  if (value !== undefined) {
    await expect(locator).toHaveAttribute(attribute, value);
  } else {
    const attrValue = await locator.getAttribute(attribute);
    expect(attrValue).not.toBeNull();
  }
}

/**
 * Verifica se um elemento tem um valor específico
 * 
 * @param locator - Locator do elemento (input, textarea, etc)
 * @param value - Valor esperado
 */
export async function expectValue(
  locator: Locator,
  value: string
): Promise<void> {
  await expect(locator).toHaveValue(value);
}

/**
 * Verifica se uma lista tem um número específico de itens
 * 
 * @param locator - Locator da lista
 * @param count - Número esperado de itens
 * 
 * @example
 * ```typescript
 * const services = page.locator('[data-cy="service-item"]');
 * await expectListCount(services, 5);
 * ```
 */
export async function expectListCount(
  locator: Locator,
  count: number
): Promise<void> {
  await expect(locator).toHaveCount(count);
}

/**
 * Verifica se um elemento está em foco
 * 
 * @param locator - Locator do elemento
 */
export async function expectFocused(locator: Locator): Promise<void> {
  await expect(locator).toBeFocused();
}

