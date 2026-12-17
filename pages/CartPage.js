
class CartPage {

    constructor(page) {
        this.page = page;

        this.cartTitle = page.locator('.title');
        this.cartItem = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
    }

    async verifyCartPage() {
        await this.cartTitle.waitFor();
    }

    async verifyProductInCart() {
        await this.cartItem.waitFor();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };
