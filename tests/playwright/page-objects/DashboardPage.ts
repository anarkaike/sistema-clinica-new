import { Page, Locator } from '@playwright/test';
import { navigateTo } from '../utils/navigation';
import { waitForModal } from '../utils/wait-helpers';
import { smallDelay } from '../utils/animation-helpers';

/**
 * Page Object para a página de Dashboard
 * 
 * Encapsula interações com o dashboard e elementos comuns.
 * 
 * @example
 * ```typescript
 * const dashboard = new DashboardPage(page);
 * await dashboard.goto();
 * await dashboard.openChangelog();
 * ```
 */
export class DashboardPage {
  constructor(private page: Page) {}

  /**
   * Navega para o dashboard
   */
  async goto(): Promise<void> {
    await navigateTo(this.page, '/dashboard');
  }

  /**
   * Retorna o locator do título do dashboard
   */
  get title(): Locator {
    return this.page.locator('text=/Dashboard|Visão geral/i').first();
  }

  /**
   * Retorna o locator do botão de abrir changelog
   */
  get changelogButton(): Locator {
    return this.page.locator(
      'button[aria-label="Changelog"], button[title="Changelog"], [data-cy="open-changelog"]'
    ).first();
  }

  /**
   * Abre o modal de changelog
   * 
   * @param timeout - Timeout em milissegundos
   * @returns Locator do modal aberto
   */
  async openChangelog(timeout = 10_000): Promise<Locator> {
    // Verificar se modal já está aberto
    const existingModal = this.page.locator('.changelog-modal').first();
    if (await existingModal.isVisible({ timeout: 1000 }).catch(() => false)) {
      return existingModal;
    }

    // Fechar modal existente se houver
    const otherModal = this.page.locator('.ant-modal-wrap').first();
    if (await otherModal.isVisible({ timeout: 1000 }).catch(() => false)) {
      const closeButton = otherModal.locator('.ant-modal-close').first();
      if (await closeButton.isVisible({ timeout: 500 }).catch(() => false)) {
        await closeButton.click();
        await smallDelay(this.page, 500);
      }
    }

    // Clicar no botão de changelog
    await this.changelogButton.click({ force: true });
    await smallDelay(this.page, 1500); // Aguardar modal abrir

    // Aguardar modal aparecer
    return waitForModal(this.page, '.changelog-modal', timeout);
  }

  /**
   * Navega para o dashboard com changelog aberto via URL
   */
  async gotoWithChangelog(): Promise<void> {
    await navigateTo(this.page, '/dashboard?changelog=open');
  }

  /**
   * Verifica se está no dashboard
   */
  async isOnDashboard(): Promise<boolean> {
    try {
      // Verificar se há indicadores de dashboard
      const dashboardIndicator = this.title;
      const isVisible = await dashboardIndicator.isVisible({ timeout: 5000 }).catch(() => false);
      return isVisible || this.page.url().includes('/dashboard');
    } catch {
      return this.page.url().includes('/dashboard');
    }
  }

  /**
   * Verifica se está no dashboard e lança erro se não estiver
   * 
   * Útil para assertions em testes
   * 
   * @example
   * ```typescript
   * await dashboard.expectOnDashboard();
   * ```
   */
  async expectOnDashboard(): Promise<void> {
    const isOnDashboard = await this.isOnDashboard();
    if (!isOnDashboard) {
      throw new Error(`Esperado estar no dashboard, mas URL atual é: ${this.page.url()}`);
    }
  }
}
