# ModuleEndAssignment4 – Playwright Automation

## Project Overview

This project contains end-to-end automation testing using Playwright with JavaScript and Cucumber.

The project covers e-commerce workflows, student registration using Faker test data, and wishlist functionality using Cucumber BDD.

## Tech Stack

- JavaScript
- Playwright
- Playwright Test
- Cucumber (BDD)
- Faker.js
- Node.js
- VS Code

## Test Scenarios

### 1. E-commerce – Product Purchase
- Open the e-commerce application.
- Search for a product.
- Verify product details.
- Add the product to the cart.
- Update the product quantity.
- Complete guest checkout.
- Verify the order confirmation.

### 2. Student Registration – Faker
- Generate random student details using Faker.
- Fill in the DemoQA student registration form.
- Select gender and hobbies.
- Enter date of birth, subject, and address.
- Select state and city.
- Submit the form.
- Verify successful registration and submitted details.

### 3. Wishlist – Cucumber BDD
- Select a book from the application.
- Add the selected book to the wishlist.
- Verify that the product is added successfully.
- Open the wishlist.
- Verify the selected book is displayed.



## Running Tests

### Run E-commerce Test

```bash
npx playwright test tests/ecommerce.spec.js --project=chromium
```

### Run Faker Registration Test

```bash
npx playwright test tests/fakerForm.spec.js --project=chromium
```

### Run All Playwright Tests

```bash
npx playwright test --project=chromium
```

### Run Cucumber Wishlist Test

```bash
npx cucumber-js --name "Verify adding a product to wishlist"
```

## Test Reports

Generate and view the Playwright HTML report:

```bash
npx playwright show-report
```

## Key Concepts Implemented

- Page Object Model (POM)
- Reusable page methods
- Locators and assertions
- Faker-generated test data
- Form handling and dropdown selection
- End-to-end testing
- Cucumber BDD and step definitions
- Wishlist verification

## Author

**Vidya**


Playwright Automation – Part Assignment 6

Project Overview

This repository contains Playwright automation testing assignments covering web application testing, API testing, test data generation, Page Object Model (POM), and BDD using Cucumber.

POST Booking API automation 
Dynamic test data using Faker 
Date handling using Luxon 
API response validation 
Command to run the test: npx playwright test tests/apiPost.spec.js --project=chromium