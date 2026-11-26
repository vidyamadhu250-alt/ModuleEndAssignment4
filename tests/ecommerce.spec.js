
const { test, expect } = require('@playwright/test');

const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Verify product details and complete guest checkout', async ({ page }) => {

    // Create page objects
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // STEP 1: Open website
    await homePage.openWebsite();

    await expect(homePage.searchBox).toBeVisible();

    // STEP 2: Search product
    await homePage.searchProduct('Skinsheen Bronzer');

    // STEP 3: Verify product details
    await expect(productPage.productName).toHaveText('Skinsheen Bronzer Stick');
    await expect(productPage.productPrice).toHaveText('$29.50');

    // STEP 4: Set quantity and add to cart
    await productPage.setQuantity(2);
    await productPage.addToCart();

    // STEP 5: Open cart
    await cartPage.openCart();
    await cartPage.verifyCartPage();

    // STEP 6: Verify cart details
    await expect(cartPage.productName).toHaveText('Skinsheen Bronzer Stick');
    await expect(cartPage.quantityInput).toHaveValue('2');
    await expect(cartPage.subtotal).toHaveText('$59.00');
    await expect(cartPage.total).toHaveText('$61.00');

    // STEP 7: Proceed to checkout
    await cartPage.proceedToCheckout();

    // STEP 8: Select guest checkout
    await checkoutPage.selectGuestCheckout();

    await expect(page).toHaveURL(/checkout\/guest_step_1/);

    // STEP 9: Fill customer details
    await checkoutPage.fillCustomerDetails();

    // Verify customer details were entered
    await expect(checkoutPage.firstName).toHaveValue('Test');
    await expect(checkoutPage.lastName).toHaveValue('User');
    await expect(checkoutPage.email).toHaveValue('testuser123@example.com');
    await expect(checkoutPage.city).toHaveValue('Kannur');

    // STEP 10: Continue to checkout confirmation
    await checkoutPage.continueToShipping();

    await expect(page).toHaveURL(/checkout\/guest_step_3/);

    // STEP 11: Verify checkout confirmation
    await checkoutPage.verifyOrderConfirmation();

    const orderSummary = await checkoutPage.getOrderSummary();

    await expect(checkoutPage.confirmationHeading).toBeVisible();

    expect(orderSummary).toContain('Skinsheen Bronzer Stick');
    expect(orderSummary).toContain('Flat Shipping Rate');
    expect(orderSummary).toContain('Cash On Delivery');
    expect(orderSummary).toContain('$59.00');
    expect(orderSummary).toContain('$61.00');

    // STEP 12: Confirm practice order
    await checkoutPage.confirmOrder();

    // STEP 13: Verify final order confirmation
    await expect(page).toHaveURL(/checkout\/success/);

    await expect(page.locator('body')).toContainText(
        /Your Order Has Been Processed|Your order has been processed|Thank you/i
    );

});
