
const { test, expect } = require('@playwright/test');

test('SauceDemo add product to cart', async ({ page }) => {

    // STEP 1: Open website
    await page.goto('https://www.saucedemo.com/');

    // STEP 2: Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // STEP 3: Verify Products page
    await expect(page.locator('.title')).toHaveText('Products');
    //  await page.waitForTimeout(3000);

    // STEP 4: Add product to cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    //  await page.waitForTimeout(3000);

    // STEP 5: Verify cart quantity
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
     // await page.waitForTimeout(3000);

    // STEP 6: Open Shopping Cart
    await page.locator('.shopping_cart_link').click();
   //   await page.waitForTimeout(3000);

    // STEP 7: Verify Cart page
    await expect(page.locator('.title')).toHaveText('Your Cart');
    //  await page.waitForTimeout(3000);

    // STEP 8: Verify product name
    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');
      //    await page.waitForTimeout(3000);

    // STEP 9: Verify Checkout button
    await expect(page.locator('#checkout')).toBeVisible();
  //  await page.waitForTimeout(3000);

    // STEP 10: Click Checkout
    await page.locator('#checkout').click();
     // await page.waitForTimeout(3000);

    // STEP 11: Verify Checkout Information page
    await expect(page.locator('.title'))
        .toHaveText('Checkout: Your Information');

        //  await page.waitForTimeout(1000);


    // STEP 12: Enter First Name
    await page.locator('#first-name').fill('Dev');

    // STEP 13: Enter Last Name
    await page.locator('#last-name').fill('Kumar');

    // STEP 14: Enter ZIP Code
    await page.locator('#postal-code').fill('395003');

    // STEP 15: Verify entered values
    await expect(page.locator('#first-name')).toHaveValue('Dev');

    await expect(page.locator('#last-name')).toHaveValue('Kumar');

    await expect(page.locator('#postal-code')).toHaveValue('395003');
   // await page.waitForTimeout(3000);

    // STEP 16: Click Continue button
    await page.locator('#continue').click();

    // STEP 17: Verify Checkout Overview page
    await expect(page.locator('.title'))
    .toHaveText('Checkout: Overview');

    await expect(page.locator('.inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.cart_quantity'))
    .toHaveText('1');

    await expect(page.locator('#finish')).toBeVisible();

    await page.locator('#finish').click();

    await expect(page.locator('.title'))
    .toHaveText('Checkout: Complete!');

    await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

    await expect(page.locator('.complete-text'))
    .toContainText('Your order has been dispatched');






});
