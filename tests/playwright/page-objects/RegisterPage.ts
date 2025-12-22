import { Page, Locator } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';
import { expectVisibleAndEnabled } from '../utils/custom-assertions';
import { waitForAnySelector } from '../utils/wait-helpers';
import { smallDelay } from '../utils/animation-helpers';

/**
 * Interface para dados do formulário de registro
 */
export interface RegisterFormData {
  businessName: string;
  marketVerticalId?: number;
  userName: string;
  userEmail: string;
  password: string;
  passwordConfirmation: string;
}

/**
 * Page Object para o formulário de Registro
 * 
 * Encapsula todas as interações com o formulário de registro,
 * tornando os testes mais legíveis e manuteníveis.
 * 
 * @example
 * ```typescript
 * const registerPage = new RegisterPage(page);
 * await registerPage.goto();
 * await registerPage.fillForm({
 *   businessName: 'Minha Clínica',
 *   userName: 'João Silva',
 *   userEmail: 'joao@example.com',
 *   password: 'password123',
 *   passwordConfirmation: 'password123'
 * });
 * await registerPage.submit();
 * ```
 */
export class RegisterPage {
  constructor(private page: Page) {}

  /**
   * Navega para o formulário de registro via LoginPage
   * 
   * O formulário de registro geralmente é acessado através
   * da página de login, então este método navega para login
   * e clica no link de registro.
   */
  async goto(): Promise<void> {
    // Navegar para login primeiro usando helper
    await navigateTo(this.page, '/login');
    
    // Clicar no link de registro
    await this.registerLink.click();
    await waitForInertiaNavigation(this.page);
    
    // Aguardar formulário aparecer
    await this.form.waitFor({ state: 'visible', timeout: 10_000 });
  }

  /**
   * Retorna o locator do formulário de registro
   */
  get form(): Locator {
    return this.page.locator('[data-cy="register-form"]');
  }

  /**
   * Retorna o locator do link de registro (na página de login)
   */
  get registerLink(): Locator {
    return this.page.locator('[data-cy="login-register-link"]');
  }

  /**
   * Retorna o locator do campo de nome do business
   */
  get businessNameField(): Locator {
    return this.page.locator('[data-cy="register-business-name"] input');
  }

  /**
   * Retorna o locator do campo de market vertical
   */
  get marketVerticalField(): Locator {
    return this.page.locator('[data-cy="register-market-vertical"] .ant-select-selector, #market_vertical_id .ant-select-selector').first();
  }

  /**
   * Retorna o locator do campo de nome do usuário
   */
  get userNameField(): Locator {
    return this.page.locator('[data-cy="register-user-name"] input');
  }

  /**
   * Retorna o locator do campo de email do usuário
   */
  get userEmailField(): Locator {
    return this.page.locator('[data-cy="register-user-email"] input');
  }

  /**
   * Retorna o locator do campo de senha
   */
  get passwordField(): Locator {
    return this.page.locator('[data-cy="register-password"] input');
  }

  /**
   * Retorna o locator do campo de confirmação de senha
   */
  get passwordConfirmationField(): Locator {
    return this.page.locator('[data-cy="register-password-confirmation"] input');
  }

  /**
   * Retorna o locator do botão de submit
   */
  get submitButton(): Locator {
    return this.page.locator('[data-cy="register-submit"]');
  }

  /**
   * Preenche o campo de nome do business
   */
  async fillBusinessName(name: string): Promise<void> {
    await this.businessNameField.fill(name);
    await smallDelay(this.page, 300);
  }

  /**
   * Seleciona o market vertical
   * 
   * @param optionIndex - Índice da opção (padrão: 0 = primeira opção)
   */
  async selectMarketVertical(optionIndex: number = 0): Promise<void> {
    if (await this.marketVerticalField.isVisible({ timeout: 2000 }).catch(() => false)) {
      await this.marketVerticalField.click();
      
      // Aguardar opções aparecerem
      const firstOption = await waitForAnySelector(
        this.page,
        ['.ant-select-item-option'],
        5_000
      );
      
      // Selecionar opção específica ou primeira
      const options = this.page.locator('.ant-select-item-option');
      const count = await options.count();
      if (count > optionIndex) {
        await options.nth(optionIndex).click();
      } else {
        await firstOption.click();
      }
      
      await smallDelay(this.page, 300);
    }
  }

  /**
   * Preenche o campo de nome do usuário
   */
  async fillUserName(name: string): Promise<void> {
    await this.userNameField.fill(name);
    await smallDelay(this.page, 300);
  }

  /**
   * Preenche o campo de email do usuário
   */
  async fillUserEmail(email: string): Promise<void> {
    await this.userEmailField.fill(email);
    await smallDelay(this.page, 300);
  }

  /**
   * Preenche o campo de senha
   */
  async fillPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
    await smallDelay(this.page, 300);
  }

  /**
   * Preenche o campo de confirmação de senha
   */
  async fillPasswordConfirmation(password: string): Promise<void> {
    await this.passwordConfirmationField.fill(password);
    await smallDelay(this.page, 300);
  }

  /**
   * Preenche o formulário completo
   * 
   * @param data - Dados do formulário
   */
  async fillForm(data: RegisterFormData): Promise<void> {
    await this.fillBusinessName(data.businessName);
    
    // Selecionar market vertical se necessário
    if (data.marketVerticalId !== undefined) {
      await this.selectMarketVertical(data.marketVerticalId);
    } else {
      // Selecionar primeira opção por padrão
      await this.selectMarketVertical(0);
    }
    
    await this.fillUserName(data.userName);
    await this.fillUserEmail(data.userEmail);
    await this.fillPassword(data.password);
    await this.fillPasswordConfirmation(data.passwordConfirmation);
  }

  /**
   * Submete o formulário de registro
   * 
   * Aguarda navegação do Inertia.js após submit.
   */
  async submit(): Promise<void> {
    await expectVisibleAndEnabled(this.submitButton);
    await this.submitButton.click();
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Realiza registro completo (preenche e submete)
   * 
   * @param data - Dados do formulário
   */
  async register(data: RegisterFormData): Promise<void> {
    await this.fillForm(data);
    await this.submit();
  }

  /**
   * Verifica se está no formulário de registro
   */
  async isOnRegisterForm(): Promise<boolean> {
    const form = this.form;
    return form.isVisible({ timeout: 2000 }).catch(() => false);
  }

  /**
   * Verifica se há mensagem de erro visível
   */
  async hasErrorMessage(): Promise<boolean> {
    const errorLocator = this.page.locator(
      'text=/obrigatório|required|inválido|invalid|erro|error/i'
    ).first();
    return errorLocator.isVisible({ timeout: 1000 }).catch(() => false);
  }

  /**
   * Obtém texto da mensagem de erro (se houver)
   */
  async getErrorMessage(): Promise<string | null> {
    const errorLocator = this.page.locator(
      'text=/obrigatório|required|inválido|invalid|erro|error/i'
    ).first();
    
    if (await errorLocator.isVisible({ timeout: 1000 }).catch(() => false)) {
      return errorLocator.textContent();
    }
    
    return null;
  }
}

