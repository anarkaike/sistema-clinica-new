/**
 * Page Object para a página de Usuários (/users)
 */

import { BasePage } from './BasePage';

export class UsersPage extends BasePage {
    protected readonly path = '/users';

    // Seletores principais
    private readonly selectors = {
        // Página e estrutura
        pageTitle: '[data-cy="page-title"], h1',
        pageSubtitle: '[data-cy="page-subtitle"]',
        pageWrapper: '[data-cy="users-list-wrapper"], [data-cy="entity-body-content"]',

        // Botões de ação
        createButton: '[data-cy="entity-index-create"]',
        filtersButton: '[data-cy="filters-button"], button:has(.lucide-filter)',
        syncButton: '.lucide-refresh-ccw',

        // Lista de usuários - usando data-cy adicionados
        usersListWrapper: '[data-cy="users-list-wrapper"]',
        usersList: '[data-cy="list-card-container"]',
        userItems: '[data-cy="list-items"] > div',
        userCard: '[class*="ListCardItem"]',
        emptyState: '[data-cy="empty-state"], .empty-state',

        // Paginação
        paginationWrapper: '[data-cy="pagination-wrapper"]',
        paginationInfo: '[data-cy="pagination-info"]',
        pageSizeSelect: '[data-cy="pagination-size-select"], .ant-select',
        paginationPrev: '.ant-pagination-prev',
        paginationNext: '.ant-pagination-next',
        paginationFirst: 'button[aria-label="Primeira"]',
        paginationLast: 'button[aria-label="Última"]',
        paginationItem: '.ant-pagination-item',

        // Filtros
        filtersPanel: '.filters-panel, [data-cy="filters-panel"]',
        filterCategory: '.filter-category',
        filterOption: '.filter-option',
        clearFilters: '[data-cy="clear-filters"]',

        // Busca - não existe campo de busca visível na página atual
        searchInput: '[data-cy="search-input"], input[placeholder*="Buscar"], input[placeholder*="buscar"]',

        // Modal de formulário
        modal: '.ant-modal, .ant-drawer',
        modalTitle: '.ant-modal-title, .ant-drawer-title',
        modalClose: '[data-cy="modal-cancel"]',
        modalSave: '[data-cy="modal-save"]',

        // Campos do formulário
        formFullName: '[data-cy="user-form-full-name"] input',
        formEmail: '[data-cy="user-form-email"] input',
        formPhone: '#user-form-phone input, [name="phone"] input',
        formStatus: '[data-cy="user-form-status"]',
        formRole: '[data-cy="user-form-role"]',
        formCpf: '[data-cy="user-form-cpf"] input',
        formBirthDate: '[data-cy="user-form-birth-date"] input',
        formPassword: '[data-cy="user-form-password"] input',
        formPasswordConfirmation: '[data-cy="user-form-password-confirmation"] input',
        formAvatar: '[data-cy="user-form-avatar"]',

        // Botões de ação em cada item - usando data-cy adicionados
        editButton: '[data-cy="list-item-edit"]',
        deleteButton: '[data-cy="list-item-delete"]',

        // Confirmação de exclusão
        confirmPopover: '.ant-popconfirm, .ant-popover',
        confirmOk: '.ant-popconfirm-buttons .ant-btn-primary, .ant-popover-buttons .ant-btn-primary',
        confirmCancel: '.ant-popconfirm-buttons .ant-btn-default, .ant-popover-buttons .ant-btn-default',

        // Stats cards
        statsCard: '.col-span-12.md\\:col-span-3',

        // Mensagens
        successMessage: '.ant-message-success',
        errorMessage: '.ant-message-error',
    };

    /**
     * Visita a página de usuários
     */
    visit(): Cypress.Chainable<Cypress.AUTWindow> {
        // Força navegação para /users e aguarda a URL mudar
        return cy.visit(this.path, { timeout: 30000, failOnStatusCode: false }).then(() => {
            // Aguarda a URL estar correta
            cy.url({ timeout: 15000 }).should('include', this.path);
            // Aguarda o body carregar
            cy.get('body', { timeout: 10000 }).should('be.visible');
            // Pequena pausa para Vue renderizar
            cy.wait(1000);
        });
    }

