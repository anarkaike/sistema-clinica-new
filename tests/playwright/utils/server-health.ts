const BASE_URL = (process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000').replace(/\/$/, '');
const HEALTH_PATH = process.env.PLAYWRIGHT_HEALTH_PATH || '/login';
const HEALTH_TIMEOUT = Number(process.env.PLAYWRIGHT_HEALTH_TIMEOUT ?? 10000);
const MAX_RETRIES = Number(process.env.PLAYWRIGHT_HEALTH_RETRIES ?? 5);
const RETRY_DELAY = Number(process.env.PLAYWRIGHT_HEALTH_RETRY_DELAY ?? 2000);

function formatUrl() {
    return `${BASE_URL}${HEALTH_PATH}`;
}

async function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Verifica se o backend está disponível com retry inteligente
 * Tenta múltiplas vezes antes de falhar, dando tempo para o servidor iniciar
 */
export async function assertBackendAvailable(logger: Pick<Console, 'info' | 'error' | 'warn'> = console): Promise<void> {
    const targetUrl = formatUrl();
    logger.info?.(`[PLAYWRIGHT] Verificando disponibilidade do backend em ${targetUrl}`);

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), HEALTH_TIMEOUT);

        try {
            const response = await fetch(targetUrl, {
                method: 'GET',
                signal: controller.signal,
            });
            clearTimeout(timeout);

            // Aceita qualquer resposta que não seja erro de servidor
            if (response.status < 500) {
                logger.info?.(`[PLAYWRIGHT] Backend disponível (HTTP ${response.status})`);
                return;
            }
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
        } catch (error: any) {
            clearTimeout(timeout);

            if (attempt < MAX_RETRIES) {
                logger.warn?.(`[PLAYWRIGHT] Tentativa ${attempt}/${MAX_RETRIES} falhou, aguardando ${RETRY_DELAY}ms...`);
                await delay(RETRY_DELAY);
                continue;
            }

            logger.error?.('[PLAYWRIGHT] ❌ Backend indisponível após todas as tentativas.');
            logger.error?.(`[PLAYWRIGHT] Erro: ${error?.message ?? error}`);
            logger.error?.('[PLAYWRIGHT] 💡 Dicas:');
            logger.error?.('   1. Execute: php artisan serve --host=127.0.0.1 --port=8000');
            logger.error?.('   2. Execute: npm run dev (Vite)');
            logger.error?.('   3. Ou simplesmente: npm run test:changelog (auto-inicia servidores)');
            throw new Error(`Backend não acessível em ${targetUrl}`);
        }
    }
}

/**
 * Verifica se o Vite dev server está disponível
 */
export async function assertViteAvailable(logger: Pick<Console, 'info' | 'error' | 'warn'> = console): Promise<void> {
    const viteUrl = process.env.VITE_DEV_SERVER_URL || 'http://127.0.0.1:5173';
    logger.info?.(`[PLAYWRIGHT] Verificando Vite em ${viteUrl}`);

    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 5000);
            const response = await fetch(viteUrl, { signal: controller.signal });
            clearTimeout(timeout);

            if (response.status < 500) {
                logger.info?.(`[PLAYWRIGHT] Vite disponível (HTTP ${response.status})`);
                return;
            }
        } catch {
            if (attempt < 3) {
                await delay(1000);
                continue;
            }
            logger.warn?.('[PLAYWRIGHT] ⚠️ Vite não disponível - frontend pode não renderizar');
            logger.warn?.('   Execute: npm run dev');
        }
    }
}
