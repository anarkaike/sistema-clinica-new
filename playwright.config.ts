import { defineConfig, devices } from '@playwright/test';
import os from 'os';

const cpuCount = Math.max(1, os.cpus()?.length ?? 1);
const isCI = !!process.env.CI;
const envWorkerCount = process.env.PLAYWRIGHT_WORKERS
  ? Math.max(1, Number.parseInt(process.env.PLAYWRIGHT_WORKERS, 10) || 1)
  : undefined;
// Workers configuráveis: agora suportamos paralelização com Postgres
// Como migramos para Postgres local, sempre usar 2 workers por padrão
// Para ajustar, use PLAYWRIGHT_WORKERS=N
const defaultWorkers = envWorkerCount || 2;
const serverHost = process.env.PLAYWRIGHT_SERVER_HOST || 'localhost';
const serverPort = Number.parseInt(process.env.PLAYWRIGHT_SERVER_PORT || '8000', 10);
const serverUrl = `http://${serverHost}:${serverPort}`;
const resolvedBaseURL = process.env.PLAYWRIGHT_BASE_URL || serverUrl;
const shouldSkipWebServer = process.env.PLAYWRIGHT_SKIP_WEBSERVER === 'true';

/**
 * Configuração do Playwright para testes E2E
 *
 * Esta configuração permite:
 * - Reutilização de sessão de autenticação
 * - Manipulação de dados reais do banco de dados
 * - Testes em múltiplos navegadores
 * - Configurações otimizadas por ambiente
 */
export default defineConfig({
  testDir: './tests/playwright',

  // Timeout configurável por ambiente (aumentado para estabilidade)
  timeout: isCI ? 60_000 : 60_000,

  // Global setup para preparar ambiente (seeds, health check)
  globalSetup: './tests/playwright/global-setup.ts',

  // Timeout para expect (assertions)
  expect: {
    timeout: 15_000, // Aumentado para hidratação Vue
  },

  // Executar testes em paralelo para melhor performance
  fullyParallel: true,

  // Falhar o build no CI se você deixar test.only no código
  forbidOnly: !!process.env.CI,

  // Retry inteligente: apenas em CI e apenas para falhas flaky
  retries: process.env.CI ? 2 : 0,

  // Workers configuráveis via PLAYWRIGHT_WORKERS
  workers: defaultWorkers,

  // Reporter
  reporter: [
    ['html'],
    ['list'],
  ],

  // Configurações compartilhadas para todos os projetos
  use: {
    // URL base da aplicação
    baseURL: resolvedBaseURL,

    extraHTTPHeaders: {
      'X-Playwright-Test': '1',
    },

    // Timeouts para ações e navegação (reduzidos para falhar rápido)
    actionTimeout: 5_000, // Timeout para ações (click, fill, etc)
    navigationTimeout: 15_000, // Timeout para navegação

    // Rastrear trace em caso de falha
    trace: 'on-first-retry',

    // Screenshot apenas em falhas
    screenshot: 'only-on-failure',

    // Vídeo apenas em falhas
    video: 'retain-on-failure',

    // Usar Chrome instalado (não a versão do Playwright)
    channel: process.env.PLAYWRIGHT_USE_CHROME !== 'false' ? 'chrome' : undefined,

    // Headless por padrão para performance (pode desabilitar com PLAYWRIGHT_HEADLESS=false)
    headless: process.env.PLAYWRIGHT_HEADLESS !== 'false',

    // Args do Chrome para otimizar performance
    launchOptions: {
      args: [
        '--disable-animations',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
      ],
    },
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

  // Servidor web para desenvolvimento
  // Apenas Laravel backend - Vite deve ser iniciado manualmente ou já estar rodando
  // Isso evita conflitos de porta e simplifica o setup
  webServer: shouldSkipWebServer
    ? undefined
    : {
      command: `php artisan serve --host=${serverHost} --port=${serverPort} --env=testing --no-interaction`,
      url: serverUrl,
      reuseExistingServer: !isCI,
      timeout: 120_000,
      stdout: 'pipe',
      stderr: 'pipe',
    },
});
