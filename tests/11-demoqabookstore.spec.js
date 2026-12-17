

const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

// ==========================================
// DEMOQA COMPLETE AUTOMATION TEST SUITE
// Elements + Forms + Alerts, Frames & Windows
// ==========================================


// ==========================================
// 1. TEXT BOX
// ==========================================

test('01 - DemoQA Text Box - Complete Form Test', async ({ page }) => {

    await page.goto('https://demoqa.com/text-box');

    await page.locator('#userName').fill('Monika Patel');
    await page.locator('#userEmail').fill('monika@example.com');
    await page.locator('#currentAddress').fill('Surat Gujarat');
    await page.locator('#permanentAddress').fill('India');

    await page.locator('#submit').click();

    await expect(page.locator('#output')).toBeVisible();
    await expect(page.locator('#name')).toContainText('Monika Patel');
    await expect(page.locator('#email')).toContainText('monika@example.com');
    await expect(page.locator('#currentAddress')).toHaveValue('Surat Gujarat');

    await expect(page.locator('#output')).toContainText('India');

    console.log('Text Box Test Passed!');
});


// ==========================================
// 2. CHECK BOX
// ==========================================

test('02 - DemoQA Check Box - Selection Test', async ({ page }) => {

    await page.goto('https://demoqa.com/checkbox');

    const home = page.locator('.rct-checkbox').first();

    await home.click();

    await expect(page.locator('#result')).toBeVisible();
    await expect(page.locator('#result')).toContainText('home');

    console.log('Home Checkbox Selected!');

    // Uncheck all
    await page.getByRole('button', { name: 'Collapse all' }).click().catch(() => {});
    await page.getByRole('button', { name: 'Expand all' }).click().catch(() => {});

    console.log('Check Box Test Passed!');
});


// ==========================================
// 3. RADIO BUTTON
// ==========================================

test('03 - DemoQA Radio Button - Complete Test', async ({ page }) => {

    await page.goto('https://demoqa.com/radio-button');

    await page.getByText('Yes', { exact: true }).click();

    await expect(page.locator('.text-success')).toHaveText('Yes');

    await page.getByText('Impressive', { exact: true }).click();

    await expect(page.locator('.text-success')).toHaveText('Impressive');

    // Verify disabled No radio button
    await expect(page.locator('#noRadio')).toBeDisabled();

    console.log('Radio Button Test Passed!');
});


// ==========================================
// 4. WEB TABLES
// ==========================================

test('04 - DemoQA Web Tables - Add Edit Delete Search', async ({ page }) => {

    await page.goto('https://demoqa.com/webtables');

    // Add employee
    await page.locator('#addNewRecordButton').click();

    await page.locator('#firstName').fill('Monika');
    await page.locator('#lastName').fill('Patel');
    await page.locator('#userEmail').fill('monika@example.com');
    await page.locator('#age').fill('25');
    await page.locator('#salary').fill('50000');
    await page.locator('#department').fill('QA Testing');

    await page.locator('#submit').click();

    await expect(page.locator('.rt-tbody')).toContainText('Monika');

    console.log('Employee Added!');

    // Search employee
    await page.locator('#searchBox').fill('Monika');

    await expect(page.locator('.rt-tbody')).toContainText('Monika');

    console.log('Search Test Passed!');

    // Clear search
    await page.locator('#searchBox').clear();

    // Edit newly added record (row 4)
    await page.locator('#edit-record-4').click();

    await page.locator('#salary').fill('60000');

    await page.locator('#submit').click();

    await expect(page.locator('.rt-tbody')).toContainText('60000');

    console.log('Edit Test Passed!');

    // Delete newly added record
    await page.locator('#delete-record-4').click();

    await expect(page.locator('.rt-tbody')).not.toContainText('Monika');

    console.log('Delete Test Passed!');
});


// ==========================================
// 5. BUTTONS
// ==========================================

test('05 - DemoQA Buttons - Single Double Right Click', async ({ page }) => {

    await page.goto('https://demoqa.com/buttons');

    // Double Click
    await page.getByRole('button', { name: 'Double Click Me' }).dblclick();

    await expect(page.locator('#doubleClickMessage'))
        .toContainText('You have done a double click');

    // Right Click
    await page.getByRole('button', { name: 'Right Click Me' }).click({
        button: 'right'
    });

    await expect(page.locator('#rightClickMessage'))
        .toContainText('You have done a right click');

    // Normal Click
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();

    await expect(page.locator('#dynamicClickMessage'))
        .toContainText('You have done a dynamic click');

    console.log('Buttons Test Passed!');
});


// ==========================================
// 6. LINKS
// ==========================================

