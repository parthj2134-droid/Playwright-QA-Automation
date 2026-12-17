
const { test, expect } = require('@playwright/test');

test.beforeAll(async () => {

    console.log('BEFORE ALL: Test Suite Started');

});

test.beforeEach(async ({ page }) => {

    console.log('BEFORE EACH: Opening Website');

    await page.goto('https://www.saucedemo.com/');

});

test.afterEach(async () => {

    console.log('AFTER EACH: Test Completed');

});

test.afterAll(async () => {

    console.log('AFTER ALL: Test Suite Completed');

});

test('Test 1 - Verify Login Page', async ({ page }) => {

    await expect(page.locator('#login-button')).toBeVisible();

});

test('Test 2 - Verify Username Field', async ({ page }) => {

    await expect(page.locator('#user-name')).toBeVisible();

});

test('Test 3 - Verify Password Field', async ({ page }) => {

    await expect(page.locator('#password')).toBeVisible();

});
