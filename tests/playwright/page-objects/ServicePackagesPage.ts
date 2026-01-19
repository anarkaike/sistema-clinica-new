import { Page, Locator, expect } from '@playwright/test';
import { navigateTo } from '../utils/navigation';

export class ServicePackagesPage {
    constructor(private page: Page) {}

    async goto(): Promise<void> {
        await navigateTo(this.page, '/pacotes-de-procedimentos');
    }

    get createButton(): Locator {
        // EntityIndexPage usually has a create button with this data-cy
        return this.page.locator('[data-cy="entity-index-create"]');
    }

    get saveButton(): Locator {
        return this.page.locator('[data-cy="modal-save"]');
    }

    get cancelButton(): Locator {
        return this.page.locator('[data-cy="modal-cancel"]');
    }

    // Main Form Fields
    get nameInput(): Locator {
        return this.page.locator('[data-cy="service-package-form-name"] input');
    }

    get statusSelect(): Locator {
        return this.page.locator('[data-cy="service-package-form-status"] select'); // Or however the select is implemented
    }

    get totalPriceInput(): Locator {
        return this.page.locator('[data-cy="service-package-form-total-price"] input');
    }

    get discountInput(): Locator {
        return this.page.locator('[data-cy="service-package-form-discount"] input');
    }

    // Items Form Fields
    get serviceSelect(): Locator {
        // Assuming ServiceSelectWithAdd uses an input or a trigger
        return this.page.locator('[data-cy="service-package-items-service-select"] input, [data-cy="service-package-items-service-select"] .ant-select-selector');
    }

    get itemPriceInput(): Locator {
        return this.page.locator('[data-cy="service-package-items-price"] input');
    }

    get itemSessionsInput(): Locator {
        return this.page.locator('[data-cy="service-package-items-sessions"] input');
    }

    get addItemButton(): Locator {
        return this.page.locator('[data-cy="service-package-items-add-button"] button');
    }

    get itemsList(): Locator {
        return this.page.locator('[data-cy="service-package-items-list"]');
    }

    getItemRow(index: number): Locator {
        return this.page.locator(`[data-cy="service-package-item-${index}"]`);
    }

    getItemDeleteButton(index: number): Locator {
        return this.page.locator(`[data-cy="service-package-item-delete-${index}"]`);
    }

    // Tabs
    async switchToTab(tabName: 'main' | 'description' | 'items'): Promise<void> {
        // Assuming Collapse headers act as tabs or are always open
        // If it's an accordion/collapse, we might need to click the header if it's closed.
        // But ServicePackageForm has `v-model:activeKey="activeFormTab"` initialized to all open.
        // So we might not need to switch tabs explicitly if they are all expanded.
        // But if we do need to scroll or focus, we can just access the fields.
    }

    async createPackage(name: string, price: string): Promise<void> {
        await this.createButton.click();
        await this.nameInput.fill(name);
        await this.totalPriceInput.fill(price);
        // Status defaults to active usually
    }

    async addItem(serviceName: string, price: string, sessions: string): Promise<void> {
        // Interacting with service select might be tricky depending on implementation
        // Let's assume we can type and press enter or click an option
        await this.serviceSelect.click();
        await this.page.keyboard.type(serviceName);
        await this.page.waitForTimeout(500); // Wait for search
        await this.page.keyboard.press('Enter'); // Select first match

        await this.itemPriceInput.fill(price);
        await this.itemSessionsInput.fill(sessions);
        await this.addItemButton.click();
    }

    async save(): Promise<void> {
        const responsePromise = this.page.waitForResponse(response => 
            response.url().includes('/api/service-packages') && 
            (response.status() === 200 || response.status() === 201)
        );
        await this.saveButton.click();
        await responsePromise;
    }

    async waitForModal(): Promise<void> {
        await expect(this.saveButton).toBeVisible();
    }
}
