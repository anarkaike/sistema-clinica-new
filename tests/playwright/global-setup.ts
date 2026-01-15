import { execSync } from 'child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'fs';
import path from 'path';

const PROJECT_ROOT = process.cwd();
const AUTH_DIR = path.join(PROJECT_ROOT, 'tests/playwright/.auth');
const SEEDED_FLAG = path.join(AUTH_DIR, '.seeded');
const BACKEND_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:8000';
const VITE_URL = 'http://127.0.0.1:5173';
const MAX_RETRIES = 10;
const RETRY_DELAY_MS = 2000;

/**
 * Global Setup para Playwright
 *
 * Executado uma vez antes de todos os testes:
 * 1. Verifica se backend está disponível
 * 2. Verifica se Vite está disponível
 * 3. Executa seeders se necessário
 * 4. Prepara diretório de autenticação
 */
export default async function globalSetup() {
    console.log('\n🚀 [GLOBAL-SETUP] Iniciando preparação do ambiente de testes...\n');

    // 1. Garantir diretório de auth existe
    ensureAuthDir();

    // 2. Aguardar backend Laravel
    await waitForService('Backend Laravel', `${BACKEND_URL}/login`);

    // 3. Aguardar Vite dev server (se não estiver em modo produção)
    // Por padrão, pular Vite em testes para usar assets compilados (mais rápido)
    if (process.env.PLAYWRIGHT_USE_VITE === 'true') {
        await waitForService('Vite Dev Server', VITE_URL, 5);
    } else {
        console.log('⚡ [GLOBAL-SETUP] Pulando Vite - usando assets compilados para performance');
    }

    // 4. Executar seeders se solicitado ou se não houver usuários demo
    if (process.env.PLAYWRIGHT_RUN_SEEDS !== 'false') {
        await runSeedsIfNeeded();
    }

    console.log('\n✅ [GLOBAL-SETUP] Ambiente preparado com sucesso!\n');
}

function ensureAuthDir() {
    if (!existsSync(AUTH_DIR)) {
        mkdirSync(AUTH_DIR, { recursive: true });
        console.log('📁 [GLOBAL-SETUP] Diretório .auth criado');
    }

    // Criar arquivo vazio se não existir para evitar erros de dependência
    const userJsonPath = path.join(AUTH_DIR, 'user.json');
    if (!existsSync(userJsonPath)) {
        writeFileSync(userJsonPath, JSON.stringify({ cookies: [], origins: [] }, null, 2));
        console.log('📄 [GLOBAL-SETUP] Arquivo user.json inicial criado');
    }
}

async function waitForService(name: string, url: string, maxRetries = MAX_RETRIES): Promise<void> {
    console.log(`⏳ [GLOBAL-SETUP] Aguardando ${name} em ${url}...`);

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 5000);

            const response = await fetch(url, {
                method: 'GET',
                signal: controller.signal,
            });

            clearTimeout(timeout);

            if (response.ok || response.status < 500) {
                console.log(`✅ [GLOBAL-SETUP] ${name} disponível (HTTP ${response.status})`);
                return;
            }
        } catch (error: any) {
            if (attempt === maxRetries) {
                console.error(`❌ [GLOBAL-SETUP] ${name} não disponível após ${maxRetries} tentativas`);
                console.error(`   URL: ${url}`);
                console.error(`   Erro: ${error?.message || error}`);
                console.error(`\n💡 Dica: Execute os servidores manualmente:`);
                console.error(`   - Backend: php artisan serve --host=127.0.0.1 --port=8000`);
                console.error(`   - Vite: npm run dev\n`);
                throw new Error(`${name} não está acessível em ${url}`);
            }

            console.log(`   Tentativa ${attempt}/${maxRetries} falhou, aguardando ${RETRY_DELAY_MS}ms...`);
            await delay(RETRY_DELAY_MS);
        }
    }
}

async function runSeedsIfNeeded(): Promise<void> {
    console.log('🌱 [GLOBAL-SETUP] Verificando seeders...');

    try {
        // PRIMEIRO: Verificar se dados existem no backend
        const response = await fetch(`${BACKEND_URL}/api/health`, {
            method: 'GET',
            headers: { 'Accept': 'application/json' },
        }).catch(() => null);

        const backendHealthy = response && response.ok;

        // SEGUNDO: Verificar flag de execução recente
        let flagValid = false;
        if (existsSync(SEEDED_FLAG)) {
            try {
                const flagContent = readFileSync(SEEDED_FLAG, 'utf-8');
                const flagData = JSON.parse(flagContent);
                const hoursSinceSeeded = (Date.now() - flagData.timestamp) / (1000 * 60 * 60);
                flagValid = hoursSinceSeeded < 24;
            } catch {
                // Flag corrompida, ignorar
                flagValid = false;
            }
        }

        // Se backend saudável E flag válida, pular seeders
        if (backendHealthy && flagValid) {
            console.log('✅ [GLOBAL-SETUP] Seeders já executados (backend saudável + flag válida)');
            return;
        }

        // Caso contrário, executar seeders
        console.log('🌱 [GLOBAL-SETUP] Executando InitialAccessSeeder...');
        execSync('php artisan db:seed --class=InitialAccessSeeder --force --env=testing', {
            cwd: PROJECT_ROOT,
            stdio: 'pipe',
        });

        console.log('🌱 [GLOBAL-SETUP] Executando UsersDemoSeeder...');
        execSync('php artisan db:seed --class=UsersDemoSeeder --force --env=testing', {
            cwd: PROJECT_ROOT,
            stdio: 'pipe',
        });

        console.log('🌱 [GLOBAL-SETUP] Executando PatientsDemoSeeder...');
        execSync('php artisan db:seed --class=PatientsDemoSeeder --force --env=testing', {
            cwd: PROJECT_ROOT,
            stdio: 'pipe',
        });

        // Salvar flag de seeders executados
        writeFileSync(SEEDED_FLAG, JSON.stringify({
            timestamp: Date.now(),
            date: new Date().toISOString(),
        }));

        console.log('✅ [GLOBAL-SETUP] Seeders executados com sucesso');
    } catch (error: any) {
        console.warn(`⚠️ [GLOBAL-SETUP] Erro ao executar seeders: ${error?.message}`);
        console.warn('   Continuando sem seeders - testes podem falhar se usuários demo não existirem');
    }
}

function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}
