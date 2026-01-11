import { Page, Locator } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';
import { waitForAnySelector } from '../utils/wait-helpers';
import { DEFAULT_TIMEOUTS } from '../utils/common-helpers';

/**
 * Page Object para a página de Configurações (/configuracoes)
 */
export class SettingsPage {
  constructor(private page: Page) { }

  /**
   * Navega para a página de configurações
   */
  async goto(): Promise<void> {
    await navigateTo(this.page, '/configuracoes');
    await this.waitForPageLoad();
  }

  /**
   * Aguarda a página carregar completamente
   */
  async waitForPageLoad(): Promise<void> {
    // Aguardar a navegação do Inertia primeiro
    await waitForInertiaNavigation(this.page);

    // Aguardar elementos principais da página aparecerem (com timeout maior)
    await waitForAnySelector(
      this.page,
      [
        '[data-cy="settings-page"]',
        'text=/configurações|settings/i',
        '.settings',
        'form',
        'h1',
        'main',
      ],
      60000 // Timeout de 60 segundos
    ).catch(() => {
      // Se nenhum seletor for encontrado, apenas continua
      // A verificação de URL será feita depois
    });
  }

  /**
   * Verifica se está na página de configurações
   */
  async isOnSettingsPage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/configuracoes');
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
      const isOnPage = await this.isOnSettingsPage();
      const titleVisible = await this.getTitle().isVisible({ timeout: 2000 }).catch(() => false);
      return isOnPage && titleVisible;
    } catch {
      return false;
    }
  }
}

