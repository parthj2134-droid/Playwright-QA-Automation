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
// ==========================================// 12. ALERTS
test('09 - DemoQA Dynamic Properties Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dynamic-properties');

    // 1. Capture Initial Color Immediately
    const colorButton = page.locator('#colorChange');

    const initialColor = await colorButton.evaluate(el =>
        getComputedStyle(el).color
    );

    console.log('Initial Color:', initialColor);

    // 2. Enable After
    const enableButton = page.locator('#enableAfter');

    await expect(enableButton).toBeDisabled();

    await expect(enableButton).toBeEnabled({
        timeout: 10000
    });

    console.log('Enable After Test Passed!');

    // 3. Color Change
    await expect.poll(async () =>
        colorButton.evaluate(el =>
            getComputedStyle(el).color
        ),
        { timeout: 10000 }
    ).not.toBe(initialColor);

    console.log('Color Change Test Passed!');

    // 4. Visible After
    const visibleButton = page.locator('#visibleAfter');

    await expect(visibleButton).toBeVisible({
        timeout: 10000
    });

    console.log('Visible After Test Passed!');

});

// ==========================================
// 10. PRACTICE FORM
// ==========================================

// ==========================================
// 10. PRACTICE FORM
// ==========================================
test('10 - DemoQA Practice Form - Complete Submission', async ({ page }, testInfo) => {

    test.setTimeout(90000);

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
    await page.locator('#dateOfBirthInput').click();
    await page.locator('#dateOfBirthInput').fill('15 Dec 1995');
    await page.locator('#dateOfBirthInput').press('Enter');

    // Subjects
    await page.locator('#subjectsInput').fill('Maths');
    await page.locator('#subjectsInput').press('Enter');

    // Hobbies
    await page.locator('label[for="hobbies-checkbox-2"]').click();

    // Create a valid PNG file for upload
    const picturePath = testInfo.outputPath('practice-upload.png');

    fs.writeFileSync(
        picturePath,
        Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p6sAAAAASUVORK5CYII=',
            'base64'
        )
    );

    await page.locator('#uploadPicture').setInputFiles(picturePath);

    // Address
    await page.locator('#currentAddress').fill('Surat, Gujarat, India');

    // State
   await page.locator('#state').click();

const ncrOption = page.getByText('NCR', { exact: true }).last();

await ncrOption.click();
    // City
    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).last().click();

    // Submit
    await page.locator('#submit').scrollIntoViewIfNeeded();
    await page.locator('#submit').click();

    // Verify Result Modal
    const modal = page.locator('.modal-content');

    await expect(modal).toBeVisible({ timeout: 15000 });
    await expect(modal).toContainText('Monika');
    await expect(modal).toContainText('Patel');
    await expect(modal).toContainText('monika@example.com');
    await expect(modal).toContainText('9876543210');
    await expect(modal).toContainText('Delhi');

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





// ==========================================
// 01 - ACCORDION
// ==========================================
test('01 - DemoQA Widgets - Accordion Test', async ({ page }) => {

    await page.goto('https://demoqa.com/accordian');

    const first = page.getByRole('button', {
        name: 'What is Lorem Ipsum?'
    });

    const second = page.getByRole('button', {
        name: 'Where does it come from?'
    });

    const third = page.getByRole('button', {
        name: 'Why do we use it?'
    });

    await expect(first).toHaveAttribute('aria-expanded', 'true');

    await second.click();
    await expect(second).toHaveAttribute('aria-expanded', 'true');

    await third.click();
    await expect(third).toHaveAttribute('aria-expanded', 'true');

    console.log('Accordion Test Passed');
});

// ==========================================
// 02 - AUTO COMPLETE
// ==========================================test('02 - DemoQA Widgets - Auto Complete Test', async ({ page }) => {
  
