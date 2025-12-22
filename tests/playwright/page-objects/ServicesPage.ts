import { Page, Locator } from '@playwright/test';
import { navigateTo } from '../utils/navigation';
import { waitForModal, waitForModalToClose } from '../utils/wait-helpers';
import { expectModalVisible, expectModalHidden } from '../utils/custom-assertions';
import { generateServiceData } from '../factories/test-data-factory';
import { smallDelay } from '../utils/animation-helpers';

/**
 * Interface para dados do formulário de serviço
 */
export interface ServiceFormData {
  name: string;
  duration: number;
  price: number; // Em centavos (ex: 10000 = R$ 100,00)
  minSessions: number;
  maxSessions: number;
}

/**
 * Page Object para a página de Serviços
 * 
 * Encapsula todas as interações com a página de serviços,
 * incluindo criação, edição e listagem.
 * 
 * @example
 * ```typescript
 * const servicesPage = new ServicesPage(page);
 * await servicesPage.goto();
 * await servicesPage.createService({
 *   name: 'Massagem',
 *   duration: 60,
 *   price: 15000, // R$ 150,00
 *   minSessions: 1,
 *   maxSessions: 1
 * });
 * ```
 */
export class ServicesPage {
  constructor(private page: Page) {}

  /**
   * Navega para a página de serviços
   */
  async goto(): Promise<void> {
    await navigateTo(this.page, '/services');
  }

  /**
   * Retorna o locator do botão de criar serviço
   */
  get createButton(): Locator {
    return this.page.locator('[data-cy="entity-index-create"]');
  }

  /**
   * Retorna o locator do campo de nome
   */
  get nameField(): Locator {
    return this.page.locator('[data-cy="service-form-name"] input');
  }

  /**
   * Retorna o locator do campo de duração
   */
  get durationField(): Locator {
    return this.page.locator('[data-cy="service-form-duration"] input');
  }

  /**
   * Retorna o locator do campo de preço
   */
  get priceField(): Locator {
    return this.page.locator('[data-cy="service-form-price"] input');
  }

  /**
   * Retorna o locator do campo de sessões mínimas
   */
  get minSessionsField(): Locator {
    return this.page.locator('[data-cy="service-form-min-sessions"] input');
  }

  /**
   * Retorna o locator do campo de sessões máximas
   */
  get maxSessionsField(): Locator {
    return this.page.locator('[data-cy="service-form-max-sessions"] input');
  }

  /**
   * Retorna o locator do botão de salvar
   */
  get saveButton(): Locator {
    return this.page.locator('[data-cy="modal-save"]');
  }

  /**
   * Retorna o locator do botão de cancelar
   */
  get cancelButton(): Locator {
    return this.page.locator('[data-cy="modal-cancel"]');
  }

  /**
   * Abre o modal de criação de serviço
   * 
   * @returns Locator do modal aberto
   */
  async openCreateModal(): Promise<Locator> {
    await this.createButton.click();
    return waitForModal(this.page);
  }

  /**
   * Preenche o campo de nome
   */
  async fillName(name: string): Promise<void> {
    await this.nameField.fill(name);
    await smallDelay(this.page, 300); // Aguardar validação
  }

  /**
   * Preenche o campo de duração
   */
  async fillDuration(duration: number): Promise<void> {
    await this.durationField.fill(String(duration));
    await smallDelay(this.page, 300); // Aguardar validação
  }

  /**
   * Preenche o campo de preço
   * 
   * @param price - Preço em centavos (ex: 10000 = R$ 100,00)
   */
  async fillPrice(price: number): Promise<void> {
    await this.priceField.fill(String(price));
    await smallDelay(this.page, 300); // Aguardar validação
  }

  /**
   * Preenche o campo de sessões mínimas
   */
  async fillMinSessions(min: number): Promise<void> {
    await this.minSessionsField.fill(String(min));
    await smallDelay(this.page, 300); // Aguardar validação
  }

  /**
   * Preenche o campo de sessões máximas
   */
  async fillMaxSessions(max: number): Promise<void> {
    await this.maxSessionsField.fill(String(max));
    await smallDelay(this.page, 300); // Aguardar validação
  }

  /**
   * Preenche o formulário completo
   */
  async fillForm(data: ServiceFormData): Promise<void> {
    await this.fillName(data.name);
    await this.fillDuration(data.duration);
    await this.fillPrice(data.price);
    await this.fillMinSessions(data.minSessions);
    await this.fillMaxSessions(data.maxSessions);
  }

  /**
   * Submete o formulário (salva)
   */
  async submit(): Promise<void> {
    await this.saveButton.click();
    await waitForModalToClose(this.page);
  }

  /**
   * Cancela o formulário
   */
  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await waitForModalToClose(this.page);
  }

  /**
   * Cria um serviço completo (abre modal, preenche e salva)
   * 
   * @param data - Dados do serviço (opcional, usa dados gerados se não fornecido)
   * @returns Nome do serviço criado
   */
  async createService(data?: Partial<ServiceFormData>): Promise<string> {
    const serviceData = {
      ...generateServiceData(),
      ...data,
    };

    await this.openCreateModal();
    await this.fillForm(serviceData as ServiceFormData);
    await this.submit();

    return serviceData.name;
  }

  /**
   * Verifica se um serviço está na lista
   * 
   * @param serviceName - Nome do serviço
   * @param timeout - Timeout em milissegundos
   */
  async expectServiceInList(
    serviceName: string,
    timeout = 15_000
  ): Promise<void> {
    const serviceLocator = this.page.getByText(serviceName).first();
    await serviceLocator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Verifica se o modal está fechado
   */
  async expectModalClosed(): Promise<void> {
    await expectModalHidden(this.page);
  }

  /**
   * Verifica se o modal está aberto
   */
  async expectModalOpen(): Promise<void> {
    await expectModalVisible(this.page);
  }
}

