
class HomePage {
    constructor(page) {
        this.page = page;
        this.searchBox = page.locator('#filter_keyword');
    }

    async openWebsite() {
        await this.page.goto('https://automationteststore.com/');
    }

    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter');
    }
}

module.exports = { HomePage };
