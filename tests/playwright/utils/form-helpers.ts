import { Page, Locator } from '@playwright/test';
import { waitForAnySelector } from './wait-helpers';
import { smallDelay } from './animation-helpers';
import { DEFAULT_TIMEOUTS } from './common-helpers';

/**
 * Helpers para interação com formulários
 * 
 * Centraliza lógica comum de preenchimento de formulários,
 * seleção de dropdowns, etc.
 */

export interface SelectDropdownOptions {
  optionIndex?: number;
  optionText?: string;
  optionSelector?: string;
  timeout?: number;
}

/**
 * Seleciona uma opção em um dropdown/select
 * 
 * Suporta múltiplos tipos de dropdown (Ant Design, HTML select, etc)
 * 
 * @param page - Página do Playwright
 * @param dropdownSelector - Seletor do dropdown (string ou Locator)
 * @param options - Opções de seleção
 * 
 * @example
 * ```typescript
 * // Por índice
 * await selectDropdownOption(page, '[data-cy="market-vertical"]', { optionIndex: 0 });
 * 
 * // Por texto
 * await selectDropdownOption(page, '[data-cy="market-vertical"]', { optionText: 'Saúde' });
 * 
 * // Com Locator
 * const dropdown = page.locator('[data-cy="market-vertical"]');
 * await selectDropdownOption(page, dropdown, { optionIndex: 1 });
 * ```
 */
export async function selectDropdownOption(
  page: Page,
  dropdownSelector: string | Locator,
  options: SelectDropdownOptions = {}
): Promise<void> {
  const {
    optionIndex = 0,
    optionText,
    optionSelector = '.ant-select-item-option, [role="option"], option',
    timeout = DEFAULT_TIMEOUTS.element,
  } = options;

  // Obter locator do dropdown
  const dropdown = typeof dropdownSelector === 'string'
    ? page.locator(dropdownSelector).first()
    : dropdownSelector;

  // Verificar se dropdown está visível
  const isVisible = await dropdown.isVisible({ timeout: 2000 }).catch(() => false);
  if (!isVisible) {
    throw new Error(`Dropdown não está visível: ${typeof dropdownSelector === 'string' ? dropdownSelector : 'locator'}`);
  }

  // Clicar no dropdown para abrir
  await dropdown.click();

  // Aguardar opções aparecerem
  const firstOption = await waitForAnySelector(
    page,
    [optionSelector],
    timeout
  ).catch(() => null);

  if (!firstOption) {
    throw new Error(`Opções do dropdown não apareceram após ${timeout}ms`);
  }

  // Selecionar opção
  if (optionText) {
    // Selecionar por texto
    const optionByText = page.locator(`${optionSelector}:has-text("${optionText}")`).first();
    const optionVisible = await optionByText.isVisible({ timeout: 2000 }).catch(() => false);
    if (optionVisible) {
      await optionByText.click();
    } else {
      throw new Error(`Opção com texto "${optionText}" não encontrada`);
    }
  } else {
    // Selecionar por índice
    const allOptions = page.locator(optionSelector);
    const count = await allOptions.count();
    
    if (count > optionIndex) {
      await allOptions.nth(optionIndex).click();
    } else if (count > 0) {
      // Se índice não existe, usar primeira opção
      await firstOption.click();
    } else {
      throw new Error('Nenhuma opção encontrada no dropdown');
    }
  }

  // Pequeno delay para garantir que seleção foi processada
  await smallDelay(page, 300);
}

/**
 * Preenche um campo de input
 * 
 * Helper genérico que aguarda campo estar visível e preenche
 * 
 * @param page - Página do Playwright
 * @param selector - Seletor do campo (string ou Locator)
 * @param value - Valor a preencher
 * @param timeout - Timeout em milissegundos
 * 
 * @example
 * ```typescript
 * await fillInput(page, '[data-cy="email"]', 'user@example.com');
 * ```
 */
export async function fillInput(
  page: Page,
  selector: string | Locator,
  value: string,
  timeout = DEFAULT_TIMEOUTS.element
): Promise<void> {
  const field = typeof selector === 'string'
    ? page.locator(selector).first()
    : selector;

  await field.waitFor({ state: 'visible', timeout });
  await field.fill(value);
  await smallDelay(page, 300);
}

/**
 * Limpa um campo de input
 * 
 * @param page - Página do Playwright
 * @param selector - Seletor do campo (string ou Locator)
 * @param timeout - Timeout em milissegundos
 */
export async function clearInput(
  page: Page,
  selector: string | Locator,
  timeout = DEFAULT_TIMEOUTS.element
): Promise<void> {
  const field = typeof selector === 'string'
    ? page.locator(selector).first()
    : selector;

  await field.waitFor({ state: 'visible', timeout });
  await field.clear();
  await smallDelay(page, 100);
}

