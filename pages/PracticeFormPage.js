
class PracticeFormPage {
    constructor(page) {
        this.page = page;

        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email = page.locator('#userEmail');
        this.mobile = page.locator('#userNumber');
        this.dob = page.locator('#dateOfBirthInput');
        this.subject = page.locator('#subjectsInput');
        this.address = page.locator('#currentAddress');
        this.submitButton = page.locator('#submit');

        this.successMessage = page.locator(
            '#example-modal-sizes-title-lg'
        );
    }

    async openForm() {
        await this.page.goto(
            'https://demoqa.com/automation-practice-form'
        );
    }

    async fillStudentDetails(data) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.mobile.fill(data.mobile);
    }

    async selectGender() {
    const maleRadio = this.page.locator(
        'label[for="gender-radio-1"]'
    );

    await maleRadio.scrollIntoViewIfNeeded();

    await maleRadio.click({ force: true });
}

    async selectHobby() {
    const sportsHobby = this.page.locator(
        'label[for="hobbies-checkbox-1"]'
    );

    await sportsHobby.scrollIntoViewIfNeeded();

    await sportsHobby.click({ force: true });
}

    
async selectDateOfBirth(date) {
    const day = String(date.getDate()).padStart(3, '0');

    const month = date.toLocaleString('en-US', {
        month: 'long'
    });

    const year = String(date.getFullYear());

    await this.dob.click();

    await this.page.locator(
        '.react-datepicker__month-select'
    ).selectOption({ label: month });

    await this.page.locator(
        '.react-datepicker__year-select'
    ).selectOption(year);

    const dayLocator = this.page.locator(
        `.react-datepicker__day--${day}:not(.react-datepicker__day--outside-month)`
    );

    await dayLocator.click();
}


    async enterSubject() {
        await this.subject.fill('Maths');
        await this.subject.press('Enter');
    }

    async enterAddress() {
        await this.address.fill('123 Test Street, Kannur');
    }

    async selectStateAndCity() {
        await this.page.locator('#state').click();
        await this.page.getByText('NCR', {
            exact: true
        }).click();

        await this.page.locator('#city').click();
        await this.page.getByText('Delhi', {
            exact: true
        }).click();
    }

    async submitForm() {
        await this.submitButton.click();
    }
}

module.exports = { PracticeFormPage };
