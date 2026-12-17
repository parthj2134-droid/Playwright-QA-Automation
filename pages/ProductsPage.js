
class ProductsPage {

    constructor(page) {
        this.page = page;

        this.productsTitle = page.locator('.title');
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async verifyProductsPage() {
        await this.productsTitle.waitFor();
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }

    async openCart() {
        await this.cartIcon.click();
    }
}

module.exports = { ProductsPage };
