import { test, expect } from '@playwright/test';
import { authenticateAndWaitForDashboard } from '../utils';
import { ServicePackagesPage } from '../page-objects/ServicePackagesPage';

test.describe('Pacotes de Procedimentos - Modal e Interações', () => {
  let servicePackagesPage: ServicePackagesPage;

  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000); // Aumenta timeout para este arquivo
    servicePackagesPage = new ServicePackagesPage(page);
    await authenticateAndWaitForDashboard(page, { role: 'admin' });
    await servicePackagesPage.goto();
    await page.waitForLoadState('domcontentloaded');
  });

  test('deve abrir modal de criação ao clicar em Novo Pacote', async ({ page }) => {
    await servicePackagesPage.createButton.click();
    await servicePackagesPage.waitForModal();
    await expect(servicePackagesPage.nameInput).toBeVisible();
  });

  test('deve preencher formulário principal do pacote', async ({ page }) => {
    await servicePackagesPage.createButton.click();
    await servicePackagesPage.waitForModal();
    
    const packageName = `Pacote Teste ${Date.now()}`;
    await servicePackagesPage.nameInput.fill(packageName);
    await servicePackagesPage.totalPriceInput.fill('150.00');
    
    // Verifica se os campos foram preenchidos
    await expect(servicePackagesPage.nameInput).toHaveValue(packageName);
    
    // Verifica se o botão de salvar está habilitado (assumindo que apenas nome e preço são obrigatórios)
    // Nota: O botão de salvar do modal pode ter data-cy="modal-save"
    await expect(servicePackagesPage.saveButton).toBeEnabled();
  });

  test('deve validar adição de itens ao pacote', async ({ page }) => {
    await servicePackagesPage.createButton.click();
    await servicePackagesPage.waitForModal();
    
    // Tenta adicionar item sem selecionar serviço (deve estar desabilitado)
    await expect(servicePackagesPage.addItemButton).toBeDisabled();
    
    // Preenche preço e sessões
    await expect(servicePackagesPage.itemPriceInput).toBeVisible();
    await servicePackagesPage.itemPriceInput.fill('50.00');
    await servicePackagesPage.itemSessionsInput.fill('2');
    
    // Ainda deve estar desabilitado pois falta o serviço
    await expect(servicePackagesPage.addItemButton).toBeDisabled();
    
    // Verifica feedback visual de totais (se existir)
    // O formulário mostra "Total do item: R$ 100.00" quando preço > 0
    await expect(page.getByText('Total do item: R$ 100.00')).toBeVisible();
  });
  
  test('deve calcular total do item corretamente', async ({ page }) => {
    await servicePackagesPage.createButton.click();
    await servicePackagesPage.waitForModal();
    
    await expect(servicePackagesPage.itemPriceInput).toBeVisible();
    await servicePackagesPage.itemPriceInput.fill('120.50');
    await servicePackagesPage.itemSessionsInput.fill('3');
    
    // 120.50 * 3 = 361.50
    await expect(page.getByText('Total do item: R$ 361.50')).toBeVisible();
  });

});
