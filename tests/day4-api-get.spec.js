
const { test, expect } = require('@playwright/test');

test('API GET Request - Verify User Details', async ({ request }) => {

    // Send GET request
    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    // Verify status code
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseBody = await response.json();

    // Verify response data
    expect(responseBody.id).toBe(1);

    expect(responseBody.name).toBe('Leanne Graham');

    expect(responseBody.username).toBe('Bret');

    console.log('Status Code:', response.status());

    console.log('User Details:', responseBody);

    console.log('GET API Test Passed!');
});
