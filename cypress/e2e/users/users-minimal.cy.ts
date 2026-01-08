/**
 * Teste Mínimo - Diagnóstico da página /users
 *
 * Este arquivo serve para isolar e diagnosticar problemas de carregamento.
 * Execute isoladamente: npx cypress run --spec "cypress/e2e/users/users-minimal.cy.ts"
 */

describe('Diagnóstico mínimo da página /users', () => {
    it('1. Verifica se o servidor responde em /users', () => {
        // Teste básico de conectividade
        cy.request({
            url: '/users',
            failOnStatusCode: false,
        }).then((response) => {
            cy.log(`Status: ${response.status}`);
            expect(response.status).to.be.oneOf([200, 302, 401, 403]);
        });
    });

    it('2. Faz login e navega para /users', () => {
        cy.loginApi('admin', '/users');

        // Apenas verifica a URL
        cy.url().should('include', '/users');
    });

    it('3. Verifica se o body carrega após login', () => {
        cy.loginApi('admin', '/users');

        // Aguarda o body estar visível
        cy.get('body', { timeout: 30000 }).should('be.visible');

        // Log do conteúdo para debug
        cy.get('body').then(($body) => {
            cy.log(`Body length: ${$body.text().length} chars`);
            cy.log(`Has "Usuários": ${$body.text().includes('Usuários')}`);
            cy.log(`Has "Dashboard": ${$body.text().includes('Dashboard')}`);
        });
    });

    it('4. Verifica elementos principais da página', () => {
        cy.loginApi('admin', '/users');

        // Tenta encontrar qualquer um desses elementos
        cy.get('body').then(($body) => {
            const checks = {
                'h1 ou h2': $body.find('h1, h2').length,
                '.card-lg': $body.find('.card-lg').length,
                '[data-cy="users-list-wrapper"]': $body.find('[data-cy="users-list-wrapper"]').length,
                '[data-cy="entity-body-content"]': $body.find('[data-cy="entity-body-content"]').length,
                '[data-cy="list-card-container"]': $body.find('[data-cy="list-card-container"]').length,
                '.ant-pagination': $body.find('.ant-pagination').length,
                'button com lucide-pencil': $body.find('button:has(.lucide-pencil)').length,
            };

            Object.entries(checks).forEach(([selector, count]) => {
                cy.log(`${selector}: ${count} encontrado(s)`);
            });
        });
    });

    it('5. Aguarda lista de usuários carregar', () => {
        cy.loginApi('admin', '/users');

        // Aguarda o wrapper principal com fallbacks
        cy.get('[data-cy="users-list-wrapper"], [data-cy="entity-body-content"], .card-lg', { timeout: 30000 })
            .should('exist')
            .then(() => cy.log('✅ Wrapper principal encontrado'));

        // Aguarda a lista ou itens
        cy.get('[data-cy="list-card-container"], [data-cy="list-items"], .space-y-2\\.5', { timeout: 30000 })
            .should('exist')
            .then(() => cy.log('✅ Lista encontrada'));
    });
});
