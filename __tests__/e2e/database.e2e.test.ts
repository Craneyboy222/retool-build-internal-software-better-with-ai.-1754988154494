
import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('should navigate to the dashboard', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.click('text=Dashboard');
    await expect(page).toHaveURL('http://localhost:3000/dashboard');
  });

  test('should create a new tool using drag-and-drop', async ({ page }) => {
    await page.goto('http://localhost:3000/tool-builder');
    await page.dragAndDrop('#component-library .component', '#tool-canvas');
    await page.click('text=Save Tool');
    await expect(page.locator('.notification')).toHaveText('Tool saved successfully');
  });
});
