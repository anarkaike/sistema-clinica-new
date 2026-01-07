const BASE_URL = (process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000').replace(/\/$/, '');
const HEALTH_PATH = process.env.PLAYWRIGHT_HEALTH_PATH || '/login';
const HEALTH_TIMEOUT = Number(process.env.PLAYWRIGHT_HEALTH_TIMEOUT ?? 8000);

function formatUrl() {
    return `${BASE_URL}${HEALTH_PATH}`;
}

export async function assertBackendAvailable(logger: Pick<Console, 'info' | 'error'> = console): Promise<void> {
    const targetUrl = formatUrl();
    logger.info?.(`[PLAYWRIGHT] Verificando disponibilidade do backend em ${targetUrl}`);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), HEALTH_TIMEOUT);

    try {
        const response = await fetch(targetUrl, {
            method: 'GET',
            signal: controller.signal,
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }
    } catch (error: any) {
        logger.error?.('[PLAYWRIGHT] Backend indisponível para os testes E2E.');
        logger.error?.(`[PLAYWRIGHT] Erro: ${error?.message ?? error}`);
        logger.error?.(
            "[PLAYWRIGHT] Dica: execute `composer dev` (ou `php artisan serve --host=0.0.0.0 --port=8000`) e aguarde o servidor ficar pronto antes de rodar `npm run test:changelog`."
        );
        throw new Error(`Backend não acessível em ${targetUrl}`);
    } finally {
        clearTimeout(timeout);
    }
}
