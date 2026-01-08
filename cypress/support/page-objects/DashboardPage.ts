/**
 * Page Object para a página de Dashboard
 */

import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
    protected readonly path = '/dashboard';

    // Seletores
    private readonly selectors = {
        welcomeMessage: '[data-cy="welcome-message"]',
        userMenu: '[data-cy="user-menu"]',
        userDropdown: '[data-cy="user-dropdown"]',
        sidebarMenu: '[data-cy="sidebar-menu"]',
        statsCards: '[data-cy="stats-card"]',
        recentActivity: '[data-cy="recent-activity"]',
        quickActions: '[data-cy="quick-actions"]',
        notifications: '[data-cy="notifications"]',
        logoutButton: '[data-cy="user-menu-logout"]',
    };

    /**
     * Obtém mensagem de boas-vindas
     */
    getWelcomeMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.welcomeMessage);
    }

    /**
     * Obtém menu do usuário
     */
    getUserMenu(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.userMenu);
    }

    /**
     * Abre menu do usuário
     */
    openUserMenu(): void {
        this.getUserMenu().click();
        cy.get(this.selectors.userDropdown).should('be.visible');
    }

    /**
     * Obtém menu lateral
     */
    getSidebarMenu(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.sidebarMenu);
    }

    /**
     * Navega para item do menu
     */
    navigateToMenuItem(menuItem: string): void {
        cy.get(`${this.selectors.sidebarMenu} [data-cy="menu-${menuItem}"]`).click();
        this.waitForNavigation();
    }

    /**
     * Obtém cards de estatísticas
     */
    getStatsCards(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.statsCards);
    }

    /**
     * Obtém card de estatística específico
     */
    getStatsCard(name: string): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(`[data-cy="stats-card-${name}"]`);
    }

    /**
     * Obtém atividade recente
     */
    getRecentActivity(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.recentActivity);
    }

    /**
     * Obtém ações rápidas
     */
    getQuickActions(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.quickActions);
    }

    /**
     * Clica em ação rápida
     */
    clickQuickAction(action: string): void {
        cy.get(`${this.selectors.quickActions} [data-cy="action-${action}"]`).click();
    }

    /**
     * Obtém notificações
     */
    getNotifications(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.notifications);
    }

    /**
     * Abre painel de notificações
     */
    openNotifications(): void {
        this.getNotifications().click();
    }

    /**
     * Realiza logout
     */
    logout(): void {
        this.openUserMenu();
        cy.get(this.selectors.logoutButton).click();

        // Aguardar Inertia processar o logout e redirecionar
        cy.waitForInertia();

        // Validar redirecionamento para login
        cy.url({ timeout: 20000 }).should('include', '/login');
    }

    /**
     * Verifica se está no dashboard
     */
    assertOnDashboard(): void {
        cy.url().should('include', '/dashboard');
    }

    /**
     * Verifica se usuário está logado
     */
    assertUserLoggedIn(): void {
        this.getUserMenu().should('be.visible');
    }

    /**
     * Verifica nome do usuário no menu
     */
    assertUserName(name: string): void {
        this.getUserMenu().should('contain', name);
    }
}

// Singleton para uso direto
export const dashboardPage = new DashboardPage();
