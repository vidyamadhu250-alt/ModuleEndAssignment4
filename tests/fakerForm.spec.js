
const { test, expect } = require('@playwright/test');

const { studentData } = require('../utils/testData');
const { PracticeFormPage } = require('../pages/PracticeFormPage');

test('Verify student registration using Faker data', async ({ page }) => {

    const practiceForm = new PracticeFormPage(page);

    // Step 1: Open the form
    await practiceForm.openForm();

    // Step 2: Enter student details
    await practiceForm.fillStudentDetails(studentData);

    // Step 3: Select gender and hobbies
    await practiceForm.selectGender();
    await practiceForm.selectHobby();

    // Step 4: Select date of birth
    await practiceForm.selectDateOfBirth(studentData.dateOfBirth);

    // Step 5: Enter subject and address
    await practiceForm.enterSubject();
    await practiceForm.enterAddress();

    // Step 6: Select state and city
    await practiceForm.selectStateAndCity();

    // Step 7: Submit the form
    await practiceForm.submitForm();

    // Step 8: Verify successful submission
    await expect(practiceForm.successMessage)
        .toHaveText('Thanks for submitting the form');

    // Verify submitted details
    const result = page.locator('.table-responsive');

    await expect(result).toContainText(studentData.firstName);
    await expect(result).toContainText(studentData.lastName);
    await expect(result).toContainText(studentData.email);
    await expect(result).toContainText(studentData.mobile);

});