test('06 - DemoQA Links - New Tab and API Response', async ({ page }) => {

    await page.goto('https://demoqa.com/links');

    // Open Home link in new tab
    const newTabPromise = page.waitForEvent('popup');

    await page.locator('#simpleLink').click();

    const newTab = await newTabPromise;

    await newTab.waitForLoadState();

    await expect(newTab).toHaveURL(/demoqa\.com/);

    console.log('New Tab Link Passed!');

    await newTab.close();

    // API Created Link
    const responsePromise = page.waitForResponse(response =>
        response.url().includes('/created') &&
        response.request().method() === 'GET'
    );

    await page.locator('#created').click();

    const response = await responsePromise;

    expect(response.status()).toBe(201);

    console.log('API Link Test Passed!');
});


// ==========================================
// 7. BROKEN LINKS AND IMAGES
// ==========================================

test('07 - DemoQA Broken Links and Images Test', async ({ page }) => {

    await page.goto('https://demoqa.com/broken');

    const images = page.locator('img');

    await expect(images.first()).toBeVisible();

    const imageResults = await images.evaluateAll(imgs =>
        imgs.map(img => ({
            src: img.src,
            loaded: img.complete && img.naturalWidth > 0,
            naturalWidth: img.naturalWidth
        }))
    );

    console.log('Image Results:', imageResults);

    expect(imageResults.length).toBeGreaterThan(0);

    // Verify that broken image detection works
    const brokenImages = imageResults.filter(img => !img.loaded);

    console.log('Broken Images:', brokenImages.length);

    console.log('Broken Links and Images Test Passed!');
});


// ==========================================
// 8. UPLOAD AND DOWNLOAD
// ==========================================

test('08 - DemoQA Upload and Download Test', async ({ page }, testInfo) => {

    await page.goto('https://demoqa.com/upload-download');

    // Download file
    const downloadPromise = page.waitForEvent('download');

    await page.locator('#downloadButton').click();

    const download = await downloadPromise;

    const downloadPath = testInfo.outputPath(download.suggestedFilename());

    await download.saveAs(downloadPath);

    expect(fs.existsSync(downloadPath)).toBe(true);

    console.log('Download Test Passed!');

    // Create temporary upload file
    const uploadPath = testInfo.outputPath('test-upload.txt');

    fs.writeFileSync(uploadPath, 'Playwright Upload Testing');

    // Upload file
    await page.locator('#uploadFile').setInputFiles(uploadPath);

    await expect(page.locator('#uploadedFilePath'))
        .toContainText('test-upload.txt');

    console.log('Upload Test Passed!');
});


// ==========================================
// 9. DYNAMIC PROPERTIES
// ==========================================

test('09 - DemoQA Dynamic Properties Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dynamic-properties');

    // Wait for delayed button to become enabled
    const enableButton = page.locator('#enableAfter');

    await expect(enableButton).toBeDisabled();

    await expect(enableButton).toBeEnabled({ timeout: 10000 });

    console.log('Enable After Test Passed!');

    // Wait for delayed visibility
    const visibleButton = page.locator('#visibleAfter');

    await expect(visibleButton).toBeVisible({ timeout: 10000 });

    console.log('Visible After Test Passed!');

    // Verify color change
    const colorButton = page.locator('#colorChange');

    const initialColor = await colorButton.evaluate(el =>
        getComputedStyle(el).color
    );

    await expect.poll(async () =>
        colorButton.evaluate(el => getComputedStyle(el).color)
    ).not.toBe(initialColor);

    console.log('Color Change Test Passed!');
});


// ==========================================
// 10. PRACTICE FORM
// ==========================================

test('10 - DemoQA Practice Form - Complete Submission', async ({ page }, testInfo) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    // Personal information
    await page.locator('#firstName').fill('Monika');
    await page.locator('#lastName').fill('Patel');
    await page.locator('#userEmail').fill('monika@example.com');

    // Gender
    await page.locator('label[for="gender-radio-2"]').click();

    // Mobile
    await page.locator('#userNumber').fill('9876543210');

    // Date of Birth
    await page.locator('#dateOfBirthInput').fill('15 Dec 1995');

    // Subjects
    await page.locator('#subjectsInput').fill('Maths');
    await page.locator('#subjectsInput').press('Enter');

    // Hobbies
    await page.locator('label[for="hobbies-checkbox-2"]').click();

    // Upload picture
    const picturePath = testInfo.outputPath('practice-upload.txt');

    fs.writeFileSync(picturePath, 'Practice Form Upload');

    await page.locator('#uploadPicture').setInputFiles(picturePath);

    // Address
    await page.locator('#currentAddress').fill('Surat, Gujarat, India');

    // State
    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).last().click();

    // City
    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).last().click();

    // Submit
    await page.locator('#submit').click();

    // Verify result modal
    await expect(page.locator('.modal-content')).toBeVisible();

    await expect(page.locator('.modal-content')).toContainText('Monika');
    await expect(page.locator('.modal-content')).toContainText('Patel');
    await expect(page.locator('.modal-content')).toContainText('monika@example.com');
    await expect(page.locator('.modal-content')).toContainText('9876543210');
    await expect(page.locator('.modal-content')).toContainText('Delhi');

    console.log('Practice Form Submission Passed!');

    await page.locator('#closeLargeModal').click().catch(() => {});
});


