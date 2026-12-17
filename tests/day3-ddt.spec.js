
const { test, expect } = require('@playwright/test');

const users = require('../test-data/day3-users.json');

for (const user of users) {

    test(`Login Test - ${user.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill(user.username);

        await page.locator('#password').fill(user.password);

        await page.locator('#login-button').click();

        if (user.expected === 'success') {

            await expect(page.locator('.inventory_list'))
                .toBeVisible();

            console.log('Login Successful:', user.username);

        } else {

            await expect(page.locator('[data-test="error"]'))
                .toBeVisible();

            console.log('Login Failed:', user.username);

        }

    });

}
