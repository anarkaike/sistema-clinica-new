import { defineConfig } from 'cypress';
import * as os from 'os';

const cpuCount = Math.max(1, os.cpus()?.length ?? 1);
const isCI = !!process.env.CI;

// Configurações de ambiente
// NOTA: O Cypress NÃO inicia um servidor - ele apenas ACESSA o servidor Laravel
// Você deve iniciar o Laravel separadamente: php artisan serve --port=8000
// O Cypress vai conectar na URL configurada abaixo
const serverHost = process.env.CYPRESS_SERVER_HOST || '127.0.0.1';
const serverPort = parseInt(process.env.CYPRESS_SERVER_PORT || '8000', 10);
const baseUrl = process.env.CYPRESS_BASE_URL || `http://${serverHost}:${serverPort}`;

// Modos de execução
const testMode = (process.env.CYPRESS_TEST_MODE || 'normal') as 'fast' | 'normal' | 'verbose';

// Configurações por modo
const modeConfigs = {
    fast: {
        video: false,
        screenshotOnRunFailure: false,
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 60000,
        requestTimeout: 15000,
        responseTimeout: 30000,
        numTestsKeptInMemory: 0,
        experimentalMemoryManagement: true,
    },
    normal: {
        video: false,
        screenshotOnRunFailure: true,
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 60000,
        requestTimeout: 10000,
        responseTimeout: 30000,
        numTestsKeptInMemory: 50,
        experimentalMemoryManagement: false,
    },
    verbose: {
        video: true,
        screenshotOnRunFailure: true,
        defaultCommandTimeout: 15000,
        pageLoadTimeout: 120000,
        requestTimeout: 15000,
        responseTimeout: 60000,
        numTestsKeptInMemory: 100,
        experimentalMemoryManagement: false,
    },
};

const currentModeConfig = modeConfigs[testMode];

export default defineConfig({
    e2e: {
        baseUrl,
        specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        supportFile: 'cypress/support/e2e.ts',
        fixturesFolder: 'cypress/fixtures',

        // Timeouts configuráveis por modo
        defaultCommandTimeout: currentModeConfig.defaultCommandTimeout,
        pageLoadTimeout: currentModeConfig.pageLoadTimeout,
        requestTimeout: currentModeConfig.requestTimeout,
        responseTimeout: currentModeConfig.responseTimeout,

        // Performance
        numTestsKeptInMemory: currentModeConfig.numTestsKeptInMemory,
        experimentalMemoryManagement: currentModeConfig.experimentalMemoryManagement,

        // Mídia
        video: currentModeConfig.video,
        screenshotOnRunFailure: currentModeConfig.screenshotOnRunFailure,
        screenshotsFolder: 'cypress/screenshots',
        videosFolder: 'cypress/videos',

        // Retries
        retries: {
            runMode: isCI ? 2 : 0,
            openMode: 0,
        },

        // Viewport padrão
        viewportWidth: 1280,
        viewportHeight: 720,

        // Chrome flags para performance
        chromeWebSecurity: false,

        // Experimental
        experimentalRunAllSpecs: false,

        setupNodeEvents(on, config) {
            // Registrar tasks para operações Node.js
            on('task', {
                log(message: string) {
                    console.log(message);
                    return null;
                },

                table(data: unknown) {
                    console.table(data);
                    return null;
                },

                clearAuthState() {
                    // Limpar estado de autenticação se necessário
                    return null;
                },
            });

            // Configurar browser launch options para performance
            on('before:browser:launch', (browser, launchOptions) => {
                if (browser.family === 'chromium' && browser.name !== 'electron') {
                    // Otimizações de performance para Chrome
                    launchOptions.args.push('--disable-dev-shm-usage');
                    launchOptions.args.push('--disable-gpu');
                    // --no-sandbox não é suportado no macOS 25.2+, removido
                    launchOptions.args.push('--disable-extensions');

                    // Reutilizar perfil do Chrome do desenvolvedor (se configurado)
                    if (process.env.CYPRESS_CHROME_PROFILE_PATH) {
                        launchOptions.args.push(`--user-data-dir=${process.env.CYPRESS_CHROME_PROFILE_PATH}`);
                    }

                    // Modo verbose: habilitar DevTools
                    if (testMode === 'verbose') {
                        launchOptions.args.push('--auto-open-devtools-for-tabs');
                    }
                }

                return launchOptions;
            });

            return config;
        },
    },

    // Configuração de componentes (para testes de componentes Vue)
    component: {
        devServer: {
            framework: 'vue',
            bundler: 'vite',
        },
        specPattern: 'cypress/component/**/*.cy.{js,jsx,ts,tsx}',
        supportFile: 'cypress/support/component.ts',
    },

    // Variáveis de ambiente
    env: {
        // Credenciais demo (podem ser sobrescritas via CLI ou cypress.env.json)
        DEMO_PASSWORD: 'Demo@123',
        DEFAULT_ROLE: 'admin',

        // Configurações de teste
        TEST_MODE: testMode,
        API_URL: `${baseUrl}/api`,

        // Feature flags
        SKIP_AUTH_SETUP: false,
        PRESERVE_SESSION: true,
    },
});
