import { test as setup } from '@playwright/test';
import { login } from './utils/auth';
import { createTestUser, deleteTestUserByEmail } from './utils/laravel-helpers';
import fs from 'fs';
import path from 'path';

/**
 * Setup de autenticação para testes E2E
 * 
 * Este arquivo é executado antes dos testes principais e cria
 * uma sessão de autenticação persistida que será reutilizada
 * em todos os testes subsequentes.
 */

setup('autenticar usuário de teste', async ({ page, request }) => {
  // Credenciais do usuário de teste
  // IMPORTANTE: Este usuário será criado automaticamente se não existir
  const testEmail = process.env.E2E_TEST_EMAIL || 'test@example.com';
  const testPassword = process.env.E2E_TEST_PASSWORD || 'password123';

  try {
    // Criar usuário de teste se não existir
    try {
      await createTestUser(testEmail, testPassword, 'Usuário Teste E2E', request);
    } catch (error) {
      // Se falhar ao criar, pode ser que o usuário já exista
      console.warn('Usuário de teste pode já existir:', error);
    }

    // Realizar login
    await login(page, testEmail, testPassword);

    // Salvar estado de autenticação para reutilização
    await page.context().storageState({ 
      path: 'tests/playwright/.auth/user.json' 
    });
  } catch (error) {
    // Se o login falhar, não quebrar os testes que não precisam de auth
    // Apenas logar o erro
    console.warn('⚠️  Setup de autenticação falhou. Testes que não precisam de auth ainda funcionarão.');
    console.warn('   Erro:', error instanceof Error ? error.message : error);
    console.warn('   Dica: Crie um usuário de teste ou configure E2E_TEST_EMAIL e E2E_TEST_PASSWORD');
    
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
