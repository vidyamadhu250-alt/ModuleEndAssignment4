
const fs = require('fs');
const path = require('path');
const { Given, When, Then } = require('@cucumber/cucumber');
const { RegistrationPage } = require('../pages/RegistrationPage');

let registrationPage;

Given('I navigate to the Demo Web Shop application', async function () {
    registrationPage = new RegistrationPage(this.page);
    await registrationPage.navigate();
});

When('I click on the Register link', async function () {
    await registrationPage.openRegistration();
});

When('I select gender', async function () {
    await registrationPage.selectGender('Male');
});

When('I enter registration details', async function () {
    const data = {
        firstName: 'Vidya',
        lastName: 'Tester',
        email: `vidya${Date.now()}@gmail.com`,
        password: 'Test@123'
    };

    fs.writeFileSync(
        path.join(__dirname, '../test-data/user.json'),
        JSON.stringify(data, null, 2)
    );

    await registrationPage.enterRegistrationDetails(data);
});

When('I click the Register button', async function () {
    await registrationPage.submitRegistration();
});

Then('I should see registration success message', async function () {
    await registrationPage.verifySuccess();
});
