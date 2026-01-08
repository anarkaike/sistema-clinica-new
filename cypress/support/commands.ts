/**
 * Comandos Customizados do Cypress
 *
 * Comandos reutilizáveis para testes E2E.
 * Organizados por categoria para fácil manutenção.
 */

import { getDemoCredentials, DemoRole } from './utils/credentials';

/**
 * Determina se devemos desacelerar interações (apenas quando navegador está visível)
 */
const shouldSlowInteractions = (): boolean => {
  const browser = Cypress.browser as Cypress.Browser | undefined;
  if (browser && typeof browser.isHeadless === 'boolean') {
    return !browser.isHeadless;
  }

  // Fallback para execuções interativas (cypress open)
  return Cypress.config('isInteractive');
};

/**
 * Pequena promessa que aguarda X ms
 */
const delay = (ms: number) =>
  new Cypress.Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Aplica uma pausa após a conclusão de um comando para visualização humana
 */
const pauseAfterAction = <T>(chain: Cypress.Chainable<T>, ms = 2000) =>
  chain.then((value) =>
    delay(ms).then(() => value)
  );

/**
 * Sobrescreve o comando type para aplicar delay apenas quando o navegador está aberto
 */
Cypress.Commands.overwrite('type', (originalFn, subject, text, options = {}) => {
  const bypass = (options as any)?.fast === true;
  const shouldSlow = shouldSlowInteractions() && !bypass;
  const finalOptions =
    shouldSlow && (options as Cypress.TypeOptions)?.delay == null
      ? { ...options, delay: 120 }
      : options;

  return originalFn(subject, text, finalOptions);
});

/**
 * Sobrescreve o comando select para inserir uma breve pausa quando headed
 */
Cypress.Commands.overwrite('select', (originalFn, subject, valueOrTextOrOptions, options = {}) => {
  const bypass = (options as any)?.fast === true;
  if (!shouldSlowInteractions() || bypass) {
    return originalFn(subject, valueOrTextOrOptions, options);
  }

  const waitMs = 200;
  return cy.wrap(subject, { log: false }).then(($el) =>
    delay(waitMs).then(() => originalFn($el, valueOrTextOrOptions, options))
  );
});

/**
 * Sobrescreve o comando click para inserir uma pausa após a interação quando headed
 */
Cypress.Commands.overwrite('click', (originalFn, subject, options = {}) => {
  const bypass = (options as any)?.fast === true;
  const result = originalFn(subject, options);
  if (!shouldSlowInteractions() || bypass) {
    return result;
  }

  return pauseAfterAction(result as Cypress.Chainable);
});

/**
 * Sobrescreve o comando visit para dar tempo de visualizar a navegação quando headed
 */
Cypress.Commands.overwrite('visit', (originalFn, url, options?) => {
  const bypass = typeof options === 'object' && options?.fast === true;

  const result = originalFn(url as any, options);
  if (!shouldSlowInteractions() || bypass) {
    return result;
  }

  return pauseAfterAction(result as Cypress.Chainable, 2000);
});

/**
 * Sobrescreve go/back/forward (cy.go) para pausar após a navegação quando headed
 */
Cypress.Commands.overwrite('go', (originalFn, directionOrOptions?: Cypress.HistoryDirection | number, options?) => {
  const bypass = typeof options === 'object' && options?.fast === true;
  const result = originalFn(directionOrOptions as any, options);

  if (!shouldSlowInteractions() || bypass) {
    return result;
  }

  return pauseAfterAction(result as Cypress.Chainable, 2000);
});

/**
 * Sobrescreve reload para pausar após recarregar
 */
Cypress.Commands.overwrite('reload', (originalFn, options = {}) => {
  const bypass = (options as any)?.fast === true;
  const result = originalFn(options);

  if (!shouldSlowInteractions() || bypass) {
    return result;
  }

  return pauseAfterAction(result as Cypress.Chainable, 2000);
});

// ============================================================================
// AUTENTICAÇÃO
// ============================================================================

/**
 * Login via UI com credenciais demo
 */
Cypress.Commands.add('login', (role: DemoRole = 'admin') => {
  const credentials = getDemoCredentials(role);

  cy.session(
    `login-${role}`,
    () => {
      cy.visit('/login');

      // Aguardar formulário carregar
      cy.get('#email, [data-cy="login-email"] input', { timeout: 10000 }).should('be.visible');

      // Preencher email (usando ID como fallback)
      cy.get('#email, [data-cy="login-email"] input').first().clear().type(credentials.email);

      // Preencher senha
      cy.get('#password, [data-cy="login-password"] input').first().clear().type(credentials.password);

      // Submeter
      cy.get('[data-cy="login-submit"]').click();

      // Aguardar navegação
      cy.waitForInertia();

      // Verificar que login foi bem sucedido
      cy.url({ timeout: 15000 }).should('not.include', '/login');
    },
    {
      validate: () => {
        // Validar que a sessão ainda é válida
        cy.getCookie('laravel-session').should('exist');
      },
      cacheAcrossSpecs: true,
    }
  );
});

/**
 * Login via API (mais rápido, sem UI)
 *
 * NOTA: Laravel usa CSRF protection. Este comando:
 * 1. Visita a página de login para obter cookies CSRF
 * 2. Extrai o token XSRF do cookie
 * 3. Faz POST com o token no header X-XSRF-TOKEN
 */
