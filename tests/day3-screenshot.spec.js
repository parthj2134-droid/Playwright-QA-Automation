
const { test, expect } = require('@playwright/test');

test('Capture Screenshot Example', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.screenshot({
        path: 'screenshots/login-page.png',
        fullPage: true
    });

    await expect(page).toHaveTitle('Swag Labs');

    console.log('Screenshot Captured Successfully!');
});
