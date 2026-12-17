
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

// Test 1: Successful Login
test('POM Login Test', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page.getByText('Products')).toBeVisible();

    await expect(page.locator('.title')).toHaveText('Products');

    await expect(page.locator('.shopping_cart_link')).toBeVisible();

});

// Test 2: Locked Out User
test('Locked Out User Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(
        page.getByText('Epic sadface: Sorry, this user has been locked out.')
    ).toBeVisible();

});