    /**
     * Garante que estamos na página /users (sem redirecionamento)
     */
    assertOnUsersPage(): void {
        cy.url({ timeout: 15000 }).should('include', this.path);
        // Aguarda qualquer elemento da página de usuários carregar
        cy.get('body').then(($body) => {
            // Verifica se há algum indicador de que estamos na página correta
            const hasUsersContent =
                $body.find('[data-cy="users-list-wrapper"]').length > 0 ||
                $body.find('[data-cy="entity-body-content"]').length > 0 ||
                $body.find('[data-cy="list-card-container"]').length > 0 ||
                $body.find('.card-lg').length > 0 ||
                $body.text().includes('Usuários');

            if (!hasUsersContent) {
                // Se não encontrou, aguarda mais um pouco
                cy.wait(2000);
            }
        });
    }

    /**
     * Aguarda a lista de usuários carregar
     */
    waitForUsersLoad(): void {
        // Primeiro garante que estamos na página correta.
        // Caso ainda esteja em outra rota (ex: dashboard), força a navegação novamente.
        cy.url({ timeout: 15000 }).then((currentUrl) => {
            if (!currentUrl.includes(this.path)) {
                cy.visit(this.path, { timeout: 30000, failOnStatusCode: false });
                cy.url({ timeout: 15000 }).should('include', this.path);
            }
        });

        // Aguarda elementos principais com fallbacks
        cy.get('[data-cy="users-list-wrapper"], [data-cy="entity-body-content"], .card-lg', { timeout: 25000 }).should('exist');
        cy.get('[data-cy="list-card-container"], [data-cy="list-items"]', { timeout: 25000 }).should('exist');
        cy.get('[data-cy="pagination-wrapper"], .ant-pagination', { timeout: 25000 }).should('exist');
        cy.wait(500);
    }

    /**
     * Obtém todos os itens de usuário na lista
     */
    getUserItems(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.get(this.selectors.userItems);
    }

    /**
     * Obtém quantidade de usuários visíveis na lista
     */
    getUserCount(): Cypress.Chainable<number> {
        return this.getUserItems().its('length');
    }

    /**
     * Verifica se a lista está vazia
     */
    assertEmptyState(): void {
        cy.contains('Nenhum usuário encontrado').should('be.visible');
    }

    /**
     * Verifica se a lista tem usuários
     */
    assertHasUsers(): void {
        this.getUserItems().should('have.length.greaterThan', 0);
    }

    // ==================== PAGINAÇÃO ====================

    /**
     * Obtém o texto de informação da paginação (ex: "Página 1 de 3")
     */
    getPaginationInfo(): Cypress.Chainable<JQuery<HTMLElement>> {
        return cy.contains(/Página \d+ de \d+/);
    }

    /**
     * Obtém página atual
     */
    getCurrentPage(): Cypress.Chainable<number> {
        return cy.get('.ant-pagination-item-active').invoke('text').then(text => parseInt(text, 10));
    }

    /**
     * Vai para página específica
     */
    goToPage(page: number): void {
        cy.get(`.ant-pagination-item-${page}`).click();
        cy.wait(500);
    }

    /**
     * Vai para próxima página
     */
    goToNextPage(): void {
        cy.get(this.selectors.paginationNext).click();
        cy.wait(500);
    }

    /**
     * Vai para página anterior
     */
    goToPrevPage(): void {
        cy.get(this.selectors.paginationPrev).click();
        cy.wait(500);
    }

    /**
     * Vai para primeira página
     */
    goToFirstPage(): void {
        cy.get(this.selectors.paginationFirst).click();
        cy.wait(500);
    }