test('02 - DemoQA Widgets - Auto Complete Test', async ({ page }) => {
    await page.goto('https://demoqa.com/auto-complete');

    // Multiple Color
    const multipleInput = page.locator('#autoCompleteMultipleInput');

    await multipleInput.fill('Red');
    await page.getByRole('option', { name: 'Red' }).click();

    await expect(page.getByRole('button', { name: 'Remove Red' })).toBeVisible();

    await multipleInput.fill('Blue');
    await page.getByRole('option', { name: 'Blue' }).click();

    await expect(page.getByRole('button', { name: 'Remove Blue' })).toBeVisible();

    // Single Color
    const singleInput = page.locator('#autoCompleteSingleInput');

    await singleInput.fill('Green');
    await page.getByRole('option', { name: 'Green' }).click();

    await expect(page.locator('.auto-complete__single-value'))
        .toHaveText('Green');

    console.log('Auto Complete Test Passed');
});
// ==========================================
// 03 - DATE PICKER
// ==========================================

test('03 - DemoQA Widgets - Date Picker Test', async ({ page }) => {

    await page.goto('https://demoqa.com/date-picker');

    const dateInput = page.locator('#datePickerMonthYearInput');

    await dateInput.click();

    // Select month: March
    await page.locator('.react-datepicker__month-select').selectOption('2');

    // Select year
    await page.locator('.react-datepicker__year-select').selectOption('2026');

    // Select 15th day of the selected month
    await page.locator(
        '.react-datepicker__day--015:not(.react-datepicker__day--outside-month)'
    ).click();

    await expect(dateInput).toHaveValue('03/15/2026');

    console.log('Date Picker Test Passed');
});


// ==========================================
// 04 - SLIDER
// ==========================================test('04 - DemoQA Widgets - Slider Test', async ({ page }) => {

// ==========================================
// 05 - PROGRESS BAR
// ==========================================

test('05 - DemoQA Widgets - Progress Bar Test', async ({ page }) => {

    await page.goto('https://demoqa.com/progress-bar');

    const progressBar = page.locator('[role="progressbar"]');

    const startStopButton = page.locator('#startStopButton');
    const resetButton = page.locator('#resetButton');

    // Start progress
    await startStopButton.click();

    // Wait for 100%
    await expect(progressBar).toHaveAttribute('aria-valuenow', '100', {
        timeout: 30000
    });

    await expect(progressBar).toContainText('100%');

    // Reset progress
    await resetButton.click();

    // Verify reset
    await expect(progressBar).toHaveAttribute('aria-valuenow', '0', {
        timeout: 10000
    });

    console.log('Progress Bar Test Passed');

});

// ==========================================
// 06 - TABS
// ==========================================

test('06 - DemoQA Widgets - Tabs Test', async ({ page }) => {

    await page.goto('https://demoqa.com/tabs');

    // What tab
    await page.locator('#demo-tab-what').click();

    await expect(page.locator('#demo-tabpane-what')).toBeVisible();
    await expect(page.locator('#demo-tabpane-what')).toContainText('Lorem Ipsum');

    // Origin tab
    await page.locator('#demo-tab-origin').click();

    await expect(page.locator('#demo-tabpane-origin')).toBeVisible();

    // Use tab
    await page.locator('#demo-tab-use').click();

    await expect(page.locator('#demo-tabpane-use')).toBeVisible();

    // More tab should be disabled
    await expect(page.locator('#demo-tab-more')).toBeDisabled();

    console.log('Tabs Test Passed');
});


// ==========================================
// 08 - MENU
// ==========================================
test('08 - DemoQA Widgets - Menu Test', async ({ page }) => {

    await page.goto('https://demoqa.com/menu');

    // Main Item 2
    const mainItem = page.getByRole('link', {
        name: 'Main Item 2'
    });

    await mainItem.hover();

    // Nested menu
    const nestedMenu = page.getByRole('link', {
        name: /SUB SUB LIST/
    });

    await expect(nestedMenu).toBeVisible();

    // Hover nested menu
    await nestedMenu.hover();

    // Verify nested items
    await expect(
        page.getByRole('link', { name: 'SUB SUB ITEM 1' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'SUB SUB ITEM 2' })
    ).toBeVisible();

    console.log('Menu Test Passed');
});
// ==========================================
// 09 - SELECT MENU
// ==========================================

