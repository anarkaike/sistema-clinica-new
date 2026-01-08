/**
 * Testes E2E - Dashboard
 *
 * Testa funcionalidades do dashboard principal.
 */

import { DashboardPage } from '../../support/page-objects';

describe('Experiência completa dos usuários dentro do dashboard', () => {
    const dashboardPage = new DashboardPage();

    beforeEach(() => {
        // Login via API (mais rápido)
        cy.loginApi('admin');
        dashboardPage.visit();
    });

    describe('Carregamento inicial e elementos estruturais da página', () => {
        it('Confirma acesso ao dashboard após autenticação inicial', () => {
            dashboardPage.assertOnDashboard();
        });

        it('Exibe menu do usuário quando viewport está em desktop', () => {
            // Garantir viewport desktop para ver o menu do usuário
            cy.viewport(1280, 720);
            dashboardPage.visit();
            dashboardPage.getUserMenu().should('exist');
        });

        it('Renderiza o menu lateral principal em resolução ampla', () => {
            // Garantir viewport desktop para ver o sidebar
            cy.viewport(1280, 720);
            dashboardPage.visit();
            dashboardPage.getSidebarMenu().should('exist');
        });
    });

    describe('Interações diretas com o menu rápido do usuário', () => {
        it('Abre dropdown do usuário ao clicar no botão dedicado', () => {
            // Garantir viewport desktop
            cy.viewport(1280, 720);
            dashboardPage.visit();

            // Clicar no botão do menu (não no container)
            cy.get('[data-cy="user-menu-button"]').click();

            // Menu dropdown deve estar visível
            cy.get('[data-cy="user-dropdown"]').should('be.visible');
        });
    });

    describe('Navegação pelos atalhos laterais do dashboard', () => {
        it('Garante presença do menu lateral para navegação interna', () => {
            // Garantir viewport desktop
            cy.viewport(1280, 720);
            dashboardPage.visit();

            // Verificar que menu lateral está presente
            dashboardPage.getSidebarMenu().should('exist');
        });
    });

    describe('Saída segura do sistema a partir do dashboard', () => {
        it('Executa logout e impede retorno imediato ao dashboard', () => {
            // Usar comando de logout via API (mais confiável)
            cy.logout();

            // Tentar acessar dashboard novamente
            cy.visit('/dashboard', { failOnStatusCode: false });

            // Deve redirecionar para login
            cy.url().should('include', '/login');
        });
    });

    describe('Comportamento responsivo garantindo visualização consistente', () => {
        it('Mantém layout funcional quando acessado via dispositivo mobile', () => {
            cy.viewport('iphone-x');

            dashboardPage.visit();
            dashboardPage.assertOnDashboard();
        });

        it('Adapta layout corretamente quando exibido em tablets', () => {
            cy.viewport('ipad-2');

            dashboardPage.visit();
            dashboardPage.assertOnDashboard();
        });
    });
});
