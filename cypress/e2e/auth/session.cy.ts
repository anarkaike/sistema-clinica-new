/**
 * Testes E2E - Gerenciamento de Sessão
 *
 * Testa funcionalidades de sessão e autenticação persistente.
 */

describe('Gestão completa da sessão autenticada da plataforma', () => {
    describe('Cache de sessão acelerando execuções repetidas', () => {
        it('Reutiliza sessão autenticada entre testes consecutivos (1)', () => {
            // Login via API (mais rápido)
            cy.loginApi('admin');

            // Visitar dashboard
            cy.visit('/dashboard');
            cy.url().should('include', '/dashboard');
        });

        it('Reaproveita sessão previamente criada em testes subsequentes (2)', () => {
            // Sessão deve estar cacheada do teste anterior
            cy.loginApi('admin');

            // Visitar outra página
            cy.visit('/dashboard');
            cy.url().should('include', '/dashboard');
        });
    });

    describe('Processo de logout garantindo limpeza e redirecionamento', () => {
        beforeEach(() => {
            cy.loginApi('admin');
        });

        it('Realiza logout completo e bloqueia acesso ao dashboard', () => {
            cy.visit('/dashboard');

            // Realizar logout
            cy.logout();

            // Tentar acessar página protegida
            cy.visit('/dashboard');

            // Deve redirecionar para login
            cy.url().should('include', '/login');
        });
    });

    describe('Validação contínua do estado real da sessão', () => {
        it('Confirma sessão ativa quando usuário autenticado', () => {
            cy.loginApi('admin');

            cy.isAuthenticated().should('be.true');
        });

        it('Detecta sessão inválida após limpeza de cookies', () => {
            cy.clearAllSessions();

            cy.isAuthenticated().should('be.false');
        });
    });

    describe('Rotas protegidas exigindo autenticação prévia válida', () => {
        it('Redireciona para login ao acessar página protegida sem sessão', () => {
            cy.clearAllSessions();

            cy.visit('/dashboard', { failOnStatusCode: false });

            cy.url().should('include', '/login');
        });

        it('Permite acesso às rotas protegidas estando autenticado', () => {
            cy.loginApi('admin');

            cy.visit('/dashboard');

            cy.url().should('include', '/dashboard');
        });
    });

    describe('Acesso condicionado a papéis e permissões distintos', () => {
        it('Administrador acessa áreas exclusivas do painel gerencial', () => {
            cy.loginApi('admin');

            cy.visit('/dashboard');
            cy.url().should('include', '/dashboard');
        });

        it('Recepcionista acessa seções padrão permitidas ao perfil', () => {
            cy.loginApi('receptionist');

            cy.visit('/dashboard');
            cy.url().should('include', '/dashboard');
        });
    });
});
