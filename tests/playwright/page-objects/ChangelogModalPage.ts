import { Page, Locator } from '@playwright/test';
import { waitForModal, waitForAnySelector } from '../utils/wait-helpers';
import { expectModalVisible } from '../utils/custom-assertions';
import { smallDelay, waitForElementTransition } from '../utils/animation-helpers';

/**
 * Tipos de switches no changelog
 */
export type SwitchType = 'Visto' | 'Testado' | 'Lido';

/**
 * Page Object para o Modal de Changelog
 * 
 * Encapsula todas as interações com o modal de changelog,
 * incluindo abertura, navegação entre versões e interação com switches.
 * 
 * @example
 * ```typescript
 * const changelog = new ChangelogModalPage(page);
 * await changelog.open();
 * const versions = await changelog.getVersions();
 * await changelog.toggleSwitch(versions[0], 'Visto');
 * ```
 */
export class ChangelogModalPage {
  constructor(private page: Page) {}

  /**
   * Retorna o locator do modal
   */
  get modal(): Locator {
    return this.page.locator('.changelog-modal').first();
  }

  /**
   * Retorna o locator do botão de fechar
   */
  get closeButton(): Locator {
    return this.modal.locator('.ant-modal-close, button[aria-label="Close"]').first();
  }

  /**
   * Abre o modal de changelog
   * 
   * @param timeout - Timeout em milissegundos
   */
  async open(timeout = 10_000): Promise<void> {
    // Verificar se já está aberto
    if (await this.modal.isVisible({ timeout: 1000 }).catch(() => false)) {
      return;
    }

    // Fechar modal existente se houver
    const existingModal = this.page.locator('.ant-modal-wrap').first();
    if (await existingModal.isVisible({ timeout: 1000 }).catch(() => false)) {
      const closeBtn = existingModal.locator('.ant-modal-close').first();
      if (await closeBtn.isVisible({ timeout: 500 }).catch(() => false)) {
        await closeBtn.click();
        await this.page.waitForTimeout(500);
      }
    }

    // Tentar encontrar e clicar no botão de abrir changelog
    const trigger = await waitForAnySelector(
      this.page,
      [
        'button[aria-label="Changelog"]',
        'button[title="Changelog"]',
        '[data-cy="open-changelog"]',
      ],
      timeout
    );

    await trigger.click({ force: true });
    await smallDelay(this.page, 1500); // Aguardar modal abrir

    // Aguardar modal aparecer
    await waitForModal(this.page, '.changelog-modal', timeout);
    await expectModalVisible(this.page, '.changelog-modal');
  }

  /**
   * Fecha o modal
   */
  async close(): Promise<void> {
    await this.closeButton.click();
    await smallDelay(this.page, 500); // Aguardar modal fechar
  }

  /**
   * Verifica se há erro no modal
   * 
   * @returns Objeto com informação sobre o erro
   */
  async checkForError(): Promise<{ hasError: boolean; errorMessage: string | null }> {
    const errorByTestId = this.page.locator('[data-testid="changelog-error"]').first();

    if (await errorByTestId.isVisible({ timeout: 1000 }).catch(() => false)) {
      const errorMessage = this.page.locator('[data-cy="changelog-error-message"]').first();
      if (await errorMessage.isVisible({ timeout: 500 }).catch(() => false)) {
        const errorText = await errorMessage.textContent().catch(() => null);
        return { hasError: true, errorMessage: errorText?.trim() || null };
      }
    }

    const errorSelectors = [
      '[data-cy="changelog-error-message"]',
      '.changelog-modal .text-red-500',
      '.changelog-modal [class*="text-red"]',
      '.changelog-modal:has-text("Erro")',
      '.changelog-modal:has-text("erro")',
    ];

    for (const selector of errorSelectors) {
      const errorElement = this.page.locator(selector).first();
      if (await errorElement.isVisible({ timeout: 1000 }).catch(() => false)) {
        const errorText = await errorElement.textContent().catch(() => null);
        if (errorText && (errorText.includes('Erro') || errorText.includes('erro') || errorText.includes('carregar'))) {
          return { hasError: true, errorMessage: errorText.trim() };
        }
      }
    }

    return { hasError: false, errorMessage: null };
  }

  /**
   * Encontra cards de versões no modal
   * 
   * @returns Objeto com locator dos cards e contagem
   */
  async findVersionCards(): Promise<{ cards: Locator; count: number }> {
    const candidateLocators: Locator[] = [
      this.page
        .locator('[data-testid="card-header"]')
        .filter({ has: this.page.locator('text=Visto, text=Testado, text=Lido') }),
      this.page.locator('[data-testid="card-header"]'),
      this.page.locator('.changelog-modal [data-testid="card"]'),
      this.page.locator('.changelog-modal .ant-card-head'),
    ];

    for (const locator of candidateLocators) {
      const count = await locator.count().catch(() => 0);
      if (count > 0) {
        return { cards: locator, count };
      }
    }

    // Fallback
    const fallback = this.page.locator('.changelog-modal');
    const fallbackCards = fallback.locator('section');
    const fallbackCount = await fallbackCards.count().catch(() => 0);
    return { cards: fallbackCards, count: fallbackCount };
  }

