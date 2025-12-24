import { Page, Locator } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';
import { waitForAnySelector } from '../utils/wait-helpers';
import { DEFAULT_TIMEOUTS } from '../utils/common-helpers';

/**
 * Page Object para a página de Agenda (/agenda)
 */
export class SchedulePage {
  constructor(private page: Page) {}

  /**
   * Navega para a página de agenda
   */
  async goto(): Promise<void> {
    await navigateTo(this.page, '/agenda');
    await this.waitForPageLoad();
  }

  /**
   * Aguarda a página carregar completamente
   */
  async waitForPageLoad(): Promise<void> {
    // Aguardar elementos principais da página aparecerem
    await waitForAnySelector(
      this.page,
      [
        '[data-cy="schedule-page"]',
        'text=/agenda|schedule/i',
        '.calendar',
        '[role="grid"]',
        '.schedule',
      ],
      DEFAULT_TIMEOUTS.page
    );
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Verifica se está na página de agenda
   */
  async isOnSchedulePage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/agenda');
  }

  /**
   * Obtém o título da página
   */
  getTitle(): Locator {
    return this.page.locator('h1, [data-cy="page-title"]').first();
  }

  /**
   * Verifica se a página está visível e carregada
   */
  async isVisible(): Promise<boolean> {
    try {
      const isOnPage = await this.isOnSchedulePage();
      const titleVisible = await this.getTitle().isVisible({ timeout: 2000 }).catch(() => false);
      return isOnPage && titleVisible;
    } catch {
      return false;
    }
  }
}

