
const { expect } = require('@playwright/test');

class RegistrationPage {
    constructor(page) {
        this.page = page;

        this.registerLink = page.getByRole('link', { name: 'Register' });
        this.maleGender = page.locator('#gender-male');
        this.femaleGender = page.locator('#gender-female');

        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');

        this.registerButton = page.locator('#register-button');
        this.successMessage = page.locator('.result');
    }

    async navigate() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async openRegistration() {
        await this.registerLink.click();
    }

    async selectGender(gender) {
        if (gender.toLowerCase() === 'male') {
            await this.maleGender.check();
        } else {
            await this.femaleGender.check();
        }
    }

    async enterRegistrationDetails(data) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.password);
    }

    async submitRegistration() {
        await this.registerButton.click();
    }

    async verifySuccess() {
        await expect(this.successMessage).toContainText('Your registration completed');
    }
}

module.exports = { RegistrationPage };
