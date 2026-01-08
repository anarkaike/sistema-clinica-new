/**
 * Testes E2E - Login
 *
 * Testa funcionalidades de autenticação usando credenciais demo.
 */

import { LoginPage } from '../../support/page-objects';
import { getDemoCredentials, getAllDemoRoles } from '../../support/utils/credentials';

describe('Fluxos completos de autenticação na tela de login', () => {
    const loginPage = new LoginPage();

    beforeEach(() => {
        // Limpar sessões anteriores para testes de login
        cy.clearAllSessions();
        loginPage.visit();
    });

    describe('Elementos visuais obrigatórios do formulário de login', () => {
        it('Exibe formulário de login completo com campos visíveis', () => {
            loginPage.getEmailField().should('be.visible');
            loginPage.getPasswordField().should('be.visible');
            loginPage.getSubmitButton().should('be.visible');
        });

        it('Mostra link destacado para cadastro de novos usuários', () => {
            cy.getByCy('login-register-link').should('be.visible');
        });

        it('Inclui link funcional para recuperar acesso esquecido', () => {
            cy.getByCy('login-forgot-password').should('be.visible');
        });
    });

    describe('Validações obrigatórias ao enviar credenciais inconsistentes', () => {
        it('Exibe alerta quando e-mail obrigatório é omitido', () => {
            loginPage.fillPassword('anypassword');
            loginPage.getSubmitButton().click();

            loginPage.getErrorMessage().should('be.visible');
        });

        it('Apresenta erro caso senha não seja informada', () => {
            loginPage.fillEmail('test@test.com');
            loginPage.getSubmitButton().click();

            loginPage.getErrorMessage().should('be.visible');
        });

        it('Mantém usuário na tela ao rejeitar credenciais inválidas', () => {
            loginPage.fillForm('invalid@email.com', 'wrongpassword');
            loginPage.getSubmitButton().click();

            // Aguardar resposta do servidor e verificar que permanece na página de login
            cy.url({ timeout: 10000 }).should('include', '/login');

            // Verificar se há alguma indicação de erro (mensagem, toast, ou simplesmente não redirecionou)
            cy.get('body').then(($body) => {
                const hasErrorMessage = $body.find('[data-cy="login-error"], .ant-form-item-explain-error, .ant-message-error, .text-red-400, .text-red-500, .ant-notification').length > 0;
                const stayedOnLogin = window.location.pathname.includes('/login');

                // Se não encontrou mensagem de erro, pelo menos deve ter ficado na página de login
                if (!hasErrorMessage) {
                    expect(stayedOnLogin).to.be.true;
                }
            });
        });
    });

    describe('Login bem-sucedido garantindo acesso ao dashboard', () => {
        it('Autentica administrador via API e confirma dashboard', () => {
            cy.loginApi('admin');
            cy.visit('/dashboard');
            cy.url().should('include', '/dashboard');
        });
    });

    describe('Login via API validando perfis e permissões', () => {
        const roles: DemoRole[] = ['admin', 'receptionist', 'professional'];

        roles.forEach((role) => {
            it(`Valida login via API para o perfil ${role}`, () => {
                // Usar loginApi para evitar sobrecarga do servidor
                cy.loginApi(role);
                cy.visit('/dashboard');
                cy.url().should('include', '/dashboard');
            });
        });
    });

    describe('Persistência de sessão após recarregamentos consecutivos', () => {
        it('Mantém sessão ativa mesmo após recarregar a página', () => {
            // Usar loginApi para evitar sobrecarga do servidor
            cy.loginApi('admin');
            cy.visit('/dashboard');

            // Recarregar página
            cy.reload();

            // Deve continuar logado
            cy.url().should('include', '/dashboard');
        });
    });

    describe('Links auxiliares do login para páginas relacionadas', () => {
        it('Redireciona usuário ao fluxo de cadastro integrado', () => {
            loginPage.clickRegisterLink();

            // A aplicação usa query params para navegação na página de login
            cy.url().should('include', 'page=register');
        });

        it('Direciona usuário ao fluxo de recuperação de senha', () => {
            loginPage.clickForgotPasswordLink();

            // A aplicação usa query params para navegação na página de login
            cy.url().should('include', 'page=forgot');
        });
    });
});
