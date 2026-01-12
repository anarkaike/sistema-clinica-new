import { Page, Locator } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';
import { waitForAnySelector } from '../utils/wait-helpers';
import { DEFAULT_TIMEOUTS } from '../utils/common-helpers';

/**
 * Page Object para a página de Pacientes (/pacientes)
 */
export class PatientsPage {
  constructor(private page: Page) { }

  /**
   * Navega para a página de pacientes
   */
  async goto(): Promise<void> {
    await navigateTo(this.page, '/pacientes');
    await this.waitForPageLoad();
  }

  /**
   * Aguarda a página carregar completamente
   */
  async waitForPageLoad(): Promise<void> {
    // Aguardar elementos principais da página aparecerem (com timeout maior e mais fallbacks)
    await waitForAnySelector(
      this.page,
      [
        '[data-cy="patients-page"]',
        'text=/pacientes|patients/i',
        '.card-lg',
        'table',
        '[role="table"]',
        'h1', // fallback genérico
        'main', // fallback genérico
      ],
      60000 // Timeout de 60 segundos
    ).catch(() => {
      // Se nenhum seletor for encontrado, apenas continua
      // A verificação de URL será feita depois
    });

    await waitForInertiaNavigation(this.page);
  }

  /**
   * Verifica se está na página de pacientes
   */
  async isOnPatientsPage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/pacientes');
  }

  /**
   * Obtém o título da página
   */
  getTitle(): Locator {
    return this.page.locator('h1, [data-cy="page-title"]').first();
  }

  /**
   * Obtém o botão de criar novo paciente
   */
  getCreateButton(): Locator {
    return this.page.locator(
      'button:has-text("Novo Paciente"), button:has-text("New Patient"), [data-cy="create-patient-button"]'
    ).first();
  }

  /**
   * Obtém o campo de busca
   */
  getSearchInput(): Locator {
    return this.page.locator(
      [
        '[data-cy="patients-search-input"]',
        '[data-cy="search-input"]',
        'input[placeholder*="paciente" i]',
        'input[placeholder*="pacientes" i]',
        'input[placeholder*="patient" i]',
        'input[placeholder*="patients" i]',
        'input[placeholder*="buscar" i]',
        'input[placeholder*="busca" i]',
      ].join(', ')
    ).first();
  }

  /**
   * Obtém a tabela de pacientes
   */
  getPatientsTable(): Locator {
    return this.page.locator('table, [role="table"], .card-lg').first();
  }

  /**
   * Verifica se a página está visível e carregada
   */
  async isVisible(): Promise<boolean> {
    try {
      const isOnPage = await this.isOnPatientsPage();
      const titleVisible = await this.getTitle().isVisible({ timeout: 2000 }).catch(() => false);
      return isOnPage && titleVisible;
    } catch {
      return false;
    }
  }

  /**
   * Busca por um paciente
   */
  async search(query: string): Promise<void> {
    const searchInput = this.getSearchInput();
    await searchInput.waitFor({ state: 'visible', timeout: DEFAULT_TIMEOUTS.element });
    await searchInput.click();
    await searchInput.fill(query);
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Clica no botão de criar novo paciente
   */
  async clickCreateButton(): Promise<void> {
    const button = this.getCreateButton();
    await button.click();
    await waitForInertiaNavigation(this.page);
  }
}

