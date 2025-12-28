import { APIRequestContext } from '@playwright/test';
import { createLogger } from './logger';

const logger = createLogger('[LARAVEL]');

/**
 * Helpers para interagir com o Laravel nos testes E2E
 */

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';
const API_BASE_URL = `${BASE_URL}/api`;

/**
 * Cria um usuário diretamente no banco de dados via rota de teste
 */
export async function createTestUser(
  email: string,
  password: string,
  name: string = 'Usuário Teste',
  request: APIRequestContext
): Promise<number> {
  try {
    const response = await request.post(`${API_BASE_URL}/test/users/create`, {
      data: {
        email,
        password,
        name,
      },
      headers: {
        'Accept': 'application/json',
      },
      timeout: 30000, // Increased timeout
    });

    if (!response.ok()) {
      const errorText = await response.text();
      throw new Error(`Falha ao criar usuário: ${response.status()} ${response.statusText()} - ${errorText}`);
    }

    const data = await response.json();
    return data.user_id;
  } catch (error: any) {
    throw new Error(`Erro ao criar usuário: ${error.message}`);
  }
}

/**
 * Deleta um usuário do banco de dados por ID
 */
export async function deleteTestUser(userId: number, request: APIRequestContext): Promise<void> {
  try {
    const response = await request.delete(`${API_BASE_URL}/test/users/${userId}`, {
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!response.ok() && response.status() !== 404) {
      logger.warn(`Erro ao deletar usuário ${userId}: ${response.status()} ${response.statusText()}`);
    }
  } catch (error: any) {
    logger.warn(`Erro ao deletar usuário ${userId}: ${error.message}`);
  }
}

/**
 * Deleta um usuário do banco de dados por email
 */
export async function deleteTestUserByEmail(email: string, request: APIRequestContext): Promise<void> {
  try {
    const response = await request.post(`${API_BASE_URL}/test/users/delete-by-email`, {
      data: { email },
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok() && response.status() !== 404) {
      logger.warn(`Erro ao deletar usuário por email ${email}: ${response.status()} ${response.statusText()}`);
    }
  } catch (error: any) {
    logger.warn(`Erro ao deletar usuário por email ${email}: ${error.message}`);
  }
}

/**
 * Limpa dados de teste anteriores
 */
export async function cleanupTestData(table: string, condition: string): Promise<void> {
  try {
    const phpCode = `
      use Illuminate\\Support\\Facades\\DB;
      DB::table('${table}')->whereRaw('${condition.replace(/'/g, "\\'")}')->delete();
      echo "cleaned";
    `;

    await execAsync(
      `php artisan tinker --execute="${phpCode.replace(/"/g, '\\"')}"`,
      { cwd: process.cwd() }
    );
  } catch (error: any) {
    logger.warn(`Erro ao limpar dados de teste: ${error.message}`);
  }
}
