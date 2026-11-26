
const { setWorldConstructor } = require('@cucumber/cucumber');

class CustomWorld {
    constructor({ attach, log }) {
        this.attach = attach;
        this.log = log;

        this.browser = null;
        this.context = null;
        this.page = null;
    }
}

setWorldConstructor(CustomWorld);