test('09 - DemoQA Widgets - Select Menu Test', async ({ page }) => {

    await page.goto('https://demoqa.com/select-menu');

    // --------------------------------------
    // Select Value dropdown
    // --------------------------------------

    await page.locator('#withOptGroup').click();

    await page.getByText('Group 1, option 1', { exact: true }).click();

    await expect(page.locator('#withOptGroup'))
        .toContainText('Group 1, option 1');


    // --------------------------------------
    // Select One dropdown
    // --------------------------------------

    await page.locator('#selectOne').click();

    await page.getByText('Dr.', { exact: true }).click();

    await expect(page.locator('#selectOne'))
        .toContainText('Dr.');


    // --------------------------------------
    // Old Style Select Menu
    // --------------------------------------

    await page.locator('#oldSelectMenu').selectOption({
        label: 'Purple'
    });

    await expect(page.locator('#oldSelectMenu'))
        .toHaveValue('4');


    // --------------------------------------
    // Standard Multi Select
    // --------------------------------------

    const carsDropdown = page.locator('#cars');

    await carsDropdown.selectOption(['volvo', 'saab']);

    await expect(carsDropdown).toHaveValues(['volvo', 'saab']);

    console.log('Select Menu Test Passed');
});




// ===== Source: .\tests\05-qq.spec.js =====


test('Inspect DemoQA Accept Tab Elements', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    // Open Accept tab
    await page.locator('#droppableExample-tab-accept').click();

    // Inspect draggable elements
    const dragBoxes = await page.locator('.drag-box').evaluateAll(elements =>
        elements.map(element => ({
            id: element.id,
            text: element.innerText,
            className: element.className,
            visible: element.getBoundingClientRect().width > 0,
            html: element.outerHTML
        }))
    );

    console.log('DRAG BOX DETAILS:', dragBoxes);

});


// ===== Source: .\tests\06-demoqadraggable.spec.js =====
test('Inspect Cursor Style Elements', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const elements = await page.locator('[role="tabpanel"] *').evaluateAll(els =>
        els.map(el => ({
            id: el.id,
            className: el.className,
            text: el.innerText?.trim(),
            html: el.outerHTML.substring(0, 250)
        })).filter(el => el.text)
    );

    console.log('CURSOR STYLE ELEMENTS:', elements);
});


// TEST 2: X Axis Restricted
test('DemoQA Draggable - X Axis Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Axis Restricted'
    }).click();

    const draggable = page.locator('#restrictedX');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    console.log('X Initial Position:', initialPosition);

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 150,
        initialPosition.y + 50,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    console.log('X Final Position:', finalPosition);

    expect(finalPosition.x).not.toBe(initialPosition.x);

    expect(Math.abs(finalPosition.y - initialPosition.y))
        .toBeLessThanOrEqual(2);

    console.log('X Axis Test Passed!');
});


// TEST 3: Y Axis Restricted
test('DemoQA Draggable - Y Axis Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Axis Restricted'
    }).click();

    const draggable = page.locator('#restrictedY');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    console.log('Y Initial Position:', initialPosition);

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 50,
        initialPosition.y + 150,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    console.log('Y Final Position:', finalPosition);

    expect(finalPosition.y).not.toBe(initialPosition.y);

    expect(Math.abs(finalPosition.x - initialPosition.x))
        .toBeLessThanOrEqual(2);

    console.log('Y Axis Test Passed!');
});


// TEST 4: Container Restricted
test('DemoQA Draggable - Container Restricted Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Container Restricted'
    }).click();

    // Locate draggable element using its visible text
    const draggable = page.getByText(
        "I'm contained within the box",
        { exact: true }
    );

    await expect(draggable).toBeVisible();

    // Get actual parent container
    const container = draggable.locator('..');

    const containerBox = await container.boundingBox();
    const initialPosition = await draggable.boundingBox();

    console.log('Container Position:', containerBox);
    console.log('Initial Position:', initialPosition);

    // Drag towards right and down
    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    console.log('Final Position:', finalPosition);

    // Verify draggable moved
    expect(finalPosition.x).toBeGreaterThan(initialPosition.x);

    // Verify it remains within its parent container
    expect(finalPosition.x).toBeGreaterThanOrEqual(containerBox.x - 2);
    expect(finalPosition.y).toBeGreaterThanOrEqual(containerBox.y - 2);

    expect(finalPosition.x + finalPosition.width)
        .toBeLessThanOrEqual(containerBox.x + containerBox.width + 2);

    expect(finalPosition.y + finalPosition.height)
        .toBeLessThanOrEqual(containerBox.y + containerBox.height + 2);

    console.log('Container Restricted Test Passed!');
});





