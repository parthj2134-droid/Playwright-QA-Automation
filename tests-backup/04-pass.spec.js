const { test, expect } = require('@playwright/test');

test('Login should fail with invalid password', async ({ page }) => {

    // Open website
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter wrong password
    await page.locator('#password').fill('wrong_password');

    // Click Login
    await page.locator('#login-button').click();

    // Verify error message
  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Epic sadface: Username and password do not match any user in this service');

});