  /**
   * Encontra um switch específico em um card de versão
   * 
   * @param card - Locator do card da versão
   * @param switchType - Tipo do switch ('Visto', 'Testado', 'Lido')
   * @returns Locator do switch
   */
  async findSwitchInCard(card: Locator, switchType: SwitchType): Promise<Locator> {
    const label = card.locator(`text=${switchType}`).first();
    await label.waitFor({ state: 'attached', timeout: 3000 }).catch(() => undefined);

    const labelVisible = await label.isVisible({ timeout: 1000 }).catch(() => false);
    if (!labelVisible) {
      throw new Error(`Label "${switchType}" não encontrado ou não visível no card.`);
    }

    // Tentar encontrar o botão próximo ao label
    const candidates: Locator[] = [
      label.locator('xpath=following-sibling::button[1]'),
      label.locator('xpath=following-sibling::*[1]//button'),
      label.locator('xpath=parent::*//button[contains(@class, "rounded-full")]'),
      label.locator('xpath=ancestor::*[contains(@class, "flex")][1]//button[contains(@class, "rounded-full")]'),
      card.locator(`text=${switchType}`).locator('xpath=following::button[contains(@class, "h-6") or contains(@class, "w-11")][1]'),
      card.locator(`text=${switchType}`).locator('xpath=following::button[1]'),
    ];

    for (const candidate of candidates) {
      const first = candidate.first();
      const count = await first.count().catch(() => 0);
      if (count > 0) {
        const visible = await first.isVisible({ timeout: 1000 }).catch(() => false);
        if (visible) {
          const hasToggleClasses = await first.evaluate((el: HTMLElement) => {
            return el.classList.contains('rounded-full') && 
                   (el.classList.contains('h-6') || el.classList.contains('w-11') || 
                    el.offsetWidth === 44 || el.offsetHeight === 24);
          }).catch(() => false);

          if (hasToggleClasses) {
            return first;
          }
        }
      }
    }

    throw new Error(`Switch "${switchType}" não encontrado no card.`);
  }

  /**
   * Obtém o locator do elemento de erro visual (text-red-500)
   * 
   * @returns Locator do elemento de erro
   */
  getErrorElement(): Locator {
    return this.page.locator('.changelog-modal .text-red-500').first();
  }

  /**
   * Conta versões usando seletores alternativos
   * 
   * Útil para verificar quando há erro e não há versões carregadas
   * 
   * @returns Número de versões encontradas
   */
  async countVersionsWithFallback(): Promise<number> {
    const versions = this.page.locator('.changelog-version, [class*="changelog-version"]');
    return await versions.count();
  }

  /**
   * Verifica se um switch está ativo
   * 
   * @param switchElement - Locator do switch
   * @returns true se o switch está ativo
   */
  async isSwitchActive(switchElement: Locator): Promise<boolean> {
    return switchElement.evaluate((el: HTMLElement) => {
      const button = el;
      const span = button.querySelector('span');

      if (button.classList.contains('bg-violet-600')) {
        return true;
      }

      if (span?.classList.contains('left-5')) {
        return true;
      }

      const bgColor = window.getComputedStyle(button).backgroundColor;
      if (bgColor.includes('124, 58, 237')) {
        return true;
      }

      if (span) {
        const spanStyle = window.getComputedStyle(span);
        const left = spanStyle.left;
        if (left && (left.includes('20px') || left.includes('1.25rem') || parseFloat(left) > 10)) {
          return true;
        }
      }

      return false;
    }).catch(() => false);
  }

  /**
   * Alterna um switch (clica nele)
   * 
   * @param card - Locator do card da versão
   * @param switchType - Tipo do switch
   */
  async toggleSwitch(card: Locator, switchType: SwitchType): Promise<void> {
    const switchElement = await this.findSwitchInCard(card, switchType);
    await switchElement.click();
    await waitForElementTransition(switchElement, 500); // Aguardar animação
  }

  /**
   * Verifica se o modal está visível
   */
  async expectVisible(): Promise<void> {
    await expectModalVisible(this.page, '.changelog-modal');
  }

  /**
   * Obtém informações da versão de um card
   * 
   * Tenta encontrar o número de versão usando múltiplas estratégias
   * 
   * @param card - Locator do card da versão
   * @param index - Índice do card (usado como fallback)
   * @returns Objeto com versão e card
   * 
   * @example
   * ```typescript
   * const { version, card } = await changelogModal.getVersionInfo(card, 0);
   * console.log(`Versão encontrada: ${version}`);
   * ```
   */
  async getVersionInfo(card: Locator, index: number): Promise<{ version: string; card: Locator }> {
    const selectors = [
      'a-tag',
      '[data-testid="version-label"]',
      '[data-version]',
      'text=/\\d+\\.\\d+\\.\\d+/',
    ];

    for (const selector of selectors) {
      const locator = card.locator(selector).first();
      const hasLocator = await locator.count().catch(() => 0);
      if (hasLocator > 0) {
        const text = await locator.textContent().catch(() => null);
        if (text) {
          return { version: text.trim(), card };
        }
      }
    }

    return { version: `version-${index + 1}`, card };
  }
}

