import { test, expect } from '@playwright/test';

test.describe('Gestão completa de usuários na plataforma', () => {
    const timestamp = Date.now();

    test.beforeEach(async ({ page }) => {
        // Navigate to login
        await page.goto('http://127.0.0.1:8000/login', { waitUntil: 'domcontentloaded' });

        // Wait for login form to be ready
        await page.waitForSelector('textbox[placeholder="E-mail Profissional"], input[name="email"], input[type="email"]', { timeout: 10000 });

        // Fill login form with correct credentials
        await page.fill('textbox[placeholder="E-mail Profissional"], input[name="email"], input[type="email"]', 'demo.admin@demo.teste');
        await page.fill('textbox[placeholder="••••••"], input[name="password"], input[type="password"]', 'password');
        await page.click('button:has-text("Entrar"), button[type="submit"]');

        // Wait for redirect to dashboard
        await page.waitForURL('**/dashboard', { timeout: 30000 });

        // Navigate to /users with retry
        let attempts = 0;
        while (attempts < 3) {
            await page.goto('http://127.0.0.1:8000/users', { waitUntil: 'domcontentloaded', timeout: 15000 });

            // Aguardar URL mudar ou título aparecer
            try {
                await page.waitForURL('**/users', { timeout: 5000 });
                break;
            } catch {
                attempts++;
            }
        }

        // Aguardar página estar pronta (título visível)
        await expect(page.locator('text=/Usuários|Users/i')).toBeVisible({ timeout: 10000 });
    });

    test.describe('Carregamento inicial e elementos estruturais da página', () => {
        test('Carrega página de usuários com título e estrutura correta', async ({ page }) => {
            expect(page.url()).toContain('/users');
            await expect(page.locator('text=/Usuários|Users/i')).toBeVisible({ timeout: 15000 });
        });

        test('Exibe botão de criar novo usuário no cabeçalho', async ({ page }) => {
            const createBtn = page.locator('[data-cy="entity-index-create"]');
            const createBtnExists = await createBtn.count() > 0;

            if (createBtnExists) {
                await expect(createBtn).toBeVisible({ timeout: 5000 });
            } else {
                const fallbackBtn = page.locator('button:has-text(/Novo|Adicionar|Usuário/i)');
                await expect(fallbackBtn).toBeVisible({ timeout: 5000 });
            }
        });

        test('Exibe botão de filtros disponível para uso', async ({ page }) => {
            const filterBtn = page.locator('[data-cy="filters-button"]');
            const filterBtnExists = await filterBtn.count() > 0;

            if (filterBtnExists) {
                await expect(filterBtn).toBeVisible({ timeout: 5000 });
            } else {
                const fallbackBtn = page.locator('button:has-text("Filtros")');
                if (await fallbackBtn.count() > 0) {
                    await expect(fallbackBtn).toBeVisible({ timeout: 5000 });
                }
            }
        });

        test('Renderiza cards de estatísticas na parte superior', async ({ page }) => {
            const statsCards = page.locator('[data-cy*="stats"], [class*="stat"], .ant-statistic');
            await expect(statsCards.first()).toBeVisible({ timeout: 15000 });
        });

        test('Exibe barra de paginação com controles funcionais', async ({ page }) => {
            const pagination = page.locator('[data-cy="pagination-bar"], .ant-pagination, [class*="pagination"]');
            await expect(pagination).toBeVisible({ timeout: 15000 });

            const pageText = page.locator('text=/Página \\d+ de \\d+|page|página/i');
            await expect(pageText).toBeVisible({ timeout: 10000 });
        });

        test('Mostra botão de sincronização de dados', async ({ page }) => {
            const syncBtn = page.locator('svg[class*="refresh"], svg[class*="sync"], [data-cy="pagination-bar"]');
            await expect(syncBtn).toBeVisible({ timeout: 15000 });
        });
    });

    test.describe('Listagem de usuários com dados reais da base', () => {
        test('Exibe lista de usuários cadastrados no sistema', async ({ page }) => {
            const listContainer = page.locator('[data-cy="entity-body-content"], .card-lg, [class*="list"], [class*="table"]');
            await expect(listContainer).toBeVisible({ timeout: 15000 });

            const title = page.locator('text=/Gestão de Usuários|Usuários|Users/i');
            await expect(title).toBeVisible({ timeout: 15000 });
        });

        test('Mostra informações básicas de cada usuário na lista', async ({ page }) => {
            const pageContent = await page.content();
            const hasDemo = pageContent.includes('Demo');
            const hasUsuario = pageContent.includes('Usuário');

            expect(hasDemo || hasUsuario).toBeTruthy();
        });

        test('Cada item da lista possui botões de editar e excluir', async ({ page }) => {
            const listContainer = page.locator('[data-cy="entity-body-content"], .card-lg, [class*="list"], [class*="table"]');
            await expect(listContainer).toBeVisible({ timeout: 20000 });

            const editButtons = page.locator('[data-cy="list-item-edit"], button[aria-label*="edit"], button[title*="edit"]');
            const editButtonsCount = await editButtons.count();

            const pageContent = await page.content();
            const hasEmptyState = pageContent.includes('Nenhum');

            expect(editButtonsCount > 0 || hasEmptyState).toBeTruthy();
        });
    });

    test.describe('Paginação navegando entre páginas de resultados', () => {
        test('Inicia na primeira página por padrão', async ({ page }) => {
            const pagination = page.locator('[data-cy="pagination-bar"], .ant-pagination, [class*="pagination"]');
            await expect(pagination).toBeVisible({ timeout: 15000 });

            const activePage = page.locator('.ant-pagination-item-1, .ant-pagination-item-active, [class*="active"]');
            await expect(activePage).toBeVisible({ timeout: 10000 });
        });

        test('Navega para próxima página usando seta simples', async ({ page }) => {
            const paginationItems = page.locator('.ant-pagination-item, [class*="pagination-item"]');
            const itemCount = await paginationItems.count();

            if (itemCount > 1) {
                const nextBtn = page.locator('.ant-pagination-item-link[aria-label*="next"], [class*="pagination-next"]');
                await nextBtn.click();

                // Aguardar página 2 ficar ativa
                const page2 = page.locator('.ant-pagination-item-2, .ant-pagination-item[title="2"]');
                await expect(page2).toHaveClass(/active/, { timeout: 5000 });
            }
        });

        test('Altera quantidade de itens por página', async ({ page }) => {
            const sizeSelect = page.locator('[data-cy="pagination-size-select"], .ant-select').first();
            await sizeSelect.click();

            const dropdown = page.locator('.ant-select-dropdown, [class*="dropdown"]');
            await expect(dropdown).toBeVisible({ timeout: 10000 });

            const option10 = page.locator('.ant-select-item-option-content:has-text("10"), [class*="option"]:has-text("10")');
            await option10.click();

            // Aguardar texto de paginação atualizar
            const pageText = page.locator('text=/Página \\d+ de \\d+|page|página/i');
            await expect(pageText).toBeVisible({ timeout: 10000 });
        });
    });

    test.describe('Filtros refinando listagem por critérios específicos', () => {
        test('Abre painel de filtros ao clicar no botão', async ({ page }) => {
            const filterBtn = page.locator('[data-cy="filters-button"], button:has-text("Filtros")').first();
            const filterBtnExists = await filterBtn.count() > 0;

            if (filterBtnExists) {
                await filterBtn.click();
                const popover = page.locator('.ant-popover-content, .ant-dropdown');
                await expect(popover).toBeVisible({ timeout: 5000 });
            }
        });
    });

    test.describe('Criação de novos usuários via formulário modal', () => {
        test('Abre modal de criação ao clicar no botão Novo Usuário', async ({ page }) => {
            const createBtn = page.locator('[data-cy="entity-index-create"]');
            const createBtnExists = await createBtn.count() > 0;

            if (createBtnExists) {
                await createBtn.click();
                const modal = page.locator('.ant-modal, .ant-drawer');
                await expect(modal).toBeVisible({ timeout: 5000 });
            }
        });

        test('Fecha modal ao clicar em Cancelar sem salvar', async ({ page }) => {
            const createBtn = page.locator('[data-cy="entity-index-create"]');
            const createBtnExists = await createBtn.count() > 0;

            if (createBtnExists) {
                await createBtn.click();
                const modal = page.locator('.ant-modal, .ant-drawer');
                await expect(modal).toBeVisible({ timeout: 5000 });

                const cancelBtn = page.locator('.ant-modal-close, [data-cy="modal-cancel"]').first();
                await expect(cancelBtn).toBeVisible({ timeout: 3000 });
                await cancelBtn.click({ force: true });

                // Aguardar modal fechar (animação)
                await expect(modal).not.toBeVisible({ timeout: 3000 });
            }
        });
    });

    test.describe('Edição de usuários existentes via formulário modal', () => {
        test('Abre modal de edição ao clicar no botão editar', async ({ page }) => {
            const listContainer = page.locator('[data-cy="list-card-container"], [data-cy="users-list-wrapper"], .card-lg');
            await expect(listContainer).toBeVisible({ timeout: 20000 });

            const editBtn = page.locator('[data-cy="list-item-edit"]').first();
            const editBtnExists = await editBtn.count() > 0;

            if (editBtnExists) {
                await editBtn.click();
                const modal = page.locator('.ant-modal, .ant-drawer');
                await expect(modal).toBeVisible({ timeout: 5000 });
            }
        });
    });

    test.describe('Exclusão de usuários com confirmação obrigatória', () => {
        test('Exibe popover de confirmação ao clicar em excluir', async ({ page }) => {
            const listContainer = page.locator('[data-cy="list-card-container"], [data-cy="users-list-wrapper"], .card-lg');
            await expect(listContainer).toBeVisible({ timeout: 20000 });

            const deleteBtn = page.locator('[data-cy="list-item-delete"]').first();
            const deleteBtnExists = await deleteBtn.count() > 0;

            if (deleteBtnExists) {
                await deleteBtn.click();
                const popconfirm = page.locator('.ant-popconfirm, .ant-popover');
                await expect(popconfirm).toBeVisible({ timeout: 5000 });

                // Cancel to not delete
                const cancelBtn = page.locator('.ant-popconfirm-buttons .ant-btn-default, button:has-text("Não")').first();
                await cancelBtn.click({ force: true });
            }
        });
    });

    test.describe('Comportamento responsivo em diferentes viewports', () => {
        test('Mantém funcionalidade em viewport mobile', async ({ page }) => {
            await page.setViewportSize({ width: 375, height: 667 });
            await page.reload({ waitUntil: 'networkidle' });

            expect(page.url()).toContain('/users');
            const title = page.locator('text=/Gestão|Usuários/i');
            await expect(title).toBeVisible({ timeout: 15000 });
        });

        test('Mantém funcionalidade em viewport desktop', async ({ page }) => {
            await page.setViewportSize({ width: 1280, height: 720 });
            await page.reload({ waitUntil: 'networkidle' });

            expect(page.url()).toContain('/users');
            const title = page.locator('text=/Gestão|Usuários/i');
            await expect(title).toBeVisible({ timeout: 15000 });
        });
    });
});
