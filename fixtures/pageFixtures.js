
const { test: base } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');

const test = base.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    },

    productsPage: async ({ page }, use) => {

        const productsPage = new ProductsPage(page);

        await use(productsPage);
    }

});

module.exports = { test };
