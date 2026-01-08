/**
 * Base Page Object
 *
 * Classe base para todos os Page Objects.
 * Fornece métodos comuns e padrões de navegação.
 */

export abstract class BasePage {
    /**
     * URL base da página (deve ser sobrescrita)
     */
    protected abstract readonly path: string;

    /**
     * Navega para a página
     */
    visit(): Cypress.Chainable<Cypress.AUTWindow> {
        return cy.visit(this.path);
    }

    /**
     * Navega para a página com parâmetros
     */
    visitWithParams(params: Record<string, string>): Cypress.Chainable<Cypress.AUTWindow> {
        const queryString = new URLSearchParams(params).toString();
        return cy.visit(`${this.path}?${queryString}`);
    }

    /**
     * Verifica se está na página correta
     */
    assertOnPage(): void {
        cy.url().should('include', this.path);
    }

    /**
     * Obtém elemento por data-cy
     */
    getByCy(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(`[data-cy="${selector}"]`);
    }

    /**
     * Obtém elemento por data-testid
     */
    getByTestId(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(`[data-testid="${selector}"]`);
    }

    /**
     * Aguarda página carregar
     */
    waitForLoad(): void {
        cy.waitForPageLoad();
    }

    /**
     * Aguarda navegação Inertia
     */
    waitForNavigation(): void {
        cy.waitForInertia();
    }

    /**
     * Verifica se elemento existe
     */
    elementExists(selector: string): Cypress.Chainable<boolean> {
        return cy.get('body').then(($body) => {
            return $body.find(selector).length > 0;
        });
    }

    /**
     * Clica em elemento e aguarda navegação
     */
    clickAndNavigate(selector: string): void {
        cy.get(selector).click();
        this.waitForNavigation();
    }

    /**
     * Obtém título da página
     */
    getPageTitle(): Cypress.Chainable<string> {
        return cy.title();
    }

    /**
     * Verifica título da página
     */
    assertPageTitle(expectedTitle: string): void {
        cy.title().should('include', expectedTitle);
    }

    /**
     * Obtém breadcrumb atual
     */
    getBreadcrumb(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get('.ant-breadcrumb, [data-cy="breadcrumb"]');
    }

    /**
     * Verifica mensagem de sucesso
     */
    assertSuccessMessage(message?: string): void {
        const selector = message
            ? `.ant-message-success:contains("${message}")`
            : '.ant-message-success';
        cy.get(selector).should('be.visible');
    }

    /**
     * Verifica mensagem de erro
     */
    assertErrorMessage(message?: string): void {
        const selector = message
            ? `.ant-message-error:contains("${message}")`
            : '.ant-message-error';
        cy.get(selector).should('be.visible');
    }

    /**
     * Fecha modal aberto
     */
    closeModal(): void {
        cy.get('[data-cy="modal-close"], .ant-modal-close').click();
        cy.get('.ant-modal').should('not.exist');
    }

    /**
     * Confirma dialog
     */
    confirmDialog(): void {
        cy.get('.ant-modal-confirm-btns .ant-btn-primary').click();
    }

    /**
     * Cancela dialog
     */
    cancelDialog(): void {
        cy.get('.ant-modal-confirm-btns .ant-btn-default').click();
    }
}
