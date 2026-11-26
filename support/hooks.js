
const { Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

// Increase Cucumber timeout to 30 seconds
setDefaultTimeout(30000);

Before(async function () {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function ({ result }) {
    if (result.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({ fullPage: true });
        await this.attach(screenshot, 'image/png');
    }

    if (this.browser) {
        await this.browser.close();
    }
});