// TEST 5: Cursor Style - Center
test('DemoQA Draggable - Cursor Center Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const draggable = page.locator('#cursorCenter');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    expect(finalPosition.x).not.toBe(initialPosition.x);
    expect(finalPosition.y).not.toBe(initialPosition.y);

    console.log('Cursor Center Test Passed!');
});


// TEST 6: Cursor Style - Top
test('DemoQA Draggable - Cursor Top Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const draggable = page.locator('#cursorTopLeft');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    expect(finalPosition.x).not.toBe(initialPosition.x);
    expect(finalPosition.y).not.toBe(initialPosition.y);

    console.log('Cursor Top Test Passed!');
});


// TEST 7: Cursor Style - Bottom
test('DemoQA Draggable - Cursor Bottom Test', async ({ page }) => {

    await page.goto('https://demoqa.com/dragabble');

    await page.getByRole('tab', {
        name: 'Cursor Style'
    }).click();

    const draggable = page.locator('#cursorBottom');

    await expect(draggable).toBeVisible();

    const initialPosition = await draggable.boundingBox();

    await page.mouse.move(
        initialPosition.x + initialPosition.width / 2,
        initialPosition.y + initialPosition.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        initialPosition.x + 100,
        initialPosition.y + 80,
        { steps: 20 }
    );

    await page.mouse.up();

    const finalPosition = await draggable.boundingBox();

    expect(finalPosition.x).not.toBe(initialPosition.x);
    expect(finalPosition.y).not.toBe(initialPosition.y);

    console.log('Cursor Bottom Test Passed!');
});


// ===== Source: .\tests\07-demoqadroppable.spec.js =====


// TEST 1: Simple Droppable
test('DemoQA Droppable - Simple Drop Test', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    const draggable = page.locator('#draggable');
    const droppable = page.locator('#simpleDropContainer #droppable');

    await expect(droppable).toHaveText('Drop Here');

    await draggable.scrollIntoViewIfNeeded();
    await droppable.scrollIntoViewIfNeeded();

    const source = await draggable.boundingBox();
    const target = await droppable.boundingBox();

    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    await expect(droppable).toHaveText('Dropped!');

    console.log('Simple Droppable Test Passed!');
});


// TEST 2: Accept Droppable
test('DemoQA Droppable - Accept Test', async ({ page }) => {

    test.setTimeout(90000);

    await page.goto('https://demoqa.com/droppable');

    await page.locator('#droppableExample-tab-accept').click();

    const acceptable = page.locator('#acceptable');

    const notAcceptable = page.locator('.drag-box').filter({
        hasText: 'Not Acceptable'
    });

    const droppable = page.locator('#acceptDropContainer .drop-box');

    await expect(droppable).toHaveText('Drop here');

    // Test A: Not Acceptable
    await notAcceptable.dragTo(droppable, {
        steps: 20
    });

    await expect(droppable).toHaveText('Drop here');

    console.log('Not Acceptable Drop Rejected Successfully!');

    // Test B: Acceptable
// Test B: Acceptable
console.log('Starting Acceptable Drag Test');

await expect(acceptable).toBeVisible();
await expect(droppable).toBeVisible();

const sourceBox = await acceptable.boundingBox();
const targetBox = await droppable.boundingBox();

console.log('Source:', sourceBox);
console.log('Target:', targetBox);

// Mouse drag and drop
await page.mouse.move(
    sourceBox.x + sourceBox.width / 2,
    sourceBox.y + sourceBox.height / 2
);

await page.mouse.down();

await page.mouse.move(
    targetBox.x + targetBox.width / 2,
    targetBox.y + targetBox.height / 2,
    { steps: 30 }
);

await page.mouse.up();

await expect(droppable).toHaveText('Dropped!', {
    timeout: 10000
});

console.log('Acceptable Drop Successful!');


});
 





