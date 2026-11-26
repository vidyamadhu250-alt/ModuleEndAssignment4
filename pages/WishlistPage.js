const { expect } = require('@playwright/test');

class WishlistPage {
    constructor(page) {
        this.page = page;

        this.booksLink = page.getByRole('link', {
            name: 'Books'
        }).first();

        this.bookProducts = page.locator('.product-item');

        this.productTitle = page.locator('.product-name h1');

        this.wishlistLink = page.locator(
            '.header-links a.ico-wishlist'
        );

        this.wishlistButton = page.locator(
            'input.add-to-wishlist-button'
        );

        this.wishlistContent = page.locator('.wishlist-content');
    }

    // Navigate to Books category
    async navigateToBooks() {
        await this.booksLink.click();
    }

    // Select Health Book
    async selectFirstBook() {
        console.log('Selecting Health Book...');

        const book = this.bookProducts.filter({
            hasText: 'Health Book'
        }).first();

        await expect(book).toBeVisible();

        const bookName = await book
            .locator('.product-title')
            .innerText();

        console.log('Selected book:', bookName);

        await book.locator('.product-title a').click();

        await expect(this.productTitle)
            .toContainText(bookName);

        return bookName;
    }

    // Add selected product to wishlist using actual button
    async addToWishlist() {
        console.log('Adding product to wishlist...');

        // Locate actual Add to wishlist button
        await expect(this.wishlistButton).toBeVisible();

        // Get product ID from wishlist button
        const productId = await this.wishlistButton
            .getAttribute('data-productid');

        if (!productId) {
            throw new Error('Product ID not found');
        }

        console.log('Product ID:', productId);

        // Wait for AJAX response before clicking
        const responsePromise = this.page.waitForResponse(
            response =>
                response.url().includes(
                    `/addproducttocart/details/${productId}/2`
                ),
            { timeout: 15000 }
        );

        // Click the actual wishlist button
        await this.wishlistButton.click();

        const response = await responsePromise;

        console.log('AJAX STATUS:', response.status());

        const result = await response.json();

        console.log('AJAX RESPONSE:', result);

        // Validate application response
        if (!result.success) {
            throw new Error(
                `Unable to add product to wishlist: ${
                    Array.isArray(result.message)
                        ? result.message.join(', ')
                        : result.message
                }`
            );
        }

        console.log('Product added to wishlist successfully!');
    }

    // Open wishlist page
    async openWishlist() {
        console.log('Opening wishlist...');

        await this.wishlistLink.click();

        await expect(this.page)
            .toHaveURL(/wishlist/);
    }

    // Verify selected book is present
    async verifyWishlist(bookName) {
        console.log('Verifying wishlist...');

        await expect(this.page.locator('body'))
            .toContainText(bookName);

        console.log(
            `Wishlist verification successful: ${bookName}`
        );
    }
}

module.exports = { WishlistPage };