/**
 * Tipos TypeScript para Cypress
 *
 * Estende os tipos do Cypress com comandos customizados e interfaces do projeto.
 */

import { DemoRole, DemoCredentials } from './utils/credentials';

declare global {
    namespace Cypress {
        interface Chainable {
            /**
             * Login via UI com credenciais demo
             * @param role - Role do usuário demo (default: 'admin')
             * @example cy.login('admin')
             */
            login(role?: DemoRole): Chainable<void>;

            /**
             * Login via API (mais rápido, sem UI)
             * @param role - Role do usuário demo (default: 'admin')
             * @example cy.loginApi('admin')
             */
            loginApi(role?: DemoRole): Chainable<void>;

            /**
             * Logout do usuário atual
             * @example cy.logout()
             */
            logout(): Chainable<void>;

            /**
             * Verifica se está autenticado
             * @example cy.isAuthenticated().should('be.true')
             */
            isAuthenticated(): Chainable<boolean>;

            /**
             * Navega para uma página e aguarda carregamento completo
             * @param path - Caminho da página
             * @example cy.navigateTo('/dashboard')
             */
            navigateTo(path: string): Chainable<void>;

            /**
             * Aguarda navegação do Inertia.js
             * @example cy.waitForInertia()
             */
            waitForInertia(): Chainable<void>;

            /**
             * Aguarda carregamento de página (loading indicators)
             * @example cy.waitForPageLoad()
             */
            waitForPageLoad(): Chainable<void>;

            /**
             * Obtém elemento por data-cy attribute
             * @param selector - Valor do data-cy
             * @example cy.getByCy('login-button')
             */
            getByCy(selector: string): Chainable<JQuery<HTMLElement>>;

            /**
             * Obtém elemento por data-testid attribute
             * @param selector - Valor do data-testid
             * @example cy.getByTestId('submit-form')
             */
            getByTestId(selector: string): Chainable<JQuery<HTMLElement>>;

            /**
             * Preenche formulário com dados
             * @param formData - Objeto com seletores e valores
             * @example cy.fillForm({ '[data-cy="email"]': 'test@test.com' })
             */
            fillForm(formData: Record<string, string>): Chainable<void>;

            /**
             * Intercepta requisições API e aguarda
             * @param method - Método HTTP
             * @param url - URL ou padrão
             * @param alias - Alias para o intercept
             * @example cy.interceptApi('POST', '/api/login', 'login')
             */
            interceptApi(method: string, url: string, alias: string): Chainable<void>;

            /**
             * Faz requisição API autenticada
             * @param options - Opções da requisição
             * @example cy.apiRequest({ method: 'GET', url: '/api/users' })
             */
            apiRequest<T = unknown>(options: Partial<Cypress.RequestOptions>): Chainable<Cypress.Response<T>>;

            /**
             * Preserva sessão entre testes
             * @param name - Nome da sessão
             * @param setup - Função de setup
             * @example cy.preserveSession('admin', () => cy.login('admin'))
             */
            preserveSession(name: string, setup: () => void): Chainable<void>;

            /**
             * Limpa todos os dados de sessão
             * @example cy.clearAllSessions()
             */
            clearAllSessions(): Chainable<void>;
        }
    }
}

export { };