test('DemoQA Droppable - Prevent Propagation Not Greedy Test', async ({ page }) => {

    // Step 1: Open page
    await page.goto('https://demoqa.com/droppable');

    // Step 2: Open Prevent Propagation tab
    await page.locator('#droppableExample-tab-preventPropogation').click();

    // Step 3: Locate draggable and inner drop box
    const draggable = page.locator('#dragBox');
    const innerDrop = page.locator('#notGreedyInnerDropBox');

    // Step 4: Locate outer drop box
    const outerDrop = page.locator('#notGreedyDropBox');

    // Step 5: Scroll elements into view
    await draggable.scrollIntoViewIfNeeded();
    await innerDrop.scrollIntoViewIfNeeded();

    // Step 6: Get positions
    const source = await draggable.boundingBox();
    const target = await innerDrop.boundingBox();

    // Step 7: Drag and drop
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    await page.mouse.up();

    // Step 8: Verify inner and outer drop events
    await expect(innerDrop).toContainText('Dropped!');
    await expect(outerDrop).toContainText('Dropped!');

    console.log('Not Greedy Propagation Test Passed!');

});










test('DemoQA Droppable - Prevent Propagation Greedy Test', async ({ page }) => {

    // Step 1: Open page
    await page.goto('https://demoqa.com/droppable');

    // Step 2: Open Prevent Propagation tab
    await page.locator('#droppableExample-tab-preventPropogation').click();

    // Step 3: Locate draggable box
    const draggable = page.locator('#dragBox');

    // Step 4: Locate Greedy inner and outer boxes
    const innerDrop = page.locator('#greedyDropBoxInner');
    const outerDrop = page.locator('#greedyDropBox');

    // Step 5: Scroll into view
    await draggable.scrollIntoViewIfNeeded();
    await innerDrop.scrollIntoViewIfNeeded();

    // Step 6: Get positions
    const source = await draggable.boundingBox();
    const target = await innerDrop.boundingBox();

    // Step 7: Move mouse to draggable
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 8: Hold mouse
    await page.mouse.down();

    // Step 9: Drag to inner drop box
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    // Step 10: Release mouse
    await page.mouse.up();

    // Step 11: Verify inner box received drop
    await expect(innerDrop).toContainText('Dropped!');

    // Step 12: Verify outer box did not receive drop
   // Verify outer box's own text did not change
await expect(
    outerDrop.locator(':scope > p')
).toHaveText('Outer droppable');

    console.log('Greedy Propagation Test Passed!');

});





// ==========================================
// DROPPABLE - REVERT DRAGGABLE TEST
// ==========================================

test('DemoQA Droppable - Revert Draggable Test', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    // Open Revert Tab
    await page.locator('#droppableExample-tab-revertable').click();

    // Locate Elements
    const willRevert = page.locator('#revertable');

    const notRevert = page.locator('#notRevertable');

    const droppable = page.locator('#revertableDropContainer #droppable');

    // =================================
    // TEST A: WILL REVERT
    // =================================

    await willRevert.scrollIntoViewIfNeeded();

    const originalPosition = await willRevert.boundingBox();

    // Drag to Drop Zone
    await willRevert.dragTo(droppable, {
        steps: 25
    });

    // Verify original position restored
    await expect.poll(async () => {

        const currentPosition = await willRevert.boundingBox();

        return Math.abs(currentPosition.x - originalPosition.x) < 3 &&
               Math.abs(currentPosition.y - originalPosition.y) < 3;

    }, {
        timeout: 15000
    }).toBe(true);

    console.log('Will Revert Test Passed!');


    // =================================
    // TEST B: NOT REVERT
    // =================================

    await notRevert.scrollIntoViewIfNeeded();

    const notRevertOriginal = await notRevert.boundingBox();

    // Drag to Drop Zone
    await notRevert.dragTo(droppable, {
        steps: 25
    });

    // Verify it does not return
    await expect.poll(async () => {

        const currentPosition = await notRevert.boundingBox();

        return Math.abs(currentPosition.x - notRevertOriginal.x) > 5 ||
               Math.abs(currentPosition.y - notRevertOriginal.y) > 5;

    }, {
        timeout: 15000
    }).toBe(true);

    console.log('Not Revert Test Passed!');

});


// ===== Source: .\tests\08-demoqaresizable.spec.js =====


