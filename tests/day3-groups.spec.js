
const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Login Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('Verify Login Page Title', async ({ page }) => {
        await expect(page).toHaveTitle('Swag Labs');
    });

    test('Verify Username Field', async ({ page }) => {
        await expect(page.locator('#user-name')).toBeVisible();
    });

    test('Verify Login Button', async ({ page }) => {
        await expect(page.locator('#login-button')).toBeVisible();
    });

});
