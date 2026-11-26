const { Given, When, Then } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

const { LoginPage } = require('../pages/LoginPage');
const { WishlistPage } = require('../pages/WishlistPage');

let loginPage;
let wishlistPage;
let bookName;

// Open Demo Web Shop
Given('I open the Demo Web Shop for wishlist', async function () {

    loginPage = new LoginPage(this.page);

    wishlistPage = new WishlistPage(this.page);

    await loginPage.navigate();

});

// Login with registered credentials
When('I login with registered credentials', async function () {

    const userData = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, '../test-data/user.json'),
            'utf8'
        )
    );

    await loginPage.openLogin();

    await loginPage.enterCredentials(
        userData.email,
        userData.password
    );

    await loginPage.submitLogin();

    await loginPage.verifyLogin();

});

// Navigate to Books category
When('I navigate to the Books category', async function () {

    await wishlistPage.navigateToBooks();

});

// Select book and add it to wishlist
When('I add a book to the wishlist', async function () {

    console.log('Selecting book...');

    bookName = await wishlistPage.selectFirstBook();

    console.log('Selected book:', bookName);

    console.log('Adding book to wishlist...');

    await wishlistPage.addToWishlist();

    console.log('Opening wishlist...');

    await wishlistPage.openWishlist();

    console.log('Wishlist opened successfully');

});

// Verify book in wishlist
Then('I should see the selected book in my wishlist', async function () {

    await wishlistPage.verifyWishlist(bookName);

    console.log('Wishlist verification successful!');

});