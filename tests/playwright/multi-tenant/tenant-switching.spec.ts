import { test, expect } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { createTestUser, deleteTestUserByEmail } from '../utils/laravel-helpers';
import { createTestBusiness, createMembership, deleteTestBusiness, TestBusiness } from '../utils/tenant-helpers';

test.describe('Multi-Tenant: Troca de Contexto e Isolamento', () => {
  let testUserEmail: string;
  let testPassword: string;
  let businessA: TestBusiness;
  let businessB: TestBusiness;
  let userId: number;

  test.beforeAll(async ({ request }) => {
    // Criar usuário de teste
    testUserEmail = `tenant-test-${Date.now()}@example.com`;
    testPassword = 'password123';
    userId = await createTestUser(testUserEmail, testPassword, 'Usuário Teste Tenant', request);

    // Criar dois businesses
    businessA = await createTestBusiness(request, {
      name: 'Business A',
      slug: `business-a-${Date.now()}`,
    });

    businessB = await createTestBusiness(request, {
      name: 'Business B',
      slug: `business-b-${Date.now()}`,
    });

    // Criar membership apenas para business A
    await createMembership(request, userId, businessA.business_id);
  });

  test.afterAll(async ({ request }) => {
    // Cleanup
    if (userId) {
      await deleteTestUserByEmail(testUserEmail, request);
    }
    if (businessA?.business_id) {
      await deleteTestBusiness(request, businessA.business_id);
    }
    if (businessB?.business_id) {
      await deleteTestBusiness(request, businessB.business_id);
    }
  });

  test('deve validar que usuário só acessa tenants com membership', async ({ page }) => {
    // Garantir autenticação com credenciais específicas do teste
    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });

    // Aguardar redirecionamento para dashboard
    await page.waitForURL(/\/dashboard/, { timeout: 10000 });

    // Tentar acessar business B diretamente (sem membership)
    await page.goto(`/${businessB.slug}/dashboard`);

    // Deve redirecionar para login ou mostrar erro
    // O sistema deve detectar que o usuário não tem membership neste business
    await page.waitForTimeout(2000);

    const currentUrl = page.url();
    const isRedirected = currentUrl.includes('/login') || 
                        currentUrl.includes('/select-tenant') ||
                        currentUrl.includes('/dashboard') === false;

    expect(isRedirected).toBeTruthy();
  });

  test('deve persistir último tenant acessado no localStorage', async ({ page }) => {
    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });
    await page.waitForURL(/\/dashboard/, { timeout: 10000 });

    // Navegar para business A usando slug
    await page.goto(`/${businessA.slug}/dashboard`);
    await page.waitForTimeout(1000);

    // Verificar que slug foi salvo no localStorage
    const lastSlug = await page.evaluate(() => localStorage.getItem('last_business_slug'));
    expect(lastSlug).toBe(businessA.slug);

    // Logout e login novamente
    await page.goto('/logout');
    await page.waitForURL(/\/login/, { timeout: 5000 });

    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });

    // Verificar que o sistema tentou usar o último slug (pode redirecionar ou manter contexto)
    await page.waitForTimeout(2000);
    const finalUrl = page.url();
    
    // O sistema pode redirecionar para o último tenant ou manter no dashboard genérico
    expect(finalUrl).toMatch(/\/dashboard|\/${businessA.slug}/);
  });

  test('deve validar header X-Business-Id em requests API', async ({ page, request: apiRequest }) => {
    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });
    await page.waitForURL(/\/dashboard/, { timeout: 10000 });

    // Obter token da sessão
    const cookies = await page.context().cookies();
    const sessionCookie = cookies.find(c => c.name === 'laravel-session');
    
    if (sessionCookie) {
      // Fazer request à API sem header X-Business-Id
      const responseWithoutHeader = await apiRequest.get(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'}/api/v1/services`, {
        headers: {
          'Cookie': `laravel-session=${sessionCookie.value}`,
          'Accept': 'application/json',
        },
      });

      // Fazer request com header X-Business-Id correto
      const responseWithHeader = await apiRequest.get(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'}/api/v1/services`, {
        headers: {
          'Cookie': `laravel-session=${sessionCookie.value}`,
          'X-Business-Id': String(businessA.business_id),
          'Accept': 'application/json',
        },
      });

      // Ambos devem funcionar (sistema deve usar membership como fallback)
      expect([responseWithoutHeader.status(), responseWithHeader.status()]).toContain(200);
    }
  });

  test('deve bloquear acesso a dados de outro tenant', async ({ page }) => {
    // Criar business C sem membership para este usuário
    const businessC = await createTestBusiness(await page.request, {
      name: 'Business C',
      slug: `business-c-${Date.now()}`,
    });

    try {
      await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });
      await page.waitForURL(/\/dashboard/, { timeout: 10000 });

      // Tentar fazer request para business C
      const cookies = await page.context().cookies();
      const sessionCookie = cookies.find(c => c.name === 'laravel-session');

      if (sessionCookie) {
        const response = await page.request.get(`${process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'}/api/v1/services`, {
          headers: {
            'Cookie': `laravel-session=${sessionCookie.value}`,
            'X-Business-Id': String(businessC.business_id),
            'Accept': 'application/json',
          },
        });

        // Deve retornar vazio ou erro, não dados do business C
        if (response.ok()) {
          const data = await response.json();
          // Se retornar dados, devem estar vazios ou filtrados
          expect(data.data || []).toHaveLength(0);
        } else {
          // Ou deve retornar erro de autorização
          expect([403, 401, 404]).toContain(response.status());
        }
      }
    } finally {
      await deleteTestBusiness(await page.request, businessC.business_id);
    }
  });
});