// TEST 1: Increase Resizable Box Size
test('DemoQA Resizable - Increase Box Size Test', async ({ page }) => {

    await page.goto('https://demoqa.com/resizable');

    // Locate first resizable box
    const box = page.locator('#resizable');

    // Locate resize handle
    const handle = box.locator('.react-resizable-handle-se');

    // Scroll handle into viewport
    await handle.scrollIntoViewIfNeeded();

    // Get initial size
    const initialSize = await box.boundingBox();

    console.log('Initial Size:', initialSize);

    // Get handle position
    const handlePosition = await handle.boundingBox();

    const startX = handlePosition.x + handlePosition.width / 2;
    const startY = handlePosition.y + handlePosition.height / 2;

    // Move mouse to handle
    await page.mouse.move(startX, startY);

    // Hold mouse
    await page.mouse.down();

    // Drag to increase size
    await page.mouse.move(
        startX + 100,
        startY + 80,
        { steps: 30 }
    );

    // Release mouse
    await page.mouse.up();

    // Verify width increased
    await expect.poll(async () => {
        return (await box.boundingBox()).width;
    }).toBeGreaterThan(initialSize.width);

    // Verify height increased
    await expect.poll(async () => {
        return (await box.boundingBox()).height;
    }).toBeGreaterThan(initialSize.height);

    // Get updated size
    const updatedSize = await box.boundingBox();

    console.log('Updated Size:', updatedSize);

    console.log('Resize Test Passed!');

});


// TEST 2: Maximum Size Limit
test('DemoQA Resizable - Maximum Size Limit Test', async ({ page }) => {

    await page.goto('https://demoqa.com/resizable');

    // Locate restricted resizable box
    const box = page.locator('#resizableBoxWithRestriction');

    // Locate resize handle
    const handle = box.locator('.react-resizable-handle-se');

    // Scroll handle into viewport
    await handle.scrollIntoViewIfNeeded();

    // Get initial size
    const initialSize = await box.boundingBox();

    console.log('Initial Width:', initialSize.width);
    console.log('Initial Height:', initialSize.height);

    // Get handle position
    const handlePosition = await handle.boundingBox();

    const startX = handlePosition.x + handlePosition.width / 2;
    const startY = handlePosition.y + handlePosition.height / 2;

    // Move mouse to handle
    await page.mouse.move(startX, startY);

    // Hold mouse
    await page.mouse.down();

    // Drag beyond maximum size
    await page.mouse.move(
        startX + 500,
        startY + 250,
        { steps: 30 }
    );

    // Release mouse
    await page.mouse.up();

    // Get updated size
    const updatedSize = await box.boundingBox();

    console.log('Updated Width:', updatedSize.width);
    console.log('Updated Height:', updatedSize.height);

    // Verify maximum width
    expect(updatedSize.width).toBeLessThanOrEqual(500);

    // Verify maximum height
    expect(updatedSize.height).toBeLessThanOrEqual(300);

    console.log('Maximum Size Limit Test Passed!');

});








test('DemoQA Resizable - Minimum Size Limit Test', async ({ page }) => {

    // Step 1: Open Resizable page
    await page.goto('https://demoqa.com/resizable');

    // Step 2: Locate restricted box
    const box = page.locator('#resizableBoxWithRestriction');

    // Step 3: Locate resize handle
    const handle = box.locator('.react-resizable-handle-se');

    // Step 4: Scroll handle into viewport
    await handle.scrollIntoViewIfNeeded();

    // Step 5: Get initial size
    const initialSize = await box.boundingBox();

    console.log('Initial Size:', initialSize);

    // Step 6: Get handle position
    const handlePosition = await handle.boundingBox();

    const startX = handlePosition.x + handlePosition.width / 2;
    const startY = handlePosition.y + handlePosition.height / 2;

    // Step 7: Move mouse to handle
    await page.mouse.move(startX, startY);

    // Step 8: Hold mouse
    await page.mouse.down();

    // Step 9: Drag towards upper-left
    await page.mouse.move(
        startX - 500,
        startY - 500,
        { steps: 30 }
    );

    // Step 10: Release mouse
    await page.mouse.up();

    // Step 11: Get updated size
    const updatedSize = await box.boundingBox();

    console.log('Updated Width:', updatedSize.width);
    console.log('Updated Height:', updatedSize.height);

    // Step 12: Verify minimum limits
    expect(updatedSize.width).toBeGreaterThanOrEqual(20);
    expect(updatedSize.height).toBeGreaterThanOrEqual(20);

    console.log('Minimum Size Limit Test Passed!');

});