Cypress.Commands.add('loginApi', (role: DemoRole = 'admin') => {
  const credentials = getDemoCredentials(role);

  cy.session(
    `api-login-${role}`,
    () => {
      const fetchCsrf = () =>
        cy.request({
          method: 'GET',
          url: '/sanctum/csrf-cookie',
          timeout: 40000,
          retryOnNetworkFailure: true,
          retryOnStatusCodeFailure: true,
        });

      fetchCsrf();

      // Aguardar cookie e extrair token
      cy.getCookie('XSRF-TOKEN', { timeout: 20000 }).then((cookie) => {
        const xsrfToken = cookie ? decodeURIComponent(cookie.value) : '';

        // Fazer login via API com CSRF token
        // NOTA: Laravel espera 'username' (não 'email') no body
        cy.request({
          method: 'POST',
          url: '/login',
          body: {
            username: credentials.email,
            password: credentials.password,
          },
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-XSRF-TOKEN': xsrfToken,
          },
          timeout: 40000,
          retryOnNetworkFailure: true,
          retryOnStatusCodeFailure: true,
          followRedirect: true,
        }).then((response) => {
          expect(response.status).to.be.oneOf([200, 302]);

          // Após login bem-sucedido, visitar uma página para estabelecer a sessão no navegador
          cy.visit('/dashboard', { timeout: 45000 });
          cy.url({ timeout: 45000 }).should('include', '/dashboard');
        });
      });
    },
    {
      validate: () => {
        // Validar que tanto XSRF quanto laravel-session existem; se não existir, força visita
        cy.getCookie('XSRF-TOKEN', { timeout: 20000 }).should('exist');
        cy.getCookie('laravel-session', { timeout: 20000 }).should('exist');
        cy.url().then((url) => {
          if (url.includes('/login')) {
            cy.visit('/dashboard', { timeout: 45000 });
            cy.url({ timeout: 45000 }).should('include', '/dashboard');
            cy.getCookie('laravel-session', { timeout: 20000 }).should('exist');
          }
        });
      },
      cacheAcrossSpecs: true,
    }
  );
});

/**
 * Logout do usuário atual
 */
Cypress.Commands.add('logout', () => {
  // Obter XSRF token do cookie antes de fazer logout
  cy.getCookie('XSRF-TOKEN').then((cookie) => {
    const xsrfToken = cookie ? decodeURIComponent(cookie.value) : '';

    cy.request({
      method: 'POST',
      url: '/logout',
      headers: {
        'X-XSRF-TOKEN': xsrfToken,
        'Accept': 'application/json',
      },
      failOnStatusCode: false,
    }).then(() => {
      cy.clearCookies();
      cy.clearLocalStorage();
    });
  });
});

/**
 * Verifica se está autenticado
 */
Cypress.Commands.add('isAuthenticated', () => {
  return cy.getCookie('laravel-session').then((cookie) => {
    return cookie !== null;
  });
});

// ============================================================================
// NAVEGAÇÃO
// ============================================================================

/**
 * Navega para uma página e aguarda carregamento
 */
Cypress.Commands.add('navigateTo', (path: string) => {
  cy.visit(path);
  cy.waitForPageLoad();
});

/**
 * Aguarda navegação do Inertia.js
 */
Cypress.Commands.add('waitForInertia', () => {
  // Aguardar que não haja requisições pendentes do Inertia
  cy.window().then((win) => {
    return new Cypress.Promise((resolve) => {
      const checkInertia = () => {
        // @ts-ignore - Inertia pode não estar tipado
        if (win.Inertia && !win.Inertia.isLoading) {
          resolve();
        } else {
          setTimeout(checkInertia, 100);
        }
      };

      // Timeout de segurança
      setTimeout(resolve, 5000);
      checkInertia();
    });
  });

  // Aguardar estabilização do DOM
  cy.wait(300);
});

/**
 * Aguarda carregamento de página
 */
Cypress.Commands.add('waitForPageLoad', () => {
  // Aguardar que loading indicators desapareçam
  cy.get('body').should('not.have.class', 'loading');

  // Aguardar que spinners desapareçam
  cy.get('[data-loading="true"]', { timeout: 10000 }).should('not.exist');

  // Aguardar estabilização
  cy.wait(200);
});

// ============================================================================
// SELETORES
// ============================================================================

/**
 * Obtém elemento por data-cy
 */
Cypress.Commands.add('getByCy', (selector: string) => {
  return cy.get(`[data-cy="${selector}"]`);
});

/**
 * Obtém elemento por data-testid
 */
Cypress.Commands.add('getByTestId', (selector: string) => {
  return cy.get(`[data-testid="${selector}"]`);
});

// ============================================================================
// FORMULÁRIOS
// ============================================================================

/**
 * Preenche formulário com dados
 */
Cypress.Commands.add('fillForm', (formData: Record<string, string>) => {
  Object.entries(formData).forEach(([selector, value]) => {
    cy.get(selector).clear().type(value);
  });
});

// ============================================================================
// API
// ============================================================================

/**
 * Intercepta requisições API
 */
Cypress.Commands.add('interceptApi', (method: string, url: string, alias: string) => {
  cy.intercept(method, url).as(alias);
});

/**
 * Faz requisição API autenticada
 */
Cypress.Commands.add('apiRequest', (options: Partial<Cypress.RequestOptions>) => {
  return cy.request({
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    },
  });
});

// ============================================================================
// SESSÕES
// ============================================================================

/**
 * Preserva sessão entre testes
 */
Cypress.Commands.add('preserveSession', (name: string, setup: () => void) => {
  cy.session(name, setup, {
    cacheAcrossSpecs: true,
  });
});

/**
 * Limpa todas as sessões
 */
Cypress.Commands.add('clearAllSessions', () => {
  Cypress.session.clearAllSavedSessions();
  cy.clearCookies();
  cy.clearLocalStorage();
});
