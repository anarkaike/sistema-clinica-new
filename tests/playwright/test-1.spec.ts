import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:8000/dashboard?changelog=open&changelog_expanded=1.0.0');
});