// ===== Source: .\tests\09-demoqaselectable.spec.js =====


test('DemoQA Selectable - List Selection Test', async ({ page }) => {

    // Step 1: Open Selectable page
    await page.goto('https://demoqa.com/selectable');

    // Step 2: Verify heading
    await expect(
        page.getByRole('heading', { name: 'Selectable' })
    ).toBeVisible();

    // Step 3: Locate List tab
    const listTab = page.getByRole('tabpanel', {
        name: 'List'
    });

    // Step 4: Locate items
    const one = listTab.getByText('Cras justo odio', {
        exact: true
    });

    const three = listTab.getByText('Morbi leo risus', {
        exact: true
    });

    // Step 5: Select first item
    await one.click();

    // Step 6: Verify first item selected
    await expect(one).toHaveClass(/active/);

    console.log('First item selected successfully!');

    // Step 7: Select third item
    await three.click();

    // Step 8: Verify third item selected
    await expect(three).toHaveClass(/active/);

    // Step 9: Verify first item is still selected
    await expect(one).toHaveClass(/active/);

    console.log('Multiple selection successful!');

    // Step 10: Deselect first item
    await one.click();

    // Step 11: Verify first item deselected
    await expect(one).not.toHaveClass(/active/);

    // Step 12: Verify third item still selected
    await expect(three).toHaveClass(/active/);

    console.log('Deselection successful!');

});






test('DemoQA Selectable - Grid Selection Test', async ({ page }) => {

    // Step 1: Open Selectable page
    await page.goto('https://demoqa.com/selectable');

    // Step 2: Click Grid tab
    await page.getByRole('tab', { name: 'Grid' }).click();

    // Step 3: Locate Grid tab panel
    const gridTab = page.getByRole('tabpanel', {
        name: 'Grid'
    });

    // Step 4: Locate all grid items
    const items = gridTab.locator('.list-group-item');

    // Step 5: Verify 9 items
    await expect(items).toHaveCount(9);

    // Step 6: Locate One, Three and Five
    const one = gridTab.getByText('One', { exact: true });
    const three = gridTab.getByText('Three', { exact: true });
    const five = gridTab.getByText('Five', { exact: true });

    // Step 7: Select One
    await one.click();

    // Step 8: Select Three
    await three.click();

    // Step 9: Select Five
    await five.click();

    // Step 10: Verify all three selected
    await expect(one).toHaveClass(/active/);
    await expect(three).toHaveClass(/active/);
    await expect(five).toHaveClass(/active/);

    console.log('One, Three and Five selected successfully!');

    // Step 11: Deselect Three
    await three.click();

    // Step 12: Verify Three deselected
    await expect(three).not.toHaveClass(/active/);

    // Step 13: Verify One and Five remain selected
    await expect(one).toHaveClass(/active/);
    await expect(five).toHaveClass(/active/);

    console.log('Grid deselection successful!');

});



// ===== Source: .\tests\10-demoqasortable.spec.js =====


test('DemoQA Sortable List Test', async ({ page }) => {

    // Step 1: Open Sortable page
    await page.goto('https://demoqa.com/sortable');

    // Step 2: Verify heading
    await expect(
        page.getByRole('heading', { name: 'Sortable' })
    ).toBeVisible();

    // Step 3: Locate List tab
    const listTab = page.getByRole('tabpanel', {
        name: 'List'
    });

    // Step 4: Locate all list items
    const items = listTab.locator('.list-group-item');

    // Step 5: Verify list contains 6 items
    await expect(items).toHaveCount(6);

    // Step 6: Get initial order
    const initialOrder = await items.allTextContents();

    console.log('Initial Order:', initialOrder);

    // Step 7: Locate One and Six inside List tab
    const firstItem = listTab.getByText('One', {
        exact: true
    });

    const lastItem = listTab.getByText('Six', {
        exact: true
    });

    // Step 8: Get element positions
    const source = await firstItem.boundingBox();
    const target = await lastItem.boundingBox();

    // Step 9: Verify elements exist
    expect(source).not.toBeNull();
    expect(target).not.toBeNull();

    // Step 10: Move mouse to One
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 11: Hold mouse button
    await page.mouse.down();

    // Step 12: Drag One towards Six
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height - 2,
        { steps: 25 }
    );

    // Step 13: Release mouse
    await page.mouse.up();

    // Step 14: Wait until order changes
    await expect.poll(
        async () => await items.allTextContents()
    ).not.toEqual(initialOrder);

    // Step 15: Get updated order
    const updatedOrder = await items.allTextContents();

    console.log('Updated Order:', updatedOrder);

    // Step 16: Verify first item is no longer One
    expect(updatedOrder[0]).not.toBe('One');

});





