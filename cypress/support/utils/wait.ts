/**
 * Utilitários de espera e sincronização
 */

/**
 * Aguarda condição ser verdadeira
 */
export function waitUntil(
    condition: () => Cypress.Chainable<boolean>,
    options: { timeout?: number; interval?: number; errorMessage?: string } = {}
): void {
    const { timeout = 10000, interval = 500, errorMessage = 'Condition not met' } = options;
    const startTime = Date.now();

    const check = (): void => {
        condition().then((result: boolean) => {
            if (result) {
                return;
            }

            if (Date.now() - startTime >= timeout) {
                throw new Error(errorMessage);
            }

            cy.wait(interval).then(() => check());
        });
    };

    check();
}

/**
 * Aguarda animações CSS terminarem
 */
export function waitForAnimations(): void {
    cy.get('body').should('not.have.css', 'pointer-events', 'none');
    cy.wait(300); // Buffer para animações
}

/**
 * Aguarda requisições de rede terminarem
 */
export function waitForNetworkIdle(timeout = 5000): void {
    let lastRequestTime = Date.now();

    cy.intercept('**/*', (req) => {
        lastRequestTime = Date.now();
        req.continue();
    });

    cy.wait(500).then(() => {
        const checkIdle = (): void => {
            const timeSinceLastRequest = Date.now() - lastRequestTime;

            if (timeSinceLastRequest >= 500) {
                return;
            }

            if (Date.now() - lastRequestTime >= timeout) {
                return;
            }

            cy.wait(200).then(() => checkIdle());
        };

        checkIdle();
    });
}

/**
 * Aguarda elemento estar estável (sem mudanças de posição)
 */
export function waitForElementStable(selector: string): void {
    // Aguarda elemento estar visível e estável
    cy.get(selector).should('be.visible');
    cy.wait(300); // Buffer para estabilização
}

/**
 * Aguarda modal abrir
 */
export function waitForModalOpen(modalSelector = '[role="dialog"]'): void {
    cy.get(modalSelector).should('be.visible');
    waitForAnimations();
}

/**
 * Aguarda modal fechar
 */
export function waitForModalClose(modalSelector = '[role="dialog"]'): void {
    cy.get(modalSelector).should('not.exist');
    waitForAnimations();
}

/**
 * Aguarda toast/notification aparecer
 */
export function waitForToast(text?: string): Cypress.Chainable<JQuery<HTMLElement>> {
    const selector = text
        ? `.ant-message-notice:contains("${text}")`
        : '.ant-message-notice';

    return cy.get(selector, { timeout: 10000 }).should('be.visible');
}

/**
 * Aguarda toast desaparecer
 */
export function waitForToastDisappear(): void {
    cy.get('.ant-message-notice', { timeout: 10000 }).should('not.exist');
}

/**
 * Aguarda loading spinner desaparecer
 */
export function waitForSpinner(spinnerSelector = '.ant-spin'): void {
    cy.get(spinnerSelector, { timeout: 30000 }).should('not.exist');
}

/**
 * Aguarda skeleton loader desaparecer
 */
export function waitForSkeleton(skeletonSelector = '.ant-skeleton'): void {
    cy.get(skeletonSelector, { timeout: 30000 }).should('not.exist');
}

/**
 * Aguarda tabela carregar dados
 */
export function waitForTableLoad(tableSelector = '.ant-table'): void {
    cy.get(tableSelector).should('be.visible');
    cy.get(`${tableSelector} .ant-table-placeholder`).should('not.exist');
    waitForSpinner(`${tableSelector} .ant-spin`);
}

/**
 * Aguarda formulário estar pronto
 */
export function waitForFormReady(formSelector = 'form'): void {
    cy.get(formSelector).should('be.visible');
    cy.get(`${formSelector} [disabled]`).should('not.exist');
}

/**
 * Delay inteligente baseado no ambiente
 */
export function smartDelay(baseMs: number): void {
    const isCI = !!Cypress.env('CI');
    const mode = Cypress.env('TEST_MODE') || 'normal';

    let multiplier = 1;

    if (isCI) {
        multiplier = 1.5; // CI geralmente é mais lento
    }

    if (mode === 'fast') {
        multiplier = 0.5;
    } else if (mode === 'verbose') {
        multiplier = 2;
    }

    cy.wait(Math.round(baseMs * multiplier));
}
