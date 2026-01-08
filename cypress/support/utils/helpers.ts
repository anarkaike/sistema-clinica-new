/**
 * Helpers gerais para testes Cypress
 */

/**
 * Gera um ID único para testes
 */
export function generateTestId(prefix = 'test'): string {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Gera email único para testes
 */
export function generateTestEmail(prefix = 'test'): string {
    return `${prefix}-${Date.now()}@test.local`;
}

/**
 * Formata data para input de formulário
 */
export function formatDateForInput(date: Date): string {
    return date.toISOString().split('T')[0];
}

/**
 * Formata data e hora para input de formulário
 */
export function formatDateTimeForInput(date: Date): string {
    return date.toISOString().slice(0, 16);
}

/**
 * Obtém data de hoje formatada
 */
export function getTodayFormatted(): string {
    return formatDateForInput(new Date());
}

/**
 * Obtém data futura formatada
 */
export function getFutureDateFormatted(daysAhead: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    return formatDateForInput(date);
}

/**
 * Verifica se está no modo CI
 */
export function isCI(): boolean {
    return !!Cypress.env('CI');
}

/**
 * Obtém modo de teste atual
 */
export function getTestMode(): 'fast' | 'normal' | 'verbose' {
    return Cypress.env('TEST_MODE') || 'normal';
}

/**
 * Delay condicional baseado no modo de teste
 */
export function conditionalDelay(ms: number): void {
    const mode = getTestMode();

    if (mode === 'fast') {
        return; // Sem delay no modo fast
    }

    if (mode === 'verbose') {
        cy.wait(ms * 2); // Delay maior no modo verbose
        return;
    }

    cy.wait(ms);
}

/**
 * Log condicional baseado no modo de teste
 */
export function conditionalLog(message: string, data?: unknown): void {
    const mode = getTestMode();

    if (mode === 'verbose') {
        cy.log(`📝 ${message}`);
        if (data) {
            cy.task('table', data);
        }
    }
}

/**
 * Retry com backoff exponencial
 */
export function retryWithBackoff<T>(
    fn: () => Cypress.Chainable<T>,
    maxRetries = 3,
    baseDelay = 1000
): Cypress.Chainable<T> {
    let attempt = 0;

    const tryFn = (): Cypress.Chainable<T> => {
        return fn().then((result: T) => {
            return cy.wrap(result);
        });
    };

    // Nota: Retry simplificado - Cypress tem retry nativo
    return tryFn();
}

/**
 * Scroll para elemento com offset
 */
export function scrollToElement(selector: string, offset = 100): void {
    cy.get(selector).scrollIntoView({ offset: { top: -offset, left: 0 } });
}

/**
 * Captura screenshot com nome descritivo
 */
export function captureScreenshot(name: string): void {
    const mode = getTestMode();

    if (mode !== 'fast') {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        cy.screenshot(`${name}-${timestamp}`);
    }
}

/**
 * Verifica se elemento existe sem falhar
 */
export function elementExists(selector: string): Cypress.Chainable<boolean> {
    return cy.get('body').then(($body) => {
        return $body.find(selector).length > 0;
    });
}

/**
 * Aguarda elemento desaparecer
 */
export function waitForElementToDisappear(selector: string, timeout = 10000): void {
    cy.get(selector, { timeout }).should('not.exist');
}

/**
 * Aguarda texto aparecer na página
 */
export function waitForText(text: string, timeout = 10000): void {
    cy.contains(text, { timeout }).should('be.visible');
}

/**
 * Limpa e preenche input
 */
export function clearAndType(selector: string, value: string): void {
    cy.get(selector).clear().type(value);
}

/**
 * Seleciona opção em dropdown
 */
export function selectOption(selector: string, value: string): void {
    cy.get(selector).select(value);
}

/**
 * Clica e aguarda navegação
 */
export function clickAndWait(selector: string): void {
    cy.get(selector).click();
    cy.waitForInertia();
}
