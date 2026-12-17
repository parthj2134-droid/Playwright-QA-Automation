
const { test, expect } = require('../fixtures/pageFixtures');

const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test('Complete POM E2E Shopping Test', async ({
    page,
    loginPage,
    productsPage
}) => {

    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    console.log('STEP 1: Opening Login Page');
    await loginPage.open();

    console.log('STEP 2: Login');
    await loginPage.login(
        process.env.SAUCE_USERNAME,
        process.env.SAUCE_PASSWORD
    );

    console.log('STEP 3: Verify Products');
    await expect(productsPage.productTitle).toBeVisible();

    console.log('STEP 4: Add Product');
    await productsPage.addProductToCart();

    console.log('STEP 5: Open Cart');
    await productsPage.openCart();

    console.log('STEP 6: Verify Cart');
    await expect(cart.productName).toBeVisible();

    console.log('STEP 7: Checkout');
    await cart.checkout();

    console.log('STEP 8: Fill Customer Details');
    await checkout.fillDetails(
        'Monika',
        'Patel',
        '395001'
    );

    console.log('STEP 9: Continue Checkout');
    await checkout.continueCheckout();

    console.log('STEP 10: Finish Order');
    await checkout.finishOrder();

    console.log('STEP 11: Verify Success');
    await expect(checkout.successMessage).toBeVisible();

    console.log('ORDER COMPLETED SUCCESSFULLY');

});
