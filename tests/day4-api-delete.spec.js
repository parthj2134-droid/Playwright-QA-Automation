
const { test, expect } = require('@playwright/test');

test('DELETE API - Delete User', async ({ request }) => {

    // Send DELETE request
    const response = await request.delete(
        'https://reqres.in/api/users/2',
        {
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        }
    );

    // Verify status code
    expect(response.status()).toBe(204);

    // Verify response is successful
    expect(response.ok()).toBeTruthy();

    // Verify response body is empty
    const responseBody = await response.text();
    expect(responseBody).toBe('');

    console.log('Status Code:', response.status());
    console.log('User Deleted Successfully!');

});
