
const { Given, When, Then } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');
const { LoginPage } = require('../pages/LoginPage');

let loginPage;
let userData;

Given('I open the Demo Web Shop login page', async function () {
    loginPage = new LoginPage(this.page);
    await loginPage.navigate();
});

When('I click on the Login link', async function () {
    await loginPage.openLogin();
});

When('I enter valid login credentials', async function () {
    userData = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, '../test-data/user.json'),
            'utf8'
        )
    );

    await loginPage.enterCredentials(
        userData.email,
        userData.password
    );
});

When('I click the Login button', async function () {
    await loginPage.submitLogin();
});

Then('I should see successful login', async function () {
    await loginPage.verifyLogin();
});
