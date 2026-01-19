import { APIRequestContext, Page, APIResponse } from '@playwright/test';
import { createLogger } from './logger';

const logger = createLogger('[API-AUTH]');

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';

type AuthCacheEntry = {
    token: string;
    user: any;
    business: any;
    membership: any;
    businessId: number;
    userId: number;
};

const authCache = new Map<string, AuthCacheEntry>();

async function postWithRetry(
    request: APIRequestContext,
    url: string,
    options: Parameters<APIRequestContext['post']>[1],
    maxAttempts: number = 3
): Promise<APIResponse> {
    let lastResponse: APIResponse | null = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const response = await request.post(url, options);
        lastResponse = response;

        if (response.status() === 429 && attempt < maxAttempts) {
            const headers = response.headers();
            const retryAfterHeader = headers['retry-after'] || headers['Retry-After'];
            const retryAfterSeconds = retryAfterHeader ? Number(retryAfterHeader) : 0;
            const delayMs = retryAfterSeconds > 0 ? retryAfterSeconds * 1000 : 1000 * attempt;
            await new Promise((resolve) => setTimeout(resolve, delayMs));
            continue;
        }

        return response;
    }

    if (!lastResponse) {
        throw new Error('Falha ao realizar requisição de autenticação');
    }

    return lastResponse;
}

async function applyAuthToPage(page: Page, entry: AuthCacheEntry): Promise<void> {
    const { token, user, business, membership } = entry;

    await page.goto(`${BASE_URL}/login`, {
        waitUntil: 'domcontentloaded',
        timeout: 15000,
    });

    await page.evaluate(({ token, user, business, membership }) => {
        const sessionData = {
            token,
            user,
            business,
            membership,
            authenticated: true,
        };

        window.localStorage.setItem('auth:session', JSON.stringify(sessionData));
        window.localStorage.setItem('auth:token', token);
    }, {
        token,
        user,
        business,
        membership,
    });

    logger.info('Dados de autenticação injetados no localStorage');
    await page.setExtraHTTPHeaders({
        'X-Frontend-Auth': token,
        'X-Playwright-Auth': token,
        'Authorization': `Bearer ${token}`,
        'X-Business-Id': String(entry.businessId),
    });

    await page.goto(`${BASE_URL}/dashboard`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    logger.info('Navegação para dashboard concluída com headers personalizados');

    await page.waitForSelector('[data-cy="dashboard"]', { timeout: 10000 }).catch(() => {
        logger.warn('Dashboard não carregou completamente, mas continuando...');
    });

    logger.info('Ambiente autenticado pronto para testes');
}

export async function authenticateViaAPI(
    page: Page,
    request: APIRequestContext,
    email: string = 'demo.admin@demo.teste',
    password: string = 'Demo@123'
): Promise<{ token: string; businessId: number; userId: number }> {
    const cacheKey = `${BASE_URL}|${email}`;
    const cached = authCache.get(cacheKey);

    if (cached) {
        logger.info(`Reutilizando sessão em cache para ${email}`);
        await applyAuthToPage(page, cached);
        return {
            token: cached.token,
            businessId: cached.businessId,
            userId: cached.userId,
        };
    }

    logger.info(`Autenticando via API: ${email}`);

    const loginResponse = await postWithRetry(request, `${BASE_URL}/api/v1/auth/token`, {
        data: {
            email,
            password,
        },
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        timeout: 30000,
    });

    if (!loginResponse.ok()) {
        const errorText = await loginResponse.text();
        throw new Error(`Falha no login via API: ${loginResponse.status()} - ${errorText}`);
    }

    const authData = await loginResponse.json();
    const token = authData.token;
    const user = authData.user;
    const business = authData.business;
    const membership = authData.membership;
    const userId = user?.id;
    const businessId = business?.business_id || user?.business_id;

    if (!token || !userId) {
        throw new Error('Token ou userId não retornado pela API');
    }

    if (!businessId) {
        throw new Error('Business ID não encontrado. Verifique se o usuário tem membership.');
    }

    logger.info(`Token obtido via API - User ID: ${userId}, Business ID: ${businessId}`);
    logger.info(`Membership injected: ${JSON.stringify(membership)}`);

    const entry: AuthCacheEntry = {
        token,
        user,
        business,
        membership,
        businessId,
        userId,
    };

    authCache.set(cacheKey, entry);
    await applyAuthToPage(page, entry);

    return {
        token,
        businessId,
        userId,
    };
}

/**
 * Autenticação rápida para testes que precisam de role específica
 */
export async function authenticateWithRole(
    page: Page,
    request: APIRequestContext,
    role: 'admin' | 'professional' | 'patient' = 'admin'
): Promise<{ token: string; businessId: number; userId: number }> {
    // Mapear roles para credenciais demo
    const credentials = {
        admin: { email: 'demo.admin@demo.teste', password: 'Demo@123' },
        professional: { email: 'demo.professional@demo.teste', password: 'Demo@123' },
        patient: { email: 'paciente.demo1@teste.com', password: 'Demo@123' },
    };

    const { email, password } = credentials[role];
    return authenticateViaAPI(page, request, email, password);
}
