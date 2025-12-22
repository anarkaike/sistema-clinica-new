import { test, expect } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-session';
import { ServicesPage } from '../page-objects/ServicesPage';
import { expectSuccessMessage } from '../utils/custom-assertions';

/**
 * E2E: Cadastro de serviço via modal em /services (Versão Refatorada)
 *
 * Este teste demonstra o uso dos novos helpers e Page Objects:
 * - Page Object para encapsular interações
 * - Factory para gerar dados únicos
 * - Assertions customizadas
 * - Helpers de navegação
 *
 * Premissas:
 * - Usuário autenticado via ensureAuthenticated usando role demo (admin por padrão)
 * - Existe business/membership válido no contexto do usuário demo
 * - Usuário demo já deve existir (criado por UsersDemoSeeder)
 */
test.describe('Serviços - cadastro via modal (Refatorado)', () => {
  test('deve cadastrar um serviço pelo modal em /services', async ({ page }) => {
    // Garantir autenticação usando role demo (admin por padrão)
    await ensureAuthenticated(page, {
      role: 'admin', // Admin tem permissões para criar serviços
    });

    // Criar instância do Page Object
    const servicesPage = new ServicesPage(page);
    
    // Navegar para página de serviços (usa helper de navegação)
    await servicesPage.goto();

    // Criar serviço usando Page Object (abre modal, preenche e salva)
    const serviceName = await servicesPage.createService({
      duration: 30,
      price: 10000, // R$ 100,00 em centavos
      minSessions: 1,
      maxSessions: 1,
    });

    // Verificar que serviço foi criado (usando assertion customizada)
    await servicesPage.expectServiceInList(serviceName);
    
    // Verificar que modal foi fechado
    await servicesPage.expectModalClosed();
  });

  test('deve validar campos obrigatórios no formulário', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });

    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();

    // Abrir modal
    await servicesPage.openCreateModal();

    // Tentar salvar sem preencher campos
    await servicesPage.submit();

    // Verificar que modal ainda está aberto (validação impediu fechamento)
    await servicesPage.expectModalOpen();
  });

  test('deve cancelar criação de serviço', async ({ page }) => {
    await ensureAuthenticated(page, { role: 'admin' });

    const servicesPage = new ServicesPage(page);
    await servicesPage.goto();

    // Abrir modal
    await servicesPage.openCreateModal();

    // Preencher alguns campos
    await servicesPage.fillName('Serviço Teste');

    // Cancelar
    await servicesPage.cancel();

    // Verificar que modal foi fechado
    await servicesPage.expectModalClosed();
  });
});

