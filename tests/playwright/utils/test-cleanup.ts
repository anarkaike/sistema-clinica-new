import { APIRequestContext } from '@playwright/test';
import { createLogger } from './logger';

const logger = createLogger('[CLEANUP]');

/**
 * Helper para gerenciar limpeza de recursos de teste
 *
 * Registra recursos criados durante os testes e limpa automaticamente
 * no final, garantindo que não haja dados residuais.
 */

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';
const API_BASE_URL = `${BASE_URL}/api`;

export interface TestResource {
  type: string;
  id: number | string;
  deleteEndpoint?: string;
}

/**
 * Classe para gerenciar limpeza de recursos de teste
 *
 * @example
 * ```typescript
 * const cleanup = new TestCleanup();
 *
 * test('meu teste', async ({ page, request }) => {
 *   const userId = await createTestUser(...);
 *   cleanup.register('users', userId);
 *
 *   const businessId = await createTestBusiness(...);
 *   cleanup.register('businesses', businessId);
 * });
 *
 * test.afterEach(async ({ request }) => {
 *   await cleanup.cleanup(request);
 * });
 * ```
 */
export class TestCleanup {
  private resources: TestResource[] = [];
  private authToken?: string;

  /**
   * Registra um recurso para limpeza
   *
   * @param type - Tipo do recurso (ex: 'users', 'businesses', 'services')
   * @param id - ID do recurso
   * @param deleteEndpoint - Endpoint customizado para deletar (opcional)
   *
   * @example
   * ```typescript
   * cleanup.register('users', userId);
   * cleanup.register('custom', resourceId, '/api/v1/custom/delete');
   * ```
   */
  register(
    type: string,
    id: number | string,
    deleteEndpoint?: string
  ): void {
    this.resources.push({ type, id, deleteEndpoint });
  }

  /**
   * Define o token de autenticação a ser usado durante o cleanup
   */
  setAuthToken(token: string | undefined | null): void {
    this.authToken = token ?? undefined;
  }

  /**
   * Remove um recurso da lista de limpeza
   *
   * Útil quando você deleta manualmente um recurso e não quer
   * que ele seja deletado novamente.
   *
   * @param type - Tipo do recurso
   * @param id - ID do recurso
   */
  unregister(type: string, id: number | string): void {
    this.resources = this.resources.filter(
      (r) => !(r.type === type && r.id === id)
    );
  }

  /**
   * Limpa todos os recursos registrados
   *
   * Deleta os recursos na ordem inversa de registro (LIFO),
   * garantindo que dependências sejam deletadas primeiro.
   *
   * @param request - Contexto de API do Playwright
   * @param options - Opções de limpeza
   */
  async cleanup(
    request: APIRequestContext,
    options: {
      continueOnError?: boolean;
      logErrors?: boolean;
    } = {}
  ): Promise<void> {
    const { continueOnError = true, logErrors = true } = options;

    // Limpar na ordem inversa (LIFO)
    const resourcesToClean = [...this.resources].reverse();

    for (const resource of resourcesToClean) {
      try {
        const endpoint =
          resource.deleteEndpoint ||
          `${API_BASE_URL}/test/${resource.type}/${resource.id}`;

        const headers: Record<string, string> = {
          Accept: 'application/json',
        };
        if (this.authToken) {
          headers.Authorization = `Bearer ${this.authToken}`;
        }

        const response = await request.delete(endpoint, {
          headers,
        });

        if (!response.ok() && response.status() !== 404) {
          const errorText = await response.text().catch(() => '');
          if (logErrors) {
            logger.warn(
              `Erro ao limpar ${resource.type} ${resource.id}: ${response.status()} ${response.statusText()} - ${errorText}`
            );
          }
          if (!continueOnError) {
            throw new Error(
              `Falha ao limpar ${resource.type} ${resource.id}: ${response.status()}`
            );
          }
        }
      } catch (error: any) {
        if (logErrors) {
          logger.warn(
            `Erro ao limpar ${resource.type} ${resource.id}: ${error.message}`
          );
        }
        if (!continueOnError) {
          throw error;
        }
      }
    }

    // Limpar lista após limpeza
    this.resources = [];
  }

  /**
   * Limpa um tipo específico de recurso
   *
   * @param request - Contexto de API do Playwright
   * @param type - Tipo do recurso a limpar
   */
  async cleanupType(
    request: APIRequestContext,
    type: string
  ): Promise<void> {
    const resourcesToClean = this.resources
      .filter((r) => r.type === type)
      .reverse();

    for (const resource of resourcesToClean) {
      try {
        const endpoint = `${API_BASE_URL}/test/${resource.type}/${resource.id}`;
        const headers: Record<string, string> = { Accept: 'application/json' };
        if (this.authToken) {
          headers.Authorization = `Bearer ${this.authToken}`;
        }
        await request.delete(endpoint, {
          headers,
        });
        this.unregister(resource.type, resource.id);
      } catch (error: any) {
        logger.warn(
          `Erro ao limpar ${resource.type} ${resource.id}: ${error.message}`
        );
      }
    }
  }

  /**
   * Retorna lista de recursos registrados (para debug)
   */
  getRegisteredResources(): TestResource[] {
    return [...this.resources];
  }

  /**
   * Limpa a lista sem deletar recursos (útil para testes que não precisam limpeza)
   */
  clear(): void {
    this.resources = [];
  }
}

/**
 * Helper global para limpeza rápida
 *
 * @example
 * ```typescript
 * const cleanup = createTestCleanup();
 * cleanup.register('users', userId);
 * // ...
 * await cleanup.cleanup(request);
 * ```
 */
export function createTestCleanup(): TestCleanup {
  return new TestCleanup();
}

