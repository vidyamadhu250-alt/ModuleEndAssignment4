
const { faker } = require('@faker-js/faker');

// Generate random student details
const studentData = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),

    mobile:
        String(faker.number.int({ min: 6, max: 9 })) +
        faker.string.numeric(9),

    dateOfBirth: faker.date.birthdate({
        mode: 'age',
        min: 18,
        max: 25
    })
};

// Display generated data
console.log('Student Test Data:', studentData);

// Export data
module.exports = { studentData };
