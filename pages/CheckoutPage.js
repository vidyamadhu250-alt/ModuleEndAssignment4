
class CheckoutPage {
    constructor(page) {
        this.page = page;

        // Guest checkout
        this.guestCheckoutOption = page.getByRole('radio', {
            name: 'Guest Checkout'
        });

        this.continueButton = page.getByRole('button', {
            name: /Continue/
        });

        // Personal details
        this.firstName = page.locator('#guestFrm_firstname');
        this.lastName = page.locator('#guestFrm_lastname');
        this.email = page.locator('#guestFrm_email');
        this.telephone = page.locator('#guestFrm_telephone');

        // Address details
        this.address1 = page.locator('#guestFrm_address_1');
        this.city = page.locator('#guestFrm_city');
        this.region = page.locator('#guestFrm_zone_id');
        this.postcode = page.locator('#guestFrm_postcode');
        this.country = page.locator('#guestFrm_country_id');

        // Order confirmation
        this.confirmationHeading = page.getByRole('heading', {
            name: /CHECKOUT CONFIRMATION/i
        });

        this.confirmOrderButton = page.getByRole('button', {
            name: /Confirm Order/
        });
    }

    // Select guest checkout
    async selectGuestCheckout() {
        await this.guestCheckoutOption.check();
        await this.continueButton.click();
    }

    // Fill customer details
    async fillCustomerDetails() {
        await this.firstName.fill('Test');
        await this.lastName.fill('User');
        await this.email.fill('testuser123@example.com');
        await this.telephone.fill('9876543210');

        await this.address1.fill('123 Test Street');
        await this.city.fill('Kannur');

        await this.country.selectOption({
            label: 'India'
        });

        await this.region.selectOption({
            label: 'Kerala'
        });

        await this.postcode.fill('670001');
    }

    // Continue to next checkout step
    async continueToShipping() {
        await this.continueButton.click();
    }

    // Verify checkout confirmation
    async verifyOrderConfirmation() {
        await this.confirmationHeading.waitFor({
            state: 'visible'
        });
    }

    // Get order summary
    async getOrderSummary() {
        return await this.page.locator('body').innerText();
    }

    // Confirm order
    async confirmOrder() {
        await this.confirmOrderButton.click();
    }
}

module.exports = { CheckoutPage };
