
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const users = [
    {
        username: 'standard_user',
        password: 'secret_sauce',
        expected: 'success'
    },
    {
        username: 'locked_out_user',
        password: 'secret_sauce',
        expected: 'locked'
    },
    {
        username: 'problem_user',
        password: 'secret_sauce',
        expected: 'success'
    },
    {
        username: 'performance_glitch_user',
        password: 'secret_sauce',
        expected: 'success'
    }
];

for (const user of users) {

    test(`Login Test - ${user.username}`, async ({ page }) => {

        const login = new LoginPage(page);

        await login.open();

        await login.login(user.username, user.password);

        if (user.expected === 'success') {

            await expect(page.getByText('Products'))
                .toBeVisible();

        } else {

            await expect(page.locator('[data-test="error"]'))
                .toContainText('locked out');

        }

    });

}
