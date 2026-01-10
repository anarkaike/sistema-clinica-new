#!/usr/bin/env ts-node
/**
 * Script para gerar storageStates de autenticação para usuários demo
 *
 * Gera arquivos .auth/demo-{role}.json que podem ser versionados
 * e reutilizados entre execuções, eliminando necessidade de login
 * em cada execução de testes.
 *
 * Uso: npx ts-node tests/playwright/scripts/generate-demo-auth.ts
 */

import { chromium, Browser, BrowserContext } from '@playwright/test';
import { login } from '../utils/auth';
import { DEMO_CREDENTIALS, DemoRole } from '../utils/demo-credentials';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import path from 'path';

const AUTH_DIR = path.join(process.cwd(), 'tests/playwright/.auth');
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';

async function generateAuthForRole(browser: Browser, role: DemoRole): Promise<void> {
    console.log(`\n🔐 Gerando auth para role: ${role}...`);

    const context = await browser.newContext({
        baseURL: BASE_URL,
    });

    const page = await context.newPage();

    try {
        // Fazer login
        const credentials = DEMO_CREDENTIALS[role];
        await login(page, {
            credentials: {
                email: credentials.email,
                password: credentials.password,
            },
        });

        // Aguardar estar no dashboard
        await page.waitForURL(/\/dashboard/, { timeout: 30000 });

        // Salvar storageState
        const authFile = path.join(AUTH_DIR, `demo-${role}.json`);
        await context.storageState({ path: authFile });

        console.log(`✅ Auth salva em: demo-${role}.json`);
    } catch (error) {
        console.error(`❌ Erro ao gerar auth para ${role}:`, error);
    } finally {
        await context.close();
    }
}

async function main() {
    console.log('🚀 Iniciando geração de storageStates demo...\n');

    // Garantir que diretório .auth existe
    if (!existsSync(AUTH_DIR)) {
        mkdirSync(AUTH_DIR, { recursive: true });
    }

    const browser = await chromium.launch({
        headless: true,
    });

    try {
        // Gerar auth para roles principais
        const rolesToGenerate: DemoRole[] = ['admin', 'professional', 'receptionist'];

        for (const role of rolesToGenerate) {
            await generateAuthForRole(browser, role);
        }

        // Criar manifesto
        const manifest = {
            generated_at: new Date().toISOString(),
            base_url: BASE_URL,
            roles: rolesToGenerate,
            files: rolesToGenerate.map(r => `demo-${r}.json`),
        };

        writeFileSync(
            path.join(AUTH_DIR, 'manifest.json'),
            JSON.stringify(manifest, null, 2)
        );

        console.log('\n✅ Todos os storageStates gerados com sucesso!');
        console.log('📝 Manifesto salvo em: manifest.json');
    } finally {
        await browser.close();
    }
}

main().catch(console.error);
