/**
 * Utilitários para interação com API
 */

/**
 * Configuração base para requisições API
 */
export interface ApiRequestConfig {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  body?: unknown;
  headers?: Record<string, string>;
  failOnStatusCode?: boolean;
}

/**
 * Faz requisição API com configuração padrão
 */
export function apiRequest<T = unknown>(config: ApiRequestConfig): Cypress.Chainable<Cypress.Response<T>> {
  const apiUrl = Cypress.env('API_URL') || '/api';
  const fullUrl = config.url.startsWith('/') ? `${apiUrl}${config.url}` : config.url;

  return cy.request<T>({
    method: config.method,
    url: fullUrl,
    body: config.body as Cypress.RequestBody,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...config.headers,
    },
    failOnStatusCode: config.failOnStatusCode ?? true,
  });
}

/**
 * GET request
 */
export function apiGet<T = unknown>(url: string): Cypress.Chainable<Cypress.Response<T>> {
  return apiRequest<T>({ method: 'GET', url });
}

/**
 * POST request
 */
export function apiPost<T = unknown>(url: string, body?: unknown): Cypress.Chainable<Cypress.Response<T>> {
  return apiRequest<T>({ method: 'POST', url, body });
}

/**
 * PUT request
 */
export function apiPut<T = unknown>(url: string, body?: unknown): Cypress.Chainable<Cypress.Response<T>> {
  return apiRequest<T>({ method: 'PUT', url, body });
}

/**
 * PATCH request
 */
export function apiPatch<T = unknown>(url: string, body?: unknown): Cypress.Chainable<Cypress.Response<T>> {
  return apiRequest<T>({ method: 'PATCH', url, body });
}

/**
 * DELETE request
 */
export function apiDelete<T = unknown>(url: string): Cypress.Chainable<Cypress.Response<T>> {
  return apiRequest<T>({ method: 'DELETE', url });
}

/**
 * Intercepta requisição e retorna mock
 */
export function mockApiResponse(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  url: string,
  response: unknown,
  alias?: string
): void {
  cy.intercept(method, url, {
    statusCode: 200,
    body: response,
  }).as(alias || 'mockedRequest');
}

/**
 * Intercepta requisição e retorna erro
 */
export function mockApiError(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  url: string,
  statusCode: number,
  message: string,
  alias?: string
): void {
  cy.intercept(method, url, {
    statusCode,
    body: { message, error: true },
  }).as(alias || 'mockedError');
}

/**
 * Aguarda requisição completar
 */
export function waitForApi(alias: string, timeout = 10000): Cypress.Chainable {
  return cy.wait(`@${alias}`, { timeout });
}

/**
 * Intercepta e aguarda requisição
 */
export function interceptAndWait(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  url: string,
  alias: string
): Cypress.Chainable {
  cy.intercept(method, url).as(alias);
  return cy.wait(`@${alias}`);
}

/**
 * Verifica resposta da API
 */
export function assertApiResponse(
  alias: string,
  expectedStatus: number,
  bodyAssertion?: (body: unknown) => void
): void {
  cy.wait(`@${alias}`).then((interception) => {
    expect(interception.response?.statusCode).to.equal(expectedStatus);

    if (bodyAssertion && interception.response?.body) {
      bodyAssertion(interception.response.body);
    }
  });
}

/**
 * Stub de requisição para testes offline
 */
export function stubOfflineMode(): void {
  cy.intercept('**/api/**', { forceNetworkError: true }).as('offlineRequest');
}

/**
 * Restaura modo online
 */
export function restoreOnlineMode(): void {
  cy.intercept('**/api/**', (req) => req.continue());
}
