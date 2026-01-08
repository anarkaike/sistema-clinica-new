/**
 * Smoke Tests
 *
 * Testes rápidos para verificar se a aplicação está funcionando.
 * Execute primeiro para validar o ambiente.
 */

describe('Testes rápidos validando estabilidade geral do sistema', () => {
    describe('Verificações essenciais da saúde da aplicação', () => {
        it('Deve carregar completamente a página inicial pública', () => {
            cy.visit('/');
            cy.get('body').should('be.visible');
        });

        it('Deve abrir página de login com campos principais', () => {
            cy.visit('/login');
            cy.getByCy('login-email').should('exist');
            cy.getByCy('login-password').should('exist');
            cy.getByCy('login-submit').should('exist');
        });

        it('Confirma endpoint CSRF respondendo com sucesso esperado', () => {
            cy.request({
                url: '/sanctum/csrf-cookie',
                failOnStatusCode: false,
            }).then((response) => {
                expect(response.status).to.be.oneOf([200, 204]);
            });
        });
    });

    describe('Fluxo de autenticação garantindo acesso autorizado', () => {
        it('Realiza login via API e acessa dashboard', () => {
            cy.loginApi('admin');
            cy.visit('/dashboard');
            cy.url().should('include', '/dashboard');
        });
    });
});
