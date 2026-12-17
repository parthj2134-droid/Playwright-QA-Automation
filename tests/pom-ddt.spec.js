
const { test, expect } = require('../fixtures/pageFixtures');

const users = require('../test-data/users.json');

test.describe('Login Data Driven Testing', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test.afterEach(async () => {
    console.log('Test Completed');
  });

  for (const user of users) {

    test(`Login Test - ${user.username}`, async ({ page, loginPage }) => {

      await loginPage.login(user.username, user.password);

      const errorMessage = page.locator('[data-test="error"]');

      if (user.expected === 'success') {

        await expect(page.getByText('Products')).toBeVisible();

      } 
      else if (user.expected === 'locked') {

        await expect(errorMessage).toContainText(
          'Sorry, this user has been locked out.'
        );

      } 
      else if (user.expected === 'error') {

        await expect(errorMessage).toContainText(
          'Username and password do not match any user in this service'
        );

      }

    });

  }

});
