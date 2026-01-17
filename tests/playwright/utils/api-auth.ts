import { APIRequestContext, Page, APIResponse } from '@playwright/test';
import { createLogger } from './logger';

const logger = createLogger('[API-AUTH]');

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000';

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

export async function authenticateViaAPI(
    page: Page,
    request: APIRequestContext,
    email: string = 'demo.admin@demo.teste',
    password: string = 'Demo@123'
): Promise<{ token: string; businessId: number; userId: number }> {
    logger.info(`Autenticando via API: ${email}`);

    const loginResponse = await postWithRetry(request, `${BASE_URL}/api/v1/auth/token`, {
        data: {
            email,
            password,
        },
        headers: {
            'Accept': 'application/json',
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

    // 3. Navegar para qualquer página (para ter um contexto de navegador)
    await page.goto(`${BASE_URL}/login`, { waitUntil: 'domcontentloaded', timeout: 15000 });

    // 4. Injetar dados de autenticação no localStorage E na sessão Laravel
    await page.evaluate(({ token, user, business, membership }) => {
        // Formato esperado pelo frontend (auth:session)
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

    // 4.1. Criar sessão Laravel diretamente via API endpoint
    try {
        const loginResponse = await postWithRetry(request, `${BASE_URL}/api/v1/auth/token`, {
            form: {
                email: email,
                password: password,
            }
        });

        if (loginResponse.status() === 200) {
            const loginData = await loginResponse.json();
            logger.info('Sessão Laravel criada via API login');

            // Usar o token da resposta (pode ser diferente do token anterior)
            const sessionToken = loginData.token;

            // Injetar token da sessão no localStorage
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
                token: sessionToken,
                user,
                business,
                membership,
            });
        }
    } catch (error) {
        logger.warn('Erro ao criar sessão Laravel via API:', error);
    }

    // 5. Navegar para dashboard (agora já autenticado)
    // Adicionar headers personalizados para o middleware funcionar
    await page.setExtraHTTPHeaders({
        'X-Frontend-Auth': token, // Token do frontend para o middleware
        'X-Playwright-Auth': token, // Para testes específicos
    });

    await page.goto(`${BASE_URL}/dashboard`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    logger.info('Navegação para dashboard concluída com headers personalizados');

    // 6. Aguardar app Vue carregar
    await page.waitForSelector('[data-cy="dashboard"]', { timeout: 10000 }).catch(() => {
        logger.warn('Dashboard não carregou completamente, mas continuando...');
    });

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