//import { test, expect } from '@playwright/test';

test('DemoQA Sortable - Move Six to First Position', async ({ page }) => {

    // Step 1: Open Sortable page
    await page.goto('https://demoqa.com/sortable');

    // Step 2: Locate List tab
    const listTab = page.getByRole('tabpanel', {
        name: 'List'
    });

    // Step 3: Locate all items
    const items = listTab.locator('.list-group-item');

    // Step 4: Get initial order
    const initialOrder = await items.allTextContents();

    console.log('Initial Order:', initialOrder);

    // Step 5: Locate Six and One
    const sourceItem = listTab.getByText('Six', {
        exact: true
    });

    const targetItem = listTab.getByText('One', {
        exact: true
    });

    // Step 6: Get positions
    const source = await sourceItem.boundingBox();
    const target = await targetItem.boundingBox();

    // Step 7: Verify positions exist
    expect(source).not.toBeNull();
    expect(target).not.toBeNull();

    // Step 8: Move mouse to Six
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 9: Hold mouse
    await page.mouse.down();

    // Step 10: Drag Six to One
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + 2,
        { steps: 25 }
    );

    // Step 11: Release mouse
    await page.mouse.up();

    // Step 12: Verify Six is first
    await expect.poll(
        async () => await items.allTextContents()
    ).toEqual([
        'Six',
        'One',
        'Two',
        'Three',
        'Four',
        'Five'
    ]);

    // Step 13: Print updated order
    const updatedOrder = await items.allTextContents();

    console.log('Updated Order:', updatedOrder);

    console.log('Six moved to first position successfully!');

});









test('DemoQA Sortable - Grid Drag and Drop Test', async ({ page }) => {

    // Step 1: Open Sortable page
    await page.goto('https://demoqa.com/sortable');

    // Step 2: Click Grid tab
    await page.getByRole('tab', { name: 'Grid' }).click();

    // Step 3: Locate Grid tab panel
    const gridTab = page.getByRole('tabpanel', {
        name: 'Grid'
    });

    // Step 4: Locate all grid items
    const items = gridTab.locator('.list-group-item');

    // Step 5: Verify 9 items
    await expect(items).toHaveCount(9);

    // Step 6: Get initial order
    const initialOrder = await items.allTextContents();

    console.log('Initial Grid Order:', initialOrder);

    // Step 7: Locate One and Nine
    const sourceItem = gridTab.getByText('One', {
        exact: true
    });

    const targetItem = gridTab.getByText('Nine', {
        exact: true
    });

    // Step 8: Get positions
    const source = await sourceItem.boundingBox();
    const target = await targetItem.boundingBox();

    expect(source).not.toBeNull();
    expect(target).not.toBeNull();

    // Step 9: Move mouse to One
    await page.mouse.move(
        source.x + source.width / 2,
        source.y + source.height / 2
    );

    // Step 10: Hold mouse
    await page.mouse.down();

    // Step 11: Drag One to Nine
    await page.mouse.move(
        target.x + target.width / 2,
        target.y + target.height / 2,
        { steps: 25 }
    );

    // Step 12: Release mouse
    await page.mouse.up();

    // Step 13: Verify updated order
    await expect.poll(
        async () => await items.allTextContents()
    ).toEqual([
        'Two',
        'Three',
        'Four',
        'Five',
        'Six',
        'Seven',
        'Eight',
        'Nine',
        'One'
    ]);

    // Step 14: Print updated order
    console.log('Updated Grid Order:', await items.allTextContents());

    console.log('Grid Drag and Drop Successful!');

});


// ===== Source: .\tests\11-demoqabookstore.spec.js =====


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



// ===== Source: .\tests\12-demoqabookstoreapi.spec.js =====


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

