
class CartPage {
    constructor(page) {
        this.page = page;

        this.cartHeading = page.getByRole('heading', {
            name: /Shopping Cart/
        });

        this.productRow = page.getByRole('row').filter({
            has: page.getByRole('link', {
                name: 'Skinsheen Bronzer Stick'
            })
        });

        this.productName = this.productRow.getByRole('link', {
            name: 'Skinsheen Bronzer Stick'
        });

        this.quantityInput = this.productRow.getByRole('textbox');

        this.updateButton = page.getByRole('button', {
            name: /Update/
        });

        this.subtotal = page.getByRole('row').filter({
            has: page.getByText('Sub-Total:', { exact: true })
        }).locator('td').last();

        this.total = page.getByRole('row').filter({
            has: page.getByText('Total:', { exact: true })
        }).locator('td').last();

        this.checkoutButton = page.getByRole('link', {
            name: /Checkout/
        }).last();
    }

    async openCart() {
        await this.page.goto(
            'https://automationteststore.com/index.php?rt=checkout/cart'
        );
    }

    async verifyCartPage() {
        await this.cartHeading.waitFor({
            state: 'visible'
        });
    }

    async getCartProductName() {
        return (await this.productName.textContent()).trim();
    }

    async getQuantity() {
        return await this.quantityInput.inputValue();
    }

    async updateQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));
        await this.updateButton.click();
    }

    async getSubtotal() {
        return (await this.subtotal.textContent()).trim();
    }

    async getTotal() {
        return (await this.total.textContent()).trim();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = { CartPage };
