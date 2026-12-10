
import { test, expect } from '@playwright/test';

test('DemoQA Book Store Page Navigation Test', async ({ page }) => {

    // Step 1: Open Book Store page
    await page.goto('https://demoqa.com/books');

    // Step 2: Verify Book Store navigation link
    await expect(
        page.getByRole('link', { name: 'Book Store', exact: true })
    ).toBeVisible();

    // Step 3: Verify search box
    await expect(
        page.getByPlaceholder('Type to search')
    ).toBeVisible();

    // Step 4: Verify books table
    await expect(
        page.getByRole('table')
    ).toBeVisible();

    // Step 5: Verify total books
    await expect(
        page.getByRole('row')
    ).toHaveCount(9);

    console.log('Book Store Page Loaded Successfully!');
    console.log('Total Books: 8');

});







test('DemoQA Book Store - Books List Test', async ({ page }) => {

    // Step 1: Open Book Store
    await page.goto('https://demoqa.com/books');

    // Step 2: Locate table
    const bookTable = page.getByRole('table');

    // Step 3: Verify total 8 books
    const bookLinks = bookTable.getByRole('link');

    await expect(bookLinks).toHaveCount(8);

    // Step 4: Verify first book title
    await expect(
        bookTable.getByRole('link', {
            name: 'Git Pocket Guide'
        })
    ).toBeVisible();

    // Step 5: Verify first book author
    await expect(
        bookTable.getByText('Richard E. Silverman')
    ).toBeVisible();

    // Step 6: Verify last book title
    await expect(
        bookTable.getByRole('link', {
            name: 'Understanding ECMAScript 6'
        })
    ).toBeVisible();

    // Step 7: Get all book titles
    const bookTitles = await bookLinks.allTextContents();

    console.log('Total Books:', bookTitles.length);
    console.log('Available Books:', bookTitles);

    console.log('Books List Test Passed!');

});






test('DemoQA Book Store - Search Functionality Test', async ({ page }) => {

    await page.goto('https://demoqa.com/books');

    // Step 1: Locate search box
    const searchBox = page.getByPlaceholder('Type to search');

    // Step 2: Search for a book
    await searchBox.fill('JavaScript');

    // Step 3: Verify matching results
    const bookLinks = page.getByRole('table').getByRole('link');

    await expect(bookLinks).toHaveCount(4);

    // Step 4: Verify a matching book
    await expect(
        page.getByRole('link', {
            name: 'Learning JavaScript Design Patterns'
        })
    ).toBeVisible();

    console.log('JavaScript Search Results:', await bookLinks.allTextContents());

    // Step 5: Search for invalid book
    await searchBox.fill('XYZ123InvalidBook');

    // Step 6: Verify no results
    await expect(bookLinks).toHaveCount(0);

    console.log('Invalid Search Test Passed!');

});









test('Inspect Book Details DOM', async ({ page }) => {

    await page.goto('https://demoqa.com/books');

    await page.getByRole('link', {
        name: 'Git Pocket Guide'
    }).click();

    // Inspect book details page
    const details = await page.locator('.col-md-6').evaluateAll(elements =>
        elements.map(el => ({
            text: el.innerText,
            html: el.outerHTML.substring(0, 1500)
        }))
    );

    console.log('BOOK DETAILS DOM:', details);

});











test('DemoQA Book Store - Login Page UI Test', async ({ page }) => {

    // Step 1: Open Login page
    await page.goto('https://demoqa.com/login');

    // Step 2: Verify Username field
    await expect(
        page.getByPlaceholder('UserName')
    ).toBeVisible();

    // Step 3: Verify Password field
    await expect(
        page.getByPlaceholder('Password')
    ).toBeVisible();

    // Step 4: Verify Login button
    await expect(
        page.getByRole('button', { name: 'Login', exact: true })
    ).toBeVisible();

    // Step 5: Verify New User button
    await expect(
        page.getByRole('button', { name: 'New User' })
    ).toBeVisible();

    console.log('Login Page UI Test Passed!');

});






test('DemoQA Book Store - Empty Login Validation Test', async ({ page }) => {

    await page.goto('https://demoqa.com/login');

    const username = page.getByPlaceholder('UserName');
    const password = page.getByPlaceholder('Password');
    const loginButton = page.getByRole('button', {
        name: 'Login',
        exact: true
    });

    // Verify both fields are empty
    await expect(username).toHaveValue('');
    await expect(password).toHaveValue('');

    // Click Login without entering credentials
    await loginButton.click();

    // Verify user remains on Login page
    await expect(page).toHaveURL(/login/);

    // Verify input fields are still visible
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    console.log('Empty Login Validation Test Passed!');
});





