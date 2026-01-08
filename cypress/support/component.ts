/**
 * Cypress Component Testing Support File
 *
 * Configuração para testes de componentes Vue.
 */

import './commands';

// Importar estilos globais
import '../../resources/css/app.css';

// Configurar Vue
import { mount } from 'cypress/vue';

// Adicionar comando mount
Cypress.Commands.add('mount', mount);

// Declaração de tipos
declare global {
    namespace Cypress {
        interface Chainable {
            mount: typeof mount;
        }
    }
}
