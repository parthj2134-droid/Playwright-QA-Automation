
const { test, expect } = require('@playwright/test');

test('POST API - Create New User', async ({ request }) => {

    // Send POST request
    const response = await request.post(
        'https://reqres.in/api/users',
        {
            data: {
                name: 'Monika',
                job: 'QA Automation Tester'
            },
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        }
    );

    // Verify status code
    expect(response.status()).toBe(201);

    // Read response body
    const responseBody = await response.json();

    // Verify response data
    expect(responseBody.name).toBe('Monika');

    expect(responseBody.job).toBe('QA Automation Tester');

    // Verify ID is generated
    expect(responseBody.id).toBeTruthy();

    console.log('Status Code:', response.status());
    console.log('Created User:', responseBody);

    console.log('POST API Test Passed!');
});