test('DemoQA Book Store - Book Details Test', async ({ page }) => {

    await page.goto('https://demoqa.com/books');

    // Open Git Pocket Guide
    await page.getByRole('link', {
        name: 'Git Pocket Guide'
    }).click();

    // Verify ISBN
    await expect(page.locator('#ISBN-wrapper'))
        .toContainText('9781449325862');

    // Verify Title
    await expect(page.locator('#title-wrapper'))
        .toContainText('Git Pocket Guide');

    // Verify Subtitle
    await expect(page.locator('#subtitle-wrapper'))
        .toContainText('A Working Introduction');

    // Verify Author
    await expect(page.locator('#author-wrapper'))
        .toContainText('Richard E. Silverman');

    // Verify Publisher
    await expect(page.locator('#publisher-wrapper'))
        .toContainText("O'Reilly Media");

    console.log('Book Details Test Passed!');
});






test('DemoQA Book Store - Back To Book Store Test', async ({ page }) => {

    // Step 1: Open Book Store
    await page.goto('https://demoqa.com/books');

    // Step 2: Open a book
    await page.getByRole('link', {
        name: 'Git Pocket Guide'
    }).click();

    // Step 3: Verify book details page
    await expect(page.locator('#title-wrapper'))
        .toContainText('Git Pocket Guide');

    // Step 4: Click Back To Book Store
    await page.getByRole('button', {
        name: 'Back To Book Store'
    }).click();

    // Step 5: Verify we are back on books page
    await expect(page).toHaveURL(/books/);

    // Step 6: Verify books table is visible
    await expect(page.getByRole('table')).toBeVisible();

    console.log('Back To Book Store Test Passed!');
});








test('DemoQA Book Store - Invalid Login Test', async ({ page }) => {

    // Step 1: Open Login Page
    await page.goto('https://demoqa.com/login');

    // Step 2: Enter Wrong Username
    await page.getByPlaceholder('UserName').fill('wrong_user_123');

    // Step 3: Enter Wrong Password
    await page.getByPlaceholder('Password').fill('WrongPass@123');

    // Step 4: Click Login Button
    await page.getByRole('button', {
        name: 'Login',
        exact: true
    }).click();

    // Step 5: Verify Error Message
    await expect(page.locator('#name')).toBeVisible();

    await expect(page.locator('#name'))
        .toContainText('Invalid username or password!');

    console.log('Invalid Login Test Passed!');
});








test('DemoQA Book Store - Login Field Validation Test', async ({ page }) => {

    // Step 1: Open Login Page
    await page.goto('https://demoqa.com/login');

    // Step 2: Locate Username and Password
    const username = page.getByPlaceholder('UserName');
    const password = page.getByPlaceholder('Password');

    // Step 3: Enter test data
    await username.fill('qa_tester123');
    await password.fill('Test@12345');

    // Step 4: Verify entered values
    await expect(username).toHaveValue('qa_tester123');
    await expect(password).toHaveValue('Test@12345');

    // Step 5: Verify Login button
    await expect(
        page.getByRole('button', { name: 'Login', exact: true })
    ).toBeEnabled();

    console.log('Login Field Validation Test Passed!');
});








test('DemoQA Book Store - Password Masking Test', async ({ page }) => {

    // Step 1: Open Login Page
    await page.goto('https://demoqa.com/login');

    // Step 2: Locate Password Field
    const password = page.getByPlaceholder('Password');

    // Step 3: Enter Password
    await password.fill('Test@12345');

    // Step 4: Verify Password Field Type
    await expect(password).toHaveAttribute('type', 'password');

    // Step 5: Verify Password Value
    await expect(password).toHaveValue('Test@12345');

    console.log('Password Masking Test Passed!');
});





test('DemoQA Book Store - Login Page Refresh Test', async ({ page }) => {

    // Step 1: Open Login Page
    await page.goto('https://demoqa.com/login');

    // Step 2: Verify Login Page
    await expect(page.getByPlaceholder('UserName')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();

    // Step 3: Refresh Page
    await page.reload();

    // Step 4: Verify Page After Refresh
    await expect(page.getByPlaceholder('UserName')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();

    // Step 5: Verify Login Button
    await expect(
        page.getByRole('button', { name: 'Login', exact: true })
    ).toBeVisible();

    console.log('Login Page Refresh Test Passed!');
});

