
const BasePage = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    async open() {
        await this.navigate('https://www.saucedemo.com/');
    }

    async login(username, password) {

        await this.enterText(this.username, username);

        await this.enterText(this.password, password);

        await this.clickElement(this.loginButton);
    }
}

module.exports = { LoginPage };