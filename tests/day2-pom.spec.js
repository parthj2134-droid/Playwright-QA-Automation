

const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Complete Shopping Flow Using POM', async ({ page }) => {

    // STEP 1: Create Objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // STEP 2: Login
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    // STEP 3: Verify Products Page
    await productsPage.verifyProductsPage();

    // STEP 4: Add Product To Cart
    await productsPage.addProductToCart();

    // STEP 5: Open Cart
    await productsPage.openCart();

    // STEP 6: Verify Cart
    await cartPage.verifyCartPage();
    await cartPage.verifyProductInCart();

    // STEP 7: Checkout
    await cartPage.clickCheckout();

    // STEP 8: Fill Customer Details
    await checkoutPage.fillCustomerDetails(
        'Monika',
        'QA',
        '395006'
    );

    // STEP 9: Continue
    await checkoutPage.clickContinue();

    // STEP 10: Finish Order
    await checkoutPage.clickFinish();

    // STEP 11: Verify Success
    await checkoutPage.verifyOrderSuccess();

    await expect(checkoutPage.successMessage)
        .toHaveText('Thank you for your order!');

});