    /**
     * Vai para última página
     */
    goToLastPage(): void {
        cy.get(this.selectors.paginationLast).click();
        cy.wait(500);
    }

    /**
     * Altera quantidade de itens por página
     */
    setPageSize(size: number): void {
        cy.get('.ant-select').first().click();
        cy.get(`.ant-select-item-option[title="${size}"]`).click();
        cy.wait(500);
    }

    /**
     * Verifica página atual
     */
    assertCurrentPage(page: number): void {
        cy.get('.ant-pagination-item-active').should('contain', page.toString());
    }

    /**
     * Verifica total de páginas
     */
    assertTotalPages(pages: number): void {
        cy.contains(`de ${pages}`).should('be.visible');
    }

    // ==================== BUSCA ====================

    /**
     * Realiza busca
     */
    search(term: string): void {
        cy.get('input[placeholder*="Buscar"], input[placeholder*="buscar"]').clear().type(term);
        cy.wait(1000); // Aguarda debounce
    }

    /**
     * Limpa busca
     */
    clearSearch(): void {
        cy.get('input[placeholder*="Buscar"], input[placeholder*="buscar"]').clear();
        cy.wait(1000);
    }

    // ==================== FILTROS ====================

    /**
     * Abre painel de filtros
     */
    openFilters(): void {
        cy.get(this.selectors.filtersButton).click();
        cy.get(this.selectors.filtersPanel, { timeout: 5000 }).should('be.visible');
    }

    /**
     * Seleciona filtro de status
     */
    filterByStatus(status: 'active' | 'inactive'): void {
        this.openFilters();
        cy.contains(this.selectors.filtersPanel + ' *, Status', 'Status');
        cy.contains('Status').click();
        const label = status === 'active' ? 'Ativo' : 'Inativo';
        cy.contains(label).click();
        cy.get('body').click(0, 0); // Fecha popover
        cy.wait(500);
    }

    /**
     * Seleciona filtro de perfil/role
     */
    filterByRole(role: string): void {
        this.openFilters();
        cy.contains('Perfil').click();
        cy.contains(role).click();
        cy.get('body').click(0, 0);
        cy.wait(500);
    }

    /**
     * Limpa todos os filtros
     */
    clearAllFilters(): void {
        this.openFilters();
        cy.contains('Limpar').click();
        cy.get('body').click(0, 0);
        cy.wait(500);
    }

    // ==================== CRUD ====================

    /**
     * Abre modal de criação
     */
    openCreateModal(): void {
        cy.get(this.selectors.createButton).click();
        cy.get(this.selectors.modal, { timeout: 5000 }).should('be.visible');
    }

    /**
     * Abre modal de edição do primeiro usuário
     */
    openEditModalFirst(): void {
        cy.get(this.selectors.editButton).first().click();
        cy.get(this.selectors.modal, { timeout: 5000 }).should('be.visible');
    }

    /**
     * Abre modal de edição de usuário específico por nome
     */
    openEditModalByName(name: string): void {
        cy.contains('[data-cy="list-card-container"]', name)
            .find(this.selectors.editButton)
            .first()
            .click();
        cy.get(this.selectors.modal, { timeout: 5000 }).should('be.visible');
    }

    /**
     * Preenche formulário de usuário
     */
    fillUserForm(data: {
        fullName?: string;
        email?: string;
        phone?: string;
        status?: 'active' | 'inactive';
        role?: string;
        cpf?: string;
        birthDate?: string;
        password?: string;
        passwordConfirmation?: string;
    }): void {
        if (data.fullName) {
            cy.get(this.selectors.formFullName).clear().type(data.fullName);
        }
        if (data.email) {
            cy.get(this.selectors.formEmail).first().clear().type(data.email);
        }
        if (data.phone) {
            cy.get(this.selectors.formPhone).clear().type(data.phone);
        }
        if (data.status) {
            cy.get(this.selectors.formStatus).click();
            const label = data.status === 'active' ? 'Ativo' : 'Inativo';
            cy.get('.ant-select-dropdown:visible').contains(label).click();
        }
        if (data.role) {
            cy.get(this.selectors.formRole).click();
            cy.get('.ant-select-dropdown:visible').contains(data.role).click();
        }
        if (data.cpf) {
            cy.get(this.selectors.formCpf).clear().type(data.cpf);
        }
        if (data.birthDate) {
            cy.get(this.selectors.formBirthDate).clear().type(data.birthDate);
        }
        if (data.password) {
            cy.get(this.selectors.formPassword).clear().type(data.password);
        }
        if (data.passwordConfirmation) {
            cy.get(this.selectors.formPasswordConfirmation).clear().type(data.passwordConfirmation);
        }
    }

