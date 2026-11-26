
const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;

        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.loginButton = page.locator('input.login-button');
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
    }

    async navigate() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async openLogin() {
        await this.loginLink.click();
    }

    async enterCredentials(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
    }

    async submitLogin() {
        await this.loginButton.click();
    }

    async verifyLogin() {
        await expect(this.logoutLink).toBeVisible();
    }
}

module.exports = { LoginPage };
