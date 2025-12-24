import { Page, Locator } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';
import { waitForAnySelector } from '../utils/wait-helpers';
import { DEFAULT_TIMEOUTS } from '../utils/common-helpers';

/**
 * Page Object para a página de Usuários (/users)
 */
export class UsersPage {
  constructor(private page: Page) {}

  /**
   * Navega para a página de usuários
   */
  async goto(): Promise<void> {
    await navigateTo(this.page, '/users');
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
        '[data-cy="users-page"]',
        'text=/usuários|users/i',
        '.card-lg',
        'table',
        '[role="table"]',
      ],
      DEFAULT_TIMEOUTS.page
    );
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Verifica se está na página de usuários
   */
  async isOnUsersPage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/users');
  }

  /**
   * Obtém o título da página
   */
  getTitle(): Locator {
    return this.page.locator('h1, [data-cy="page-title"]').first();
  }

  /**
   * Obtém o botão de criar novo usuário
   */
  getCreateButton(): Locator {
    return this.page.locator(
      'button:has-text("Novo Usuário"), button:has-text("New User"), [data-cy="create-user-button"]'
    ).first();
  }

  /**
   * Obtém o campo de busca
   */
  getSearchInput(): Locator {
    return this.page.locator(
      'input[placeholder*="usuário"], input[placeholder*="user"], [data-cy="search-input"]'
    ).first();
  }

  /**
   * Obtém a tabela de usuários
   */
  getUsersTable(): Locator {
    return this.page.locator('table, [role="table"], .card-lg').first();
  }

  /**
   * Verifica se a página está visível e carregada
   */
  async isVisible(): Promise<boolean> {
    try {
      const isOnPage = await this.isOnUsersPage();
      const titleVisible = await this.getTitle().isVisible({ timeout: 2000 }).catch(() => false);
      return isOnPage && titleVisible;
    } catch {
      return false;
    }
  }

  /**
   * Busca por um usuário
   */
  async search(query: string): Promise<void> {
    const searchInput = this.getSearchInput();
    await searchInput.fill(query);
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Clica no botão de criar novo usuário
   */
  async clickCreateButton(): Promise<void> {
    const button = this.getCreateButton();
    await button.click();
    await waitForInertiaNavigation(this.page);
  }
}

