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
  constructor(private page: Page) { }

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
      // Priorizar o card-header que contém os botões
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
    // 1. Tentar primeiro pelo data-switch (mais robusto com v-bind="$attrs")
    const switchByAttr = card.locator(`button[data-switch="${switchType}"]`).first();

    // Se encontrarmos pelo atributo e estiver visível, ótimo
    if (await switchByAttr.isVisible({ timeout: 500 }).catch(() => false)) {
      return switchByAttr;
    }

    // 2. Tentar pelo data-label-switch que acabamos de adicionar
    // Precisamos da versão para ser preciso
    const versionLabel = card.locator('.ant-tag, text=/\\d+\\.\\d+\\.\\d+/').first();
    const versionText = await versionLabel.textContent().catch(() => '');
    if (versionText) {
      const version = versionText.trim();
      const labelByAttr = card.locator(`span[data-label-switch="${version}:${switchType}"]`).first();
      if (await labelByAttr.isVisible({ timeout: 500 }).catch(() => false)) {
        // O switch deve ser o próximo irmão ou estar no mesmo container
        const parent = labelByAttr.locator('..');
        const btn = parent.locator('button').first();
        if (await btn.isVisible({ timeout: 500 }).catch(() => false)) {
          return btn;
        }
      }
    }

    // 3. Fallback: Procurar pelo label de texto exato seguido pelo botão
    const label = card.locator(`text="${switchType}"`).first();
    if (await label.isVisible({ timeout: 500 }).catch(() => false)) {
      const parent = label.locator('..');
      const btn = parent.locator('button').first();
      if (await btn.isVisible({ timeout: 500 }).catch(() => false)) {
        return btn;
      }
    }

    // Se nenhum for encontrado com visibilidade rápida, retorna o locator por atributo
    // para que o Playwright aplique seu próprio retry logic se necessário
    return switchByAttr;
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
   * Aguarda o switch parar de carregar (sumir o spinner)
   * 
   * @param switchElement - Locator do switch
   * @param timeout - Timeout em ms
   */
  async waitForSwitchNotLoading(switchElement: Locator, timeout = 5000): Promise<boolean> {
    try {
      // O spinner é um SVG com a classe animate-spin
      const spinner = switchElement.locator('svg.animate-spin');
      await spinner.waitFor({ state: 'hidden', timeout });
      return true;
    } catch {
      return false;
    }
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
      '.ant-tag',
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

