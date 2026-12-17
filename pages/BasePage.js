
class BasePage {

    constructor(page) {
        this.page = page;
    }

    // Open URL
    async navigate(url) {
        await this.page.goto(url);
    }

    // Click element
    async clickElement(locator) {
        await locator.click();
    }

    // Enter text
    async enterText(locator, text) {
        await locator.fill(text);
    }

    // Verify element visible
    async verifyVisible(locator) {
        await locator.isVisible();
    }

}

module.exports = BasePage;
