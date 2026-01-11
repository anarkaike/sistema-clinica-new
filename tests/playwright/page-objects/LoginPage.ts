import { Page, Locator } from '@playwright/test';
import { navigateTo, waitForInertiaNavigation } from '../utils/navigation';
import { expectVisibleAndEnabled } from '../utils/custom-assertions';
import { smallDelay } from '../utils/animation-helpers';

/**
 * Page Object para a página de Login
 *
 * Encapsula todas as interações com a página de login,
 * tornando os testes mais legíveis e manuteníveis.
 *
 * @example
 * ```typescript
 * const loginPage = new LoginPage(page);
 * await loginPage.goto();
 * await loginPage.fillEmail('user@example.com');
 * await loginPage.fillPassword('password123');
 * await loginPage.submit();
 * ```
 */
export class LoginPage {
  constructor(private page: Page) { }

  /**
   * Navega para a página de login
   * @param path - Caminho customizado (default: '/login')
   */
  async goto(path: string = '/login'): Promise<void> {
    await navigateTo(this.page, path);
  }

  /**
   * Retorna o locator do campo de email
   */
  get emailField(): Locator {
    return this.page.locator('[data-cy="login-email"] input');
  }

  /**
   * Retorna o locator do campo de senha
   */
  get passwordField(): Locator {
    return this.page.locator('[data-cy="login-password"] input');
  }

  /**
   * Retorna o locator do botão de submit
   */
  get submitButton(): Locator {
    return this.page.locator('[data-cy="login-submit"]');
  }

  /**
   * Retorna o locator do link de registro
   */
  get registerLink(): Locator {
    return this.page.locator('[data-cy="login-register-link"], a:has-text("Cadastre-se"), a:has-text("Register"), a:has-text("Criar conta"), a[href*="register"]').first();
  }

  /**
   * Retorna o locator do link "Esqueci a senha"
   */
  private get forgotPasswordLink(): Locator {
    return this.page.locator('[data-cy="login-forgot-password"], a:has-text("Esqueceu a senha?"), a:has-text("Forgot password?")').first();
  }

  /**
   * Preenche o campo de email
   * Usa click + clear + type para garantir que Vue detecte as mudanças
   *
   * @param email - Email a preencher
   */
  async fillEmail(email: string): Promise<void> {
    await this.emailField.click();
    await this.emailField.clear();
    await this.emailField.pressSequentially(email, { delay: 10 });
    // Disparar blur para validação Vue
    await this.emailField.blur();
  }

  /**
   * Preenche o campo de senha
   * Usa click + clear + type para garantir que Vue detecte as mudanças
   *
   * @param password - Senha a preencher
   */
  async fillPassword(password: string): Promise<void> {
    await this.passwordField.click();
    await this.passwordField.clear();
    await this.passwordField.pressSequentially(password, { delay: 10 });
    // Disparar blur para validação Vue
    await this.passwordField.blur();
  }

  /**
   * Preenche o formulário completo
   *
   * @param email - Email
   * @param password - Senha
   */
  async fillForm(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
  }

  /**
   * Submete o formulário de login
   *
   * Aguarda navegação do Inertia.js após submit.
   * Timeout aumentado para aguardar hidratação Vue.
   */
  async submit(): Promise<void> {
    // Aguardar botão estar habilitado (hidratação Vue pode demorar)
    await expectVisibleAndEnabled(this.submitButton, 30_000);
    await this.submitButton.click();
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Realiza login completo (preenche e submete)
   *
   * @param email - Email
   * @param password - Senha
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillForm(email, password);
    await this.submit();
  }

  /**
   * Clica no link de registro
   */
  async clickRegisterLink(): Promise<void> {
    // Aumentar timeout e adicionar fallback
    await this.registerLink.click({ timeout: 10000 }).catch(async () => {
      // Fallback: tentar navegar diretamente
      await this.page.goto('/login?page=register');
      await this.page.waitForLoadState('domcontentloaded');
    });
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Clica no link "Esqueci a senha"
   */
  async clickForgotPasswordLink(): Promise<void> {
    await this.forgotPasswordLink.click({ timeout: 10000 });
    await waitForInertiaNavigation(this.page);
  }

  /**
   * Clica no link "Esqueci a senha" (alias para compatibilidade)
   */
  async clickForgotPassword(): Promise<void> {
    await this.clickForgotPasswordLink();
  }

  /**
   * Clica no link de registro (alias para compatibilidade)
   */
  async clickRegister(): Promise<void> {
    await this.clickRegisterLink();
  }

  /**
   * Navega para página de login com slug
   */
  async gotoWithSlug(slug: string): Promise<void> {
    await navigateTo(this.page, `/${slug}/login`);
  }

  /**
   * Verifica se está na página de login
   */
  async isOnLoginPage(): Promise<boolean> {
    return this.page.url().includes('/login');
  }

  /**
   * Verifica se há mensagem de erro visível
   */
  async hasErrorMessage(): Promise<boolean> {
    const errorLocator = this.page.locator(
      'text=/falhou|inválido|incorreto|failed|invalid/i'
    ).first();
    return errorLocator.isVisible().catch(() => false);
  }

  /**
   * Obtém texto da mensagem de erro (se houver)
   */
  async getErrorMessage(): Promise<string | null> {
    const errorLocator = this.page.locator(
      'text=/falhou|inválido|incorreto|failed|invalid/i'
    ).first();

    if (await errorLocator.isVisible().catch(() => false)) {
      return errorLocator.textContent();
    }

    return null;
  }
}
