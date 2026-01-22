import { test, expect } from '@playwright/test';
import { authenticateAndWaitForDashboard } from '../utils';

test.describe('Filtros de usuários', () => {
    test.beforeEach(async ({ page }) => {
        await authenticateAndWaitForDashboard(page, { role: 'admin' });
        await page.goto('/users', { waitUntil: 'networkidle' });
    });

    test('Deve exibir as opções de status corretamente no filtro', async ({ page }) => {
        // Encontrar e clicar no botão de filtros
        // O botão geralmente tem um texto "Filtros" ou ícone
        const filtersButton = page.getByRole('button', { name: /Filtros/i });
        await expect(filtersButton).toBeVisible();
        await filtersButton.click();

        // Aguardar o painel abrir
        const filtersPanel = page.locator('[data-cy="filters-panel"]');
        await expect(filtersPanel).toBeVisible();

        // Clicar na categoria "Status" (pode já estar selecionada, mas garantimos)
        const statusCategory = page.getByRole('button', { name: /Status/i });
        await expect(statusCategory).toBeVisible();
        await statusCategory.click();

        // Verificar se as opções aparecem
        // As opções vêm do seeder: Ativo, Inativo, Bloqueado, Suspenso
        const activeOption = page.locator('button').filter({ hasText: 'Ativo' });
        const inactiveOption = page.locator('button').filter({ hasText: 'Inativo' });

        await expect(activeOption).toBeVisible();
        await expect(inactiveOption).toBeVisible();

        // Verificar se é possível selecionar múltiplus itens (mudança recente)
        await activeOption.click();
        await inactiveOption.click();

        // Verificar indicadores visual de seleção (checkbox ou cor de fundo/borda)
        // O componente usa uma bolinha ou quadrado preenchido
        // Vamos verificar se o count aumentou na categoria ou se o visual mudou
        // Mas o principal pedido foi "valores dos status esteja aparecendo"

        // Opcional: Verificar se existe o texto "Bloqueado" e "Suspenso"
        await expect(page.locator('button').filter({ hasText: 'Bloqueado' })).toBeVisible();
        await expect(page.locator('button').filter({ hasText: 'Suspenso' })).toBeVisible();
    });
});
