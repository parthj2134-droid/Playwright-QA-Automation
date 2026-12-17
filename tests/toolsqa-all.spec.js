const { test, expect } = require('@playwright/test');
const fs = require('fs');

// ==========================================
// DEMOQA COMPLETE AUTOMATION TEST SUITE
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
    await expect(page.locator('#output')).toContainText('Surat Gujarat');
    await expect(page.locator('#output')).toContainText('India');

    console.log('Text Box Test Passed!');
});


// ==========================================
// 2. CHECK BOX
// ==========================================

test('02 - DemoQA Check Box - Selection Test', async ({ page }) => {

    await page.goto('https://demoqa.com/checkbox');

    const homeCheckbox = page.getByRole('checkbox', {
        name: 'Select Home'
    });

    await expect(homeCheckbox).toBeVisible();

    await homeCheckbox.check();

    await expect(homeCheckbox).toBeChecked();

    await expect(page.locator('#result')).toBeVisible();
    await expect(page.locator('#result')).toContainText('home');

    console.log('Home Checkbox Selected Successfully!');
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

    await expect(page.locator('#noRadio')).toBeDisabled();

    console.log('Radio Button Test Passed!');
});


// ==========================================
// 4. WEB TABLES
// ==========================================
test('04 - DemoQA Web Tables - Add Edit Delete Search', async ({ page }) => {

    await page.goto('https://demoqa.com/webtables');

    // Add Employee
    await page.locator('#addNewRecordButton').click();

    await expect(page.locator('.modal-content')).toBeVisible();

    await page.locator('#firstName').fill('Monika');
    await page.locator('#lastName').fill('Patel');
    await page.locator('#userEmail').fill('monika.qa@example.com');
    await page.locator('#age').fill('25');
    await page.locator('#salary').fill('30000');
    await page.locator('#department').fill('QA Testing');

    await page.locator('#submit').click();

    // Search Employee
    await page.locator('#searchBox').fill('monika.qa@example.com');

    const employeeRow = page.locator('.rt-tr-group').filter({
        hasText: 'monika.qa@example.com'
    });

    await expect(employeeRow).toBeVisible();
    await expect(employeeRow).toContainText('Monika');
    await expect(employeeRow).toContainText('Patel');

    console.log('Employee Added and Search Passed!');

    // Clear Search
    await page.locator('#searchBox').clear();

    // Locate employee again
    const row = page.locator('.rt-tr-group').filter({
        hasText: 'monika.qa@example.com'
    });

    // Edit Employee
    await row.locator('span[title="Edit"]').click();

    await expect(page.locator('.modal-content')).toBeVisible();

    await page.locator('#salary').fill('60000');
    await page.locator('#submit').click();

    await expect(row).toContainText('60000');

    console.log('Edit Test Passed!');

    // Delete Employee
    await row.locator('span[title="Delete"]').click();

    await expect(row).not.toContainText('monika.qa@example.com');

    console.log('Delete Test Passed!');
});

// ==========================================
// 5. BUTTONS
// ==========================================

test('05 - DemoQA Buttons - Single Double Right Click', async ({ page }) => {

    await page.goto('https://demoqa.com/buttons');

    // Double Click
    await page.getByRole('button', {
        name: 'Double Click Me'
    }).dblclick();

    await expect(page.locator('#doubleClickMessage'))
        .toContainText('You have done a double click');

    // Right Click
    await page.getByRole('button', {
        name: 'Right Click Me'
    }).click({ button: 'right' });

    await expect(page.locator('#rightClickMessage'))
        .toContainText('You have done a right click');

    // Normal Click
    await page.getByRole('button', {
        name: 'Click Me',
        exact: true
    }).click();

    await expect(page.locator('#dynamicClickMessage'))
        .toContainText('You have done a dynamic click');

    console.log('Buttons Test Passed!');
});


// ==========================================
// 6. LINKS
// ==========================================

test('06 - DemoQA Links - New Tab and API Response', async ({ page }) => {

    await page.goto('https://demoqa.com/links');

    // Open Home Link in New Tab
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

    const brokenImages = imageResults.filter(img => !img.loaded);

    console.log('Broken Images:', brokenImages.length);

    console.log('Broken Links and Images Test Passed!');
});


// ==========================================
// 8. UPLOAD AND DOWNLOAD
// ==========================================

