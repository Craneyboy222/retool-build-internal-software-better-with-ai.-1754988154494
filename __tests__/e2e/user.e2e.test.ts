import { test, expect } from '@playwright/test';

test.describe('User Management Tests', () => {
  test('should create a new user', async ({ page }) => {
    await page.goto('/admin/users');
    await page.click('button#create-user');
    await page.fill('input[name="username"]', 'newUser');
    await page.fill('input[name="email"]', 'newuser@example.com');
    await page.click('button[type="submit"]');
    await expect(page.locator('table')).toContainText('newUser');
  });

  test('should delete a user', async ({ page }) => {
    await page.goto('/admin/users');
    await page.click('button#delete-user-1');
    await page.click('button#confirm-delete');
    await expect(page.locator('table')).not.toContainText('existingUser');
  });
});