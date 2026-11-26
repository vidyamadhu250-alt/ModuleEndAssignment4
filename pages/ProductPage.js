
class ProductPage {
    constructor(page) {
        this.page = page;

        this.productName = page.locator('h1');
        this.productPrice = page.locator('.productfilneprice');
        this.quantity = page.locator('#product_quantity');

        this.addToCartButton = page.getByRole('link', {
            name: 'Add to Cart'
        });
    }

    async getProductName() {
        return (await this.productName.textContent()).trim();
    }

    async getProductPrice() {
        return (await this.productPrice.textContent()).trim();
    }

    async setQuantity(quantity) {
        await this.quantity.fill(String(quantity));
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
}

module.exports = { ProductPage };
