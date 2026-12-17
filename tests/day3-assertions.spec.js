
const { test, expect } = require('@playwright/test');

test('Playwright Assertions Practical', async ({ page }) => {

    // Open Website
    await page.goto('https://www.saucedemo.com/');

    // 1. Verify Page Title
    await expect(page).toHaveTitle('Swag Labs');

    // 2. Verify URL
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // 3. Verify Username Field
    await expect(page.locator('#user-name')).toBeVisible();

    // 4. Verify Login Button Enabled
    await expect(page.locator('#login-button')).toBeEnabled();

    // 5. Enter Username
    await page.locator('#user-name').fill('standard_user');

    // 6. Verify Input Value
    await expect(page.locator('#user-name'))
        .toHaveValue('standard_user');

    // 7. Enter Password
    await page.locator('#password').fill('secret_sauce');

    // 8. Click Login
    await page.locator('#login-button').click();

    // 9. Verify Products Page
    await expect(page.locator('.inventory_list')).toBeVisible();

    // 10. Verify Product Count
    await expect(page.locator('.inventory_item')).toHaveCount(6);

    // 11. Verify First Product
    await expect(page.locator('.inventory_item_name').first())
        .toHaveText('Sauce Labs Backpack');

    // 12. Verify Product Price
    await expect(page.locator('.inventory_item_price').first())
        .toHaveText('$29.99');

    console.log('All Assertions Passed!');

});
