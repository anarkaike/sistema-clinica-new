/**
 * Page Object para a página de Login
 */

import { BasePage } from './BasePage';
import { DemoRole, getDemoCredentials } from '../utils/credentials';

export class LoginPage extends BasePage {
    protected readonly path = '/login';

    // Seletores
    // NOTA: O data-cy está no FormField (a-form-item), não no input diretamente
    // Usamos seletores mais flexíveis para encontrar os inputs
    private readonly selectors = {
        emailInput: '[data-cy="login-email"] input, #email',
        passwordInput: '[data-cy="login-password"] input, #password',
        submitButton: '[data-cy="login-submit"]',
        registerLink: '[data-cy="login-register-link"]',
        forgotPasswordLink: '[data-cy="login-forgot-password"]',
        errorMessage: '[data-cy="login-error"], .ant-form-item-explain-error, .ant-message-error, .text-red-400, .text-red-500',
        rememberMe: '[data-cy="login-remember"]',
    };

    /**
     * Obtém campo de email
     */
    getEmailField(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.emailInput);
    }

    /**
     * Obtém campo de senha
     */
    getPasswordField(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.passwordInput);
    }

    /**
     * Obtém botão de submit
     */
    getSubmitButton(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.submitButton);
    }

    /**
     * Preenche email
     */
    fillEmail(email: string): this {
        this.getEmailField().clear().type(email);
        return this;
    }

    /**
     * Preenche senha
     */
    fillPassword(password: string): this {
        this.getPasswordField().clear().type(password);
        return this;
    }

    /**
     * Preenche formulário completo
     */
    fillForm(email: string, password: string): this {
        this.fillEmail(email);
        this.fillPassword(password);
        return this;
    }

    /**
     * Submete formulário
     */
    submit(): void {
        this.getSubmitButton().click();
        // Aguardar apenas o cookie de sessão (aplicação não redireciona automaticamente)
        cy.getCookie('laravel-session', { timeout: 15000 }).should('exist');
    }

    /**
     * Realiza login completo
     */
    login(email: string, password: string): void {
        this.fillForm(email, password);
        this.submit();
    }

    /**
     * Realiza login com credenciais demo
     */
    loginAsRole(role: DemoRole = 'admin'): void {
        const credentials = getDemoCredentials(role);
        this.login(credentials.email, credentials.password);
    }

    /**
     * Clica no link de registro
     */
    clickRegisterLink(): void {
        cy.get(this.selectors.registerLink).click();
        this.waitForNavigation();
    }

    /**
     * Clica no link "Esqueci a senha"
     */
    clickForgotPasswordLink(): void {
        cy.get(this.selectors.forgotPasswordLink).click();
        this.waitForNavigation();
    }

    /**
     * Marca checkbox "Lembrar-me"
     */
    checkRememberMe(): this {
        cy.get(this.selectors.rememberMe).check();
        return this;
    }

    /**
     * Verifica se há erro de validação
     */
    hasValidationError(): Cypress.Chainable<boolean> {
        return cy.get('body').then(($body) => {
            return $body.find(this.selectors.errorMessage).length > 0;
        });
    }

    /**
     * Obtém mensagem de erro
     */
    getErrorMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.errorMessage);
    }

    /**
     * Verifica se está na página de login
     */
    isOnLoginPage(): Cypress.Chainable<boolean> {
        return cy.url().then((url) => url.includes('/login'));
    }

    /**
     * Verifica login bem sucedido (redirecionou para dashboard)
     */
    assertLoginSuccess(): void {
        // Aguardar cookie de sessão ser criado
        cy.getCookie('laravel-session', { timeout: 20000 }).should('exist');

        // Sempre forçar navegação ao dashboard após login UI (aplicação não redireciona automaticamente)
        cy.visit('/dashboard', { timeout: 30000 });

        // Validar que está no dashboard
        cy.url({ timeout: 20000 }).should('match', /\/(dashboard|home)/);
    }

    /**
     * Verifica login falhou
     */
    assertLoginFailed(): void {
        cy.url().should('include', '/login');
        this.getErrorMessage().should('be.visible');
    }
}

// Singleton para uso direto
export const loginPage = new LoginPage();
