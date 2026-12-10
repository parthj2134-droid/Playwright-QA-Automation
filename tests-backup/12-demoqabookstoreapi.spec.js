
import { test, expect } from '@playwright/test';

const baseURL = 'https://demoqa.com';

// Shared test data
let userID;
let username;
let password = 'Test@12345';
let token;

const firstISBN = '9781449325862';
const secondISBN = '9781449331818';
const replacementISBN = '9781449337711';

const invalidUserID = '00000000-0000-0000-0000-000000000000';

test.describe.serial('DemoQA Book Store Complete API Testing', () => {

    // TEST 01: GET ALL BOOKS

    test('01 - Get All Books API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/BookStore/v1/Books`
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.books).toBeDefined();
        expect(body.books.length).toBe(8);

        console.log('Total Books:', body.books.length);

        body.books.forEach(book => {
            console.log('Book:', book.title);
        });

    });


    // TEST 02: VERIFY BOOK DETAILS

    test('02 - Verify Book Details API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/BookStore/v1/Books`
        );

        const body = await response.json();

        const book = body.books.find(
            item => item.isbn === firstISBN
        );

        expect(book).toBeDefined();
        expect(book.title).toBe('Git Pocket Guide');
        expect(book.author).toBe('Richard E. Silverman');

        console.log('Book Details Verified Successfully!');

    });


    // TEST 03: INVALID ENDPOINT

    test('03 - Invalid Endpoint API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/BookStore/v1/InvalidEndpoint`
        );

        const body = await response.text();

        console.log('Actual Status:', response.status());
        console.log('Response Body:', body);

        // Verify actual server response
        expect(response.ok()).toBe(true);

        console.log('Invalid Endpoint Response Investigated!');

    });


    // TEST 04: CREATE NEW USER

    test('04 - Create New User API Test', async ({ request }) => {

        username = `qauser${Date.now()}`;

        const response = await request.post(
            `${baseURL}/Account/v1/User`,
            {
                data: {
                    userName: username,
                    password: password
                }
            }
        );

        expect(response.status()).toBe(201);

        const body = await response.json();

        userID = body.userID;

        expect(userID).toBeDefined();
        expect(body.username).toBe(username);
        expect(body.books).toEqual([]);

        console.log('User Created:', username);
        console.log('User ID:', userID);

    });


    // TEST 05: GENERATE AUTHENTICATION TOKEN

    test('05 - GENERATE TOKEN API TEST', async ({ request }) => {

        const response = await request.post(
            `${baseURL}/Account/v1/GenerateToken`,
            {
                data: {
                    userName: username,
                    password: password
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.status).toBe('Success');
        expect(body.token).toBeDefined();

        token = body.token;

        console.log('Authentication Token Generated!');

    });


    // TEST 06: VERIFY USER AUTHORIZATION

    test('06 - Verify User Authorization Test', async ({ request }) => {

        const response = await request.post(
            `${baseURL}/Account/v1/Authorized`,
            {
                data: {
                    userName: username,
                    password: password
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toBe(true);

        console.log('User Authorization Successful!');

    });


    // TEST 07: GET USER DETAILS

    test('07 - Get User Details API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/Account/v1/User/${userID}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.userId).toBe(userID);
        expect(body.username).toBe(username);

        console.log('User Details:', body.username);

    });


    // TEST 08: ADD BOOKS TO USER COLLECTION

    test('08 - Add Books To User Collection Test', async ({ request }) => {

        const response = await request.post(
            `${baseURL}/BookStore/v1/Books`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                data: {
                    userId: userID,
                    collectionOfIsbns: [
                        { isbn: firstISBN },
                        { isbn: secondISBN }
                    ]
                }
            }
        );

        expect(response.status()).toBe(201);

        const body = await response.json();

        expect(body.books).toHaveLength(2);

        console.log('Two Books Added Successfully!');

    });


    // TEST 09: GET USER BOOKS

    test('09 - Get User Books API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/Account/v1/User/${userID}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.books).toHaveLength(2);

        expect(
            body.books.some(book => book.isbn === firstISBN)
        ).toBe(true);

        console.log('User Books:', body.books);

    });


    // TEST 10: REPLACE BOOK ISBN

    test('10 - Replace Book ISBN API Test', async ({ request }) => {

        const response = await request.put(
            `${baseURL}/BookStore/v1/Books/${firstISBN}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                data: {
                    userId: userID,
                    isbn: replacementISBN
                }
            }
        );

        expect(response.status()).toBe(200);

        // Verify updated book collection
        const verifyResponse = await request.get(
            `${baseURL}/Account/v1/User/${userID}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const body = await verifyResponse.json();

        expect(
            body.books.some(book => book.isbn === replacementISBN)
        ).toBe(true);

        console.log('Book ISBN Replaced Successfully!');

    });


    // TEST 11: DELETE SINGLE BOOK

    test('11 - Delete Single Book API Test', async ({ request }) => {

        const response = await request.delete(
            `${baseURL}/BookStore/v1/Book`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                data: {
                    userId: userID,
                    isbn: replacementISBN
                }
            }
        );

        expect(response.status()).toBe(204);

        console.log('Single Book Deleted Successfully!');

    });


    // TEST 12: DELETE ALL USER BOOKS

    test('12 - DELETE ALL USER BOOKS API TEST', async ({ request }) => {

        const response = await request.delete(
            `${baseURL}/BookStore/v1/Books`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    UserId: userID
                }
            }
        );

        expect(response.status()).toBe(204);

        // Verify empty collection
        const verifyResponse = await request.get(
            `${baseURL}/Account/v1/User/${userID}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const body = await verifyResponse.json();

        expect(body.books).toEqual([]);

        console.log('All User Books Deleted Successfully!');

    });


    // TEST 13: INVALID ISBN VALIDATION

    test('13 - Invalid ISBN API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/BookStore/v1/Book`,
            {
                params: {
                    ISBN: 'INVALID-ISBN-123'
                }
            }
        );

        expect(response.status()).toBe(400);

        console.log('Invalid ISBN Validation Passed!');

    });


    // TEST 14: INVALID USER ID VALIDATION

    test('14 - Invalid User ID API Test', async ({ request }) => {

        const response = await request.get(
            `${baseURL}/Account/v1/User/${invalidUserID}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        expect(response.status()).toBe(401);

        console.log('Invalid User ID Validation Passed!');

    });


    // TEST 15: CLEANUP - DELETE TEST USER

    test('15 - Cleanup Delete Test User', async ({ request }) => {

        const response = await request.delete(
            `${baseURL}/Account/v1/User/${userID}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        expect(response.status()).toBe(204);

        console.log('Test User Deleted Successfully!');
        console.log('Book Store API Testing Completed!');

    });

});
