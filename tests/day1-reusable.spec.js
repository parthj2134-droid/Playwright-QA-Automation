
const { test, expect } = require('@playwright/test');

// Import reusable login function
const { login } = require('../utils/loginHelper');

test('Reusable Login - Standard User', async ({ page }) => {

    await page.goto('/');

    // Call reusable function
    await login(page, 'standard_user', 'secret_sauce');

    // Verify successful login
    await expect(page.locator('.title')).toHaveText('Products');

});

test('Reusable Login - Locked Out User', async ({ page }) => {

    await page.goto('/');

    // Same function with different credentials
    await login(page, 'locked_out_user', 'secret_sauce');

    // Verify error message
    await expect(page.locator('[data-test="error"]')).toBeVisible();

});
