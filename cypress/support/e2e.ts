/**
 * Cypress E2E Support File
 *
 * Este arquivo é carregado automaticamente antes de cada spec file.
 * Importa comandos customizados e configura comportamentos globais.
 */

// Importar comandos customizados
import './commands';

// Importar tipos
import './types';

// Configurar tratamento de exceções não capturadas
Cypress.on('uncaught:exception', (err) => {
    // Ignorar erros comuns que não afetam os testes
    const ignoredErrors = [
        'ResizeObserver loop',
        'Non-Error promise rejection',
        'Script error',
        'Loading chunk',
        'ChunkLoadError',
    ];

    const shouldIgnore = ignoredErrors.some(msg =>
        err.message?.includes(msg) || err.name?.includes(msg)
    );

    if (shouldIgnore) {
        return false; // Não falhar o teste
    }

    // Log do erro para debug
    console.error('Uncaught exception:', err);
    return true; // Falhar o teste para outros erros
});

// NOTA: Hooks globais removidos para evitar conflitos com cy.session() nos comandos de login
// A preservação de sessão é gerenciada pelo cy.session() em cada comando de login (loginApi, login)

// Adicionar logs customizados no modo verbose
if (Cypress.env('TEST_MODE') === 'verbose') {
    Cypress.on('command:start', (command) => {
        if (command.get('name') !== 'log') {
            cy.task('log', `⏳ ${command.get('name')}: ${JSON.stringify(command.get('args'))}`);
        }
    });
}

// Desabilitar logs de fetch/XHR no console (reduz ruído)
const app = window.top;
if (app && !app.document.head.querySelector('[data-hide-command-log-request]')) {
    const style = app.document.createElement('style');
    style.setAttribute('data-hide-command-log-request', '');
    style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
    app.document.head.appendChild(style);
}