    /**
     * Salva formulário
     */
    saveForm(): void {
        cy.get(this.selectors.modalSave).click();
        cy.wait(1000);
    }

    /**
     * Cancela formulário
     */
    cancelForm(): void {
        cy.get(this.selectors.modalClose).click();
    }

    /**
     * Cria novo usuário
     */
    createUser(data: {
        fullName: string;
        email: string;
        phone?: string;
        role?: string;
        password: string;
        passwordConfirmation: string;
    }): void {
        this.openCreateModal();
        this.fillUserForm(data);
        this.saveForm();
    }

    /**
     * Exclui primeiro usuário da lista
     */
    deleteFirstUser(): void {
        cy.get(this.selectors.deleteButton).first().click();
        cy.get(this.selectors.confirmOk, { timeout: 5000 }).click();
        cy.wait(1000);
    }

    /**
     * Exclui usuário por nome
     */
    deleteUserByName(name: string): void {
        cy.contains('[data-cy="list-card-container"]', name)
            .find(this.selectors.deleteButton)
            .first()
            .click();
        cy.get(this.selectors.confirmOk, { timeout: 5000 }).click();
        cy.wait(1000);
    }

    /**
     * Verifica se usuário existe na lista
     */
    assertUserExists(name: string): void {
        cy.contains(this.selectors.usersList, name).should('be.visible');
    }

    /**
     * Verifica se usuário não existe na lista
     */
    assertUserNotExists(name: string): void {
        cy.contains(this.selectors.usersList, name).should('not.exist');
    }

    /**
     * Verifica mensagem de sucesso
     */
    assertSuccess(): void {
        cy.get(this.selectors.successMessage, { timeout: 10000 }).should('be.visible');
    }

    /**
     * Verifica mensagem de erro
     */
    assertError(): void {
        cy.get(this.selectors.errorMessage, { timeout: 10000 }).should('be.visible');
    }

    /**
     * Verifica se modal está visível
     */
    assertModalVisible(): void {
        cy.get(this.selectors.modal).should('be.visible');
    }

    /**
     * Verifica se modal está fechado
     */
    assertModalClosed(): void {
        cy.get(this.selectors.modal).should('not.exist');
    }

    /**
     * Verifica stats cards
     */
    assertStatsCardsVisible(): void {
        cy.contains(/Usuários Ativos/i, { timeout: 20000 }).should('exist');
        cy.contains(/Usuários Inativos/i, { timeout: 20000 }).should('exist');
    }

    /**
     * Obtém valor de campo do formulário
     */
    getFormFieldValue(field: 'fullName' | 'email' | 'phone' | 'cpf'): Cypress.Chainable<string> {
        const selectorMap = {
            fullName: this.selectors.formFullName,
            email: this.selectors.formEmail,
            phone: this.selectors.formPhone,
            cpf: this.selectors.formCpf,
        };
        return cy.get(selectorMap[field]).first().invoke('val') as Cypress.Chainable<string>;
    }

    /**
     * Sincroniza dados
     */
    syncData(): void {
        cy.get(this.selectors.syncButton).click();
        cy.wait(2000);
    }
}

// Singleton para uso direto
export const usersPage = new UsersPage();
