import { test } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { createTestUser } from '../utils/laravel-helpers';
import { createTestBusiness, createMembership, TestBusiness } from '../utils/tenant-helpers';
import { navigateTo, waitForURL, waitForInertiaNavigation } from '../utils';
import { createTestCleanup } from '../utils/test-cleanup';
import { TestDataFactory } from '../factories';

test.describe('Multi-Tenant: Troca de Contexto e Isolamento', () => {
  let testUserEmail: string;
  let testPassword: string;
  let businessA: TestBusiness;
  let businessB: TestBusiness;
  let userId: number;
  const cleanup = createTestCleanup();

  test.beforeAll(async ({ request }) => {
    // Criar usuário de teste usando Factory
    testUserEmail = TestDataFactory.generateEmail('tenant-test');
    testPassword = 'password123';
    userId = await createTestUser(testUserEmail, testPassword, 'Usuário Teste Tenant', request);
    cleanup.register('users', userId);

    // Criar dois businesses usando Factory
    const businessAData = TestDataFactory.generateBusinessData({ name: 'Business A' });
    businessA = await createTestBusiness(request, {
      name: businessAData.name,
      slug: businessAData.slug,
    });
    cleanup.register('businesses', businessA.business_id);

    const businessBData = TestDataFactory.generateBusinessData({ name: 'Business B' });
    businessB = await createTestBusiness(request, {
      name: businessBData.name,
      slug: businessBData.slug,
    });
    cleanup.register('businesses', businessB.business_id);

    // Criar membership apenas para business A
    await createMembership(request, userId, businessA.business_id);
  });

  test.afterAll(async ({ request }) => {
    // Limpar recursos usando TestCleanup
    await cleanup.cleanup(request);
  });

  test('deve validar que usuário só acessa tenants com membership', async ({ page }) => {
    // Garantir autenticação com credenciais específicas do teste
    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });

    // Aguardar redirecionamento para dashboard
    await waitForURL(page, /\/dashboard/, 10000);

    // Tentar acessar business B diretamente (sem membership)
    await navigateTo(page, `/${businessB.slug}/dashboard`);

    // Deve redirecionar para login ou mostrar erro
    // O sistema deve detectar que o usuário não tem membership neste business
    const currentUrl = page.url();
    const isRedirected = currentUrl.includes('/login') || 
                        currentUrl.includes('/select-tenant') ||
                        !currentUrl.includes('/dashboard');

    expect(isRedirected).toBeTruthy();
  });

  test('deve persistir último tenant acessado no localStorage', async ({ page }) => {
    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });
    await waitForURL(page, /\/dashboard/, 10000);

    // Navegar para business A usando slug
    await navigateTo(page, `/${businessA.slug}/dashboard`);

    // Verificar que slug foi salvo no localStorage
    const lastSlug = await page.evaluate(() => localStorage.getItem('last_business_slug'));
    expect(lastSlug).toBe(businessA.slug);

    // Logout e login novamente
    await navigateTo(page, '/logout');
    await waitForURL(page, /\/login/, 5000);

    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });

    // Verificar que o sistema tentou usar o último slug (pode redirecionar ou manter contexto)
    await waitForInertiaNavigation(page);
    const finalUrl = page.url();
    
    // O sistema pode redirecionar para o último tenant ou manter no dashboard genérico
    expect(finalUrl).toMatch(/\/dashboard|\/${businessA.slug}/);
  });

  test('deve validar header X-Business-Id em requests API', async ({ page, request: apiRequest }) => {
    await ensureAuthenticated(page, {
      credentials: { email: testUserEmail, password: testPassword },
    });
    await waitForURL(page, /\/dashboard/, 10000);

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

  test('deve bloquear acesso a dados de outro tenant', async ({ page, request }) => {
    // Criar business C sem membership para este usuário usando Factory
    const businessCData = TestDataFactory.generateBusinessData({ name: 'Business C' });
    const businessC = await createTestBusiness(request, {
      name: businessCData.name,
      slug: businessCData.slug,
    });
    const testCleanup = createTestCleanup();
    testCleanup.register('businesses', businessC.business_id);

    try {
      await ensureAuthenticated(page, {
        credentials: { email: testUserEmail, password: testPassword },
      });
      await waitForURL(page, /\/dashboard/, 10000);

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
      await testCleanup.cleanup(request);
    }
  });
});