test('08 - DemoQA Upload and Download Test', async ({ page }, testInfo) => {

    await page.goto('https://demoqa.com/upload-download');

    // Download File
    const downloadPromise = page.waitForEvent('download');

    await page.locator('#downloadButton').click();

    const download = await downloadPromise;

    const downloadPath = testInfo.outputPath(
        download.suggestedFilename()
    );

    await download.saveAs(downloadPath);

    expect(fs.existsSync(downloadPath)).toBe(true);

    console.log('Download Test Passed!');

    // Create Upload File
    const uploadPath = testInfo.outputPath('test-upload.txt');

    fs.writeFileSync(uploadPath, 'Playwright Upload Testing');

    // Upload File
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

    // Color Change ko sabse pehle check karo
    const colorButton = page.locator('#colorChange');

    const initialColor = await colorButton.evaluate(el =>
        getComputedStyle(el).color
    );

    await expect.poll(async () =>
        colorButton.evaluate(el => getComputedStyle(el).color),
        { timeout: 10000 }
    ).not.toBe(initialColor);

    console.log('Color Change Test Passed!');

    // Enable After
    const enableButton = page.locator('#enableAfter');

    await expect(enableButton).toBeDisabled();

    await expect(enableButton).toBeEnabled({
        timeout: 10000
    });

    console.log('Enable After Test Passed!');

    // Visible After
    const visibleButton = page.locator('#visibleAfter');

    await expect(visibleButton).toBeVisible({
        timeout: 10000
    });

    console.log('Visible After Test Passed!');
});
// ==========================================
// 10. PRACTICE FORM
// ==========================================

test('10 - DemoQA Practice Form - Complete Submission', async ({ page }, testInfo) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    // Personal Information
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

    // Upload Picture
    const picturePath = testInfo.outputPath('practice-upload.txt');

    fs.writeFileSync(picturePath, 'Practice Form Upload');

    await page.locator('#uploadPicture').setInputFiles(picturePath);

    // Address
    await page.locator('#currentAddress')
        .fill('Surat, Gujarat, India');

    // State
    await page.locator('#state').click();

    await page.getByText('NCR', {
        exact: true
    }).last().click();

    // City
    await page.locator('#city').click();

    await page.getByText('Delhi', {
        exact: true
    }).last().click();

    // Submit
    await page.locator('#submit').click();

    // Verify Result Modal
    await expect(page.locator('.modal-content')).toBeVisible();

    await expect(page.locator('.modal-content')).toContainText('Monika');
    await expect(page.locator('.modal-content')).toContainText('Patel');
    await expect(page.locator('.modal-content')).toContainText('monika@example.com');
    await expect(page.locator('.modal-content')).toContainText('9876543210');
    await expect(page.locator('.modal-content')).toContainText('Delhi');

    console.log('Practice Form Submission Passed!');

    await page.locator('#closeLargeModal').click();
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

    test.setTimeout(60000);

    await page.goto('https://demoqa.com/alerts');

    // Simple Alert
    let dialogPromise = page.waitForEvent('dialog');

    let clickPromise = page.locator('#alertButton').click();

    let dialog = await dialogPromise;

    expect(dialog.type()).toBe('alert');

    await dialog.accept();
    await clickPromise;

    console.log('Simple Alert Passed!');

    // Timer Alert
    dialogPromise = page.waitForEvent('dialog', {
        timeout: 15000
    });

    clickPromise = page.locator('#timerAlertButton').click();

    dialog = await dialogPromise;

    expect(dialog.type()).toBe('alert');

    await dialog.accept();
    await clickPromise;

    console.log('Timer Alert Passed!');

    // Confirm Alert - Accept
    dialogPromise = page.waitForEvent('dialog');

    clickPromise = page.locator('#confirmButton').click();

    dialog = await dialogPromise;

    expect(dialog.type()).toBe('confirm');

    await dialog.accept();
    await clickPromise;

    await expect(page.locator('#confirmResult'))
        .toContainText('Ok');

    console.log('Confirm Accept Passed!');

    // Confirm Alert - Dismiss
    dialogPromise = page.waitForEvent('dialog');

    clickPromise = page.locator('#confirmButton').click();

    dialog = await dialogPromise;

    expect(dialog.type()).toBe('confirm');

    await dialog.dismiss();
    await clickPromise;

    await expect(page.locator('#confirmResult'))
        .toContainText('Cancel');

    console.log('Confirm Dismiss Passed!');

    // Prompt Alert
    dialogPromise = page.waitForEvent('dialog');

    clickPromise = page.locator('#promtButton').click();

    dialog = await dialogPromise;

    expect(dialog.type()).toBe('prompt');

    await dialog.accept('Monika');
    await clickPromise;

    await expect(page.locator('#promptResult'))
        .toContainText('Monika');

    console.log('Prompt Alert Passed!');
});