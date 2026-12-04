
const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { DateTime } = require('luxon');

test('Verify POST booking API with dynamic data', async ({ request }) => {

    // Generate dynamic test data using Faker
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({ min: 100, max: 10000 });

    // Generate dynamic dates using Luxon
    const checkin = DateTime.now().toISODate();
    const checkout = DateTime.now().plus({ days: 1 }).toISODate();

    // Create dynamic request body
    const bookingData = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: true,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: 'super bowls'
    };

    console.log('Request Body:', bookingData);

    // Send POST API request
    const response = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: bookingData
        }
    );

    // Validate response status
    expect(response.status()).toBe(200);

    // Get response body
    const responseBody = await response.json();

    console.log('Response Body:', responseBody);

    // Validate generated data
    expect(responseBody.booking.firstname).toBe(firstName);
    expect(responseBody.booking.lastname).toBe(lastName);
    expect(responseBody.booking.totalprice).toBe(totalPrice);
    expect(responseBody.booking.depositpaid).toBe(true);
    expect(responseBody.booking.bookingdates.checkin).toBe(checkin);
    expect(responseBody.booking.bookingdates.checkout).toBe(checkout);

});
