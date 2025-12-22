import { defineConfig, devices } from '@playwright/test';

/**
 * Configuração do Playwright para testes E2E
 *
 * Esta configuração permite:
 * - Reutilização de sessão de autenticação
 * - Manipulação de dados reais do banco de dados
 * - Testes em múltiplos navegadores
 */
export default defineConfig({
  testDir: './tests/playwright',

  // Timeout para cada teste
  timeout: 30 * 1000,

  // Timeout para expect (assertions)
  expect: {
    timeout: 5000,
  },

  // Executar testes em paralelo
  fullyParallel: true,

  // Falhar o build no CI se você deixar test.only no código
  forbidOnly: !!process.env.CI,

  // Retry em CI
  retries: process.env.CI ? 2 : 0,

  // Workers em CI, 1 localmente
  workers: process.env.CI ? 1 : 1,

  // Reporter
  reporter: [
    ['html'],
    ['list'],
  ],

  // Configurações compartilhadas para todos os projetos
  use: {
    // URL base da aplicação
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000',

    // Rastrear trace em caso de falha
    trace: 'on-first-retry',

    // Screenshot apenas em falhas
    screenshot: 'only-on-failure',

    // Vídeo apenas em falhas
    video: 'retain-on-failure',

    // Usar Chrome instalado (não a versão do Playwright)
    // Isso permite reutilizar sessões do navegador normal
    channel: process.env.PLAYWRIGHT_USE_CHROME === 'true' ? 'chrome' : undefined,
  },

  // Configurar projetos para diferentes navegadores
  projects: [
    // Setup: Autenticação (executa primeiro, mas opcional)
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    // Testes usando estado de autenticação persistido (se disponível)
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Reutiliza estado de autenticação do setup se existir
        storageState: 'tests/playwright/.auth/user.json',
        // Usar Chrome instalado (permite usar extensões e configurações do Chrome normal)
        // Para reutilizar sessão do navegador normal, use launchPersistentContext em fixtures
        channel: process.env.PLAYWRIGHT_USE_CHROME === 'true' ? 'chrome' : undefined,
        // Modo headed pode ser controlado via variável de ambiente
        headless: process.env.PLAYWRIGHT_HEADLESS !== 'false',
      },
      dependencies: ['setup'],
    },

    // Testes sem autenticação (para testes que não precisam de login)
    {
      name: 'chromium-no-auth',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],

  // Servidor web para desenvolvimento (opcional)
  webServer: {
    command: 'php artisan serve --host=127.0.0.1 --port=8000 --no-interaction',
    url: 'http://127.0.0.1:8000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