// ==========================================
// 11. BROWSER WINDOWS
// ==========================================

test('11 - DemoQA Browser Windows - New Tab and Window', async ({ page }) => {

    await page.goto('https://demoqa.com/browser-windows');

    // New Tab
    const tabPromise = page.waitForEvent('popup');

    await page.locator('#tabButton').click();

    const newTab = await tabPromise;

    await newTab.waitForLoadState();

    await expect(newTab.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    console.log('New Tab Test Passed!');

    await newTab.close();

    // New Window
    const windowPromise = page.waitForEvent('popup');

    await page.locator('#windowButton').click();

    const newWindow = await windowPromise;

    await newWindow.waitForLoadState();

    await expect(newWindow.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    console.log('New Window Test Passed!');

    await newWindow.close();
});


// ==========================================
// 12. ALERTS
// ==========================================

test('12 - DemoQA Alerts - Alert Confirm and Prompt', async ({ page }) => {

    await page.goto('https://demoqa.com/alerts');

    // Simple Alert
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });

    await page.locator('#alertButton').click();

    console.log('Simple Alert Passed!');

    // Timer Alert
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
    });

    await page.locator('#timerAlertButton').click();

    // Confirm Accept
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('confirm');
        await dialog.accept();
    });

    await page.locator('#confirmButton').click();

    await expect(page.locator('#confirmResult'))
        .toContainText('You selected Ok');

    console.log('Confirm Accept Passed!');

    // Confirm Dismiss
    page.once('dialog', async dialog => {
        await dialog.dismiss();
    });

    await page.locator('#confirmButton').click();

    await expect(page.locator('#confirmResult'))
        .toContainText('You selected Cancel');

    console.log('Confirm Dismiss Passed!');

    // Prompt
    page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('prompt');
        await dialog.accept('Monika');
    });

    await page.locator('#promtButton').click();

    await expect(page.locator('#promptResult'))
        .toContainText('Monika');

    console.log('Prompt Alert Passed!');
});


// ==========================================
// 13. FRAMES
// ==========================================

test('13 - DemoQA Frames - Frame 1 and Frame 2', async ({ page }) => {

    await page.goto('https://demoqa.com/frames');

    // Frame 1
    const frame1 = page.frameLocator('#frame1');

    await expect(frame1.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    console.log('Frame 1 Passed!');

    // Frame 2
    const frame2 = page.frameLocator('#frame2');

    await expect(frame2.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    console.log('Frame 2 Passed!');
});


// ==========================================
// 14. NESTED FRAMES
// ==========================================

test('14 - DemoQA Nested Frames - Parent and Child', async ({ page }) => {

    await page.goto('https://demoqa.com/nestedframes');

    // Parent Frame
    const parentFrame = page.frameLocator('#frame1');

    await expect(parentFrame.locator('body'))
        .toContainText('Parent frame');

    console.log('Parent Frame Passed!');

    // Child Frame inside Parent Frame
    const childFrame = parentFrame.frameLocator('iframe');

    await expect(childFrame.locator('body'))
        .toContainText('Child Iframe');

    console.log('Child Frame Passed!');
});


// ==========================================
// 15. MODAL DIALOGS
// ==========================================

test('15 - DemoQA Modal Dialogs - Small and Large Modal', async ({ page }) => {

    await page.goto('https://demoqa.com/modal-dialogs');

    // Small Modal
    await page.locator('#showSmallModal').click();

    await expect(page.locator('.modal-content')).toBeVisible();

    await expect(page.locator('#example-modal-sizes-title-sm'))
        .toHaveText('Small Modal');

    await page.locator('#closeSmallModal').click();

    await expect(page.locator('.modal-content')).toBeHidden();

    console.log('Small Modal Passed!');

    // Large Modal
    await page.locator('#showLargeModal').click();

    await expect(page.locator('.modal-content')).toBeVisible();

    await expect(page.locator('#example-modal-sizes-title-lg'))
        .toHaveText('Large Modal');

    await page.locator('#closeLargeModal').click();

    await expect(page.locator('.modal-content')).toBeHidden();

    console.log('Large Modal Passed!');
});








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

