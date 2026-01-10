import { test as setup } from '@playwright/test';
import { authenticateViaAPI } from './utils/api-auth';
import { getDefaultDemoCredentials } from './utils/demo-credentials';
import { createLogger } from './utils/logger';
import { assertBackendAvailable } from './utils/server-health';
import fs from 'fs';
import path from 'path';

const logger = createLogger('[AUTH-SETUP]');

/**
 * Setup de autenticação para testes E2E (via API direta)
 *
 * Este arquivo é executado antes dos testes principais e cria
 * uma sessão de autenticação persistida que será reutilizada
 * em todos os testes subsequentes.
 *
 * OTIMIZAÇÃO: Usa autenticação via API direta (POST /v1/auth/token)
 * ao invés do fluxo de login do frontend, evitando lentidão do Vue/Inertia.
 *
 * Por padrão, usa as credenciais demo das seeders baseadas em role.
 * O usuário demo já deve existir (criado por UsersDemoSeeder).
 */

setup('autenticar usuário de teste', async ({ page, request }) => {
  setup.setTimeout(30000); // 30s é suficiente para autenticação via API
  await assertBackendAvailable(logger);

  // Usar credenciais demo por padrão (criadas pelas seeders)
  // Se E2E_TEST_EMAIL e E2E_TEST_PASSWORD estiverem definidos, usar essas
  let testEmail: string;
  let testPassword: string;

  if (process.env.E2E_TEST_EMAIL && process.env.E2E_TEST_PASSWORD) {
    // Usar credenciais customizadas se definidas
    testEmail = process.env.E2E_TEST_EMAIL;
    testPassword = process.env.E2E_TEST_PASSWORD;
  } else {
    // Usar credenciais demo padrão (role admin)
    const demoCreds = getDefaultDemoCredentials();
    testEmail = demoCreds.email;
    testPassword = demoCreds.password;
    logger.info(`Usando credenciais demo: ${testEmail} (role: ${demoCreds.role})`);
  }

  try {
    // Autenticação via API direta (bypass do frontend)
    const authData = await authenticateViaAPI(page, request, testEmail, testPassword);

    logger.info(`Autenticação via API bem-sucedida! User ID: ${authData.userId}, Business ID: ${authData.businessId}`);

    // Salvar estado da sessão para reutilização
    await page.context().storageState({
      path: 'tests/playwright/.auth/user.json'
    });

    logger.info('Estado da sessão salvo com sucesso');
  } catch (error) {
    // Se o login falhar, não quebrar os testes que não precisam de auth
    logger.warn('Setup de autenticação falhou. Testes que não precisam de auth ainda funcionarão.');
    logger.warn('Erro:', error instanceof Error ? error.message : error);
    logger.warn('Dica: Execute as seeders (php artisan db:seed) para criar usuários demo');
    logger.warn('Ou configure E2E_TEST_EMAIL e E2E_TEST_PASSWORD para credenciais customizadas');

    // Criar arquivo vazio para não quebrar dependências
    const authDir = path.join(process.cwd(), 'tests/playwright/.auth');
    if (!fs.existsSync(authDir)) {
      fs.mkdirSync(authDir, { recursive: true });
    }
    fs.writeFileSync(
      path.join(authDir, 'user.json'),
      JSON.stringify({ cookies: [], origins: [] }, null, 2)
    );
  }
});
