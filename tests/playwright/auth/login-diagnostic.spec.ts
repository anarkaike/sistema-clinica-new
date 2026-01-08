import { test, expect } from '@playwright/test';
import { testLogin, diagnoseLoginState } from '../utils/test-login';
import { DEMO_PASSWORD } from '../utils/demo-credentials';

test.describe.configure({
    annotations: [
        { type: 'tag', description: '@login' },
        { type: 'tag', description: '@auth' },
    ],
});

/**
 * Teste de Diagnóstico de Login
 *
 * Este arquivo contém testes focados em diagnosticar problemas
 * específicos do fluxo de login. Execute com:
 *
 * npx playwright test auth/login-diagnostic.spec.ts --headed
 */

// Limpar estado para testes de login
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('🔍 Diagnóstico de Login', () => {

    test('diagnóstico: login com credenciais demo admin', async ({ page }) => {
        const result = await testLogin(page, 'demo.admin@demo.teste', DEMO_PASSWORD, {
            debug: true
        });

        console.log('\n📊 RESULTADO DO DIAGNÓSTICO:');
        console.log(JSON.stringify(result, null, 2));

        if (!result.success) {
            const state = await diagnoseLoginState(page);
            console.log('\n📋 ESTADO ATUAL:');
            console.log(JSON.stringify(state, null, 2));

            // Capturar screenshot para análise
            await page.screenshot({
                path: 'tests/playwright/.artifacts/login-diagnostic-failure.png',
                fullPage: true
            });
        }

        expect(result.success, `Login falhou: ${result.error}`).toBe(true);
    });

    test('diagnóstico: verificar se usuário demo existe', async ({ request }) => {
        // Tentar fazer login via API diretamente
        const response = await request.post('/api/v1/auth/token', {
            data: {
                email: 'demo.admin@demo.teste',
                password: DEMO_PASSWORD
            },
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            timeout: 30000
        });

        console.log('\n📊 RESPOSTA DA API /v1/auth/token:');
        console.log(`Status: ${response.status()}`);

        const body = await response.text();
        console.log(`Body: ${body}`);

        if (response.status() !== 200 && response.status() !== 201) {
            console.log('\n❌ PROBLEMA IDENTIFICADO:');
            if (response.status() === 401) {
                console.log('   → Credenciais inválidas. Usuário demo pode não existir.');
                console.log('   → Execute: php artisan db:seed --class=UsersDemoSeeder');
            } else if (response.status() === 422) {
                console.log('   → Erro de validação. Verifique o formato dos dados.');
            } else if (response.status() >= 500) {
                console.log('   → Erro no servidor. Verifique logs do Laravel.');
            }
        }

        expect(response.status()).toBeLessThan(400);
    });

    test('diagnóstico: verificar se backend responde', async ({ request }) => {
        const endpoints = [
            { url: '/login', name: 'Página de Login' },
            { url: '/api/v1/health', name: 'API Health' },
            { url: '/', name: 'Página Inicial' }
        ];

        console.log('\n📊 VERIFICAÇÃO DE ENDPOINTS:');

        for (const endpoint of endpoints) {
            try {
                const response = await request.get(endpoint.url, { timeout: 30000 });
                console.log(`✓ ${endpoint.name} (${endpoint.url}): ${response.status()}`);
            } catch (error: any) {
                console.log(`✗ ${endpoint.name} (${endpoint.url}): ${error.message}`);
            }
        }
    });

    test('diagnóstico: timing detalhado do formulário', async ({ page }) => {
        const timings: Record<string, number> = {};

        // 1. Navegação
        let start = Date.now();
        await page.goto('/login', { waitUntil: 'domcontentloaded' });
        timings['1. goto (domcontentloaded)'] = Date.now() - start;

        // 2. Aguardar Vue hidratar
        start = Date.now();
        await page.waitForFunction(() => {
            const app = document.querySelector('#app');
            return app && app.children.length > 0;
        }, { timeout: 10_000 }).catch(() => { });
        timings['2. Vue hydration'] = Date.now() - start;

        // 3. Aguardar formulário
        start = Date.now();
        await page.waitForSelector('[data-cy="login-email"]', { state: 'visible', timeout: 10_000 });
        timings['3. Form visible'] = Date.now() - start;

        // 4. Verificar se inputs estão interativos
        start = Date.now();
        const emailInput = page.locator('[data-cy="login-email"] input');
        await emailInput.click();
        await emailInput.fill('test@test.com');
        timings['4. Input interaction'] = Date.now() - start;

        console.log('\n📊 TIMINGS DETALHADOS:');
        for (const [key, value] of Object.entries(timings)) {
            const status = value > 3000 ? '🐌' : value > 1000 ? '⚠️' : '✓';
            console.log(`${status} ${key}: ${value}ms`);
        }

        const total = Object.values(timings).reduce((a, b) => a + b, 0);
        console.log(`\n📈 TOTAL: ${total}ms`);

        if (total > 5000) {
            console.log('⚠️ Carregamento lento detectado. Possíveis causas:');
            console.log('   - Vite dev server não está rodando');
            console.log('   - Muitos assets sendo carregados');
            console.log('   - Servidor Laravel sobrecarregado');
        }
    });

    test('diagnóstico: verificar elementos do formulário', async ({ page }) => {
        await page.goto('/login', { waitUntil: 'domcontentloaded' });

        // Aguardar um pouco para Vue hidratar
        await page.waitForTimeout(2000);

        const elements = [
            { selector: '[data-cy="login-email"]', name: 'Container Email' },
            { selector: '[data-cy="login-email"] input', name: 'Input Email' },
            { selector: '[data-cy="login-password"]', name: 'Container Senha' },
            { selector: '[data-cy="login-password"] input', name: 'Input Senha' },
            { selector: '[data-cy="login-submit"]', name: 'Botão Submit' },
            { selector: '[data-cy="login-error"]', name: 'Container Erro' },
            { selector: '[data-cy="login-register-link"]', name: 'Link Registro' },
            { selector: '[data-cy="login-forgot-password"]', name: 'Link Esqueci Senha' },
        ];

        console.log('\n📊 ELEMENTOS DO FORMULÁRIO:');

        for (const el of elements) {
            const locator = page.locator(el.selector);
            const count = await locator.count();
            const isVisible = count > 0 ? await locator.first().isVisible().catch(() => false) : false;

            const status = isVisible ? '✓' : count > 0 ? '⚠️ (hidden)' : '✗ (not found)';
            console.log(`${status} ${el.name}: ${el.selector}`);
        }
    });
});
