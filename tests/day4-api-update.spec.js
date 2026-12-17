
const { test, expect } = require('@playwright/test');

const baseURL = 'https://reqres.in/api/users/2';

const headers = {
    'x-api-key': 'reqres-free-v1'
};

// PUT API
test('PUT API - Update Complete User', async ({ request }) => {

    const response = await request.put(baseURL, {
        headers,
        data: {
            name: 'Monika Sharma',
            job: 'Senior QA Engineer'
        }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.name).toBe('Monika Sharma');
    expect(responseBody.job).toBe('Senior QA Engineer');

    console.log('PUT Status:', response.status());
    console.log('PUT Response:', responseBody);
});

// PATCH API
test('PATCH API - Update User Job', async ({ request }) => {

    const response = await request.patch(baseURL, {
        headers,
        data: {
            job: 'Automation Engineer'
        }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.job).toBe('Automation Engineer');

    console.log('PATCH Status:', response.status());
    console.log('PATCH Response:', responseBody);
});
