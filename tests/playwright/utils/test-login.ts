import { Page, expect } from '@playwright/test';

/**
 * Função de login simplificada e otimizada para diagnóstico
 *
 * Esta função é mais direta e ajuda a identificar onde exatamente
 * o login está falhando.
 */
export async function testLogin(
    page: Page,
    email: string,
    password: string,
    options: {
        slug?: string;
        debug?: boolean;
    } = {}
): Promise<{ success: boolean; error?: string; timing: Record<string, number> }> {
    const timing: Record<string, number> = {};
    const debug = options.debug ?? true;
    const log = debug ? console.log : () => { };

    const startTime = Date.now();

    try {
        // 1. Navegar para login
        const loginUrl = options.slug ? `/${options.slug}/login` : '/login';
        log(`[TEST-LOGIN] 1. Navegando para ${loginUrl}`);

        const navStart = Date.now();
        await page.goto(loginUrl, { waitUntil: 'domcontentloaded', timeout: 10_000 });
        timing.navigation = Date.now() - navStart;
        log(`[TEST-LOGIN] ✓ Navegação: ${timing.navigation}ms`);

        // 2. Aguardar formulário
        const formStart = Date.now();
        await page.waitForSelector('[data-cy="login-email"]', { state: 'visible', timeout: 10_000 });
        timing.formLoad = Date.now() - formStart;
        log(`[TEST-LOGIN] ✓ Formulário carregado: ${timing.formLoad}ms`);

        // 3. Preencher email (pressSequentially para disparar eventos Vue)
        const emailStart = Date.now();
        const emailField = page.locator('[data-cy="login-email"] input');
        await emailField.click();
        await emailField.clear();
        await emailField.pressSequentially(email, { delay: 10 });
        await emailField.blur();
        timing.fillEmail = Date.now() - emailStart;
        log(`[TEST-LOGIN] ✓ Email preenchido: ${timing.fillEmail}ms`);

        // Pausa para Vue processar
        await page.waitForTimeout(300);

        // 4. Preencher senha (pressSequentially para disparar eventos Vue)
        const passStart = Date.now();
        const passField = page.locator('[data-cy="login-password"] input');
        await passField.click();
        await passField.clear();
        await passField.pressSequentially(password, { delay: 10 });
        await passField.blur();
        timing.fillPassword = Date.now() - passStart;
        log(`[TEST-LOGIN] ✓ Senha preenchida: ${timing.fillPassword}ms`);

        // Pausa para Vue processar
        await page.waitForTimeout(300);

        // 5. Capturar resposta da API
        const apiPromise = page.waitForResponse(
            response => response.url().includes('/v1/auth/token') && response.request().method() === 'POST',
            { timeout: 15_000 }
        );

        // 6. Aguardar botão habilitado e clicar
        const clickStart = Date.now();
        const submitButton = page.locator('[data-cy="login-submit"]');
        await expect(submitButton).toBeEnabled({ timeout: 15_000 });
        await submitButton.click();
        timing.click = Date.now() - clickStart;
        log(`[TEST-LOGIN] ✓ Botão clicado: ${timing.click}ms`);

        // 7. Aguardar resposta da API
        const apiStart = Date.now();
        const apiResponse = await apiPromise.catch(() => null);
        timing.apiResponse = Date.now() - apiStart;

        if (apiResponse) {
            const status = apiResponse.status();
            log(`[TEST-LOGIN] API Response: ${status} (${timing.apiResponse}ms)`);

            if (status !== 200 && status !== 201) {
                const body = await apiResponse.text().catch(() => 'N/A');
                log(`[TEST-LOGIN] ❌ API Error: ${body}`);
                return {
                    success: false,
                    error: `API retornou ${status}: ${body}`,
                    timing
                };
            }
        } else {
            log(`[TEST-LOGIN] ⚠️ Sem resposta da API capturada`);
        }

        // 8. Aguardar redirecionamento
        const redirectStart = Date.now();
        await page.waitForURL(/\/dashboard/, { timeout: 15_000 });
        timing.redirect = Date.now() - redirectStart;
        log(`[TEST-LOGIN] ✓ Redirecionado para dashboard: ${timing.redirect}ms`);

        timing.total = Date.now() - startTime;
        log(`[TEST-LOGIN] ✅ Login completo em ${timing.total}ms`);

        return { success: true, timing };

    } catch (error: any) {
        timing.total = Date.now() - startTime;

        // Capturar estado atual para diagnóstico
        const currentUrl = page.url();
        const errorMessage = await page.locator('[data-cy="login-error"]').textContent().catch(() => null);
        const pageTitle = await page.title().catch(() => 'N/A');

        log(`[TEST-LOGIN] ❌ Falha após ${timing.total}ms`);
        log(`[TEST-LOGIN] URL atual: ${currentUrl}`);
        log(`[TEST-LOGIN] Título: ${pageTitle}`);
        if (errorMessage) {
            log(`[TEST-LOGIN] Mensagem de erro na tela: ${errorMessage}`);
        }
        log(`[TEST-LOGIN] Erro: ${error.message}`);

        return {
            success: false,
            error: errorMessage || error.message,
            timing
        };
    }
}

/**
 * Diagnóstico rápido do estado do login
 */
export async function diagnoseLoginState(page: Page): Promise<{
    url: string;
    hasLoginForm: boolean;
    hasError: boolean;
    errorText?: string;
    hasDashboard: boolean;
    cookies: number;
}> {
    const url = page.url();
    const hasLoginForm = await page.locator('[data-cy="login-email"]').isVisible().catch(() => false);
    const hasError = await page.locator('[data-cy="login-error"]').isVisible().catch(() => false);
    const errorText = hasError
        ? await page.locator('[data-cy="login-error"]').textContent().catch(() => undefined)
        : undefined;
    const hasDashboard = url.includes('/dashboard');
    const cookies = (await page.context().cookies()).length;

    return {
        url,
        hasLoginForm,
        hasError,
        errorText,
        hasDashboard,
        cookies
    };
}